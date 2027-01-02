# How a classifier got 87% accuracy on random labels

[LeakShield](https://github.com/Sukumar-Elley/Data-Leakage-Detection-System) · A reproducible example of train/test leakage

Imagine a customer appears twice in a dataset. If one copy lands in training and the other in the test set, a model can look up the answer. How much can that change the score?

I generated 1,000 records with four random features and a random binary label each. I included each record twice, then split the 2,000 rows into training and test sets. A nearest-neighbor classifier with **k = 1** predicts the label of the closest training row. For an exact copy, that distance is zero.

## What changed

I kept the same 400 test rows for both runs. In the second run, I removed every training row whose record ID appeared in the test set. The classifier never saw the IDs as features.

| Training set | Training rows | Test rows with a training copy | Correct predictions | Accuracy |
| :-- | --: | --: | --: | --: |
| Random row split | 1,600 | 316 | 348 / 400 | 87.00% |
| Overlap removed | 1,284 | 0 | 201 / 400 | 50.25% |

On the first run, the classifier got **all 316 repeated rows** right and just **32 of the other 84** right. With the copies removed, the overall score came close to the 50% expected from guessing.

### What this means for real data

If the goal is to predict outcomes for new customers, split by customer ID before fitting any transformations. An exact match can flag a problem, but two different rows can still describe the same customer. The drop of 36.75 percentage points is specific to this synthetic example.

## Reproduce the scores

I used Python 3.12, NumPy 2.3.5, and scikit-learn 1.8.0. Both the data generator and the train/test split use seed 42.

```python
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

rng = np.random.default_rng(42)
X = rng.uniform(0, 100, size=(1000, 4))
y = rng.integers(0, 2, size=len(X))

# Two copies of each record, with the same random label.
ids = np.repeat(np.arange(len(X)), 2)
train, test = train_test_split(ids, test_size=0.2, random_state=42)
seen = np.isin(test, train)

# Keep the test rows fixed. Exclude their copies from training.
clean = train[~np.isin(train, test)]
for name, rows in [("Original", train), ("Filtered", clean)]:
    model = KNeighborsClassifier(n_neighbors=1).fit(X[rows], y[rows])
    correct = model.predict(X[test]) == y[test]
    print(name, len(rows), correct.sum(), len(test), f"{correct.mean():.2%}")
    if name == "Original":
        print("Correct with a copy", correct[seen].sum())
        print("Correct without a copy", correct[~seen].sum())

print("Test rows with a training copy", seen.sum())
```

## Check the overlap with LeakShield

The code above tracks the original IDs. [LeakShield’s duplicate detector](https://github.com/Sukumar-Elley/Data-Leakage-Detection-System/blob/ae58fdd6b7de701fe6600741e29f772193d03158/backend/app/detectors/train_test_contamination.py) only sees the feature values. It recreates the 80/20 split with the same seed and counts distinct numeric feature combinations shared by both sets.

To compare the counts, install pandas, SciPy, and Pydantic alongside the first two packages. Run both snippets in order in one Python session from [LeakShield’s `backend` directory](https://github.com/Sukumar-Elley/Data-Leakage-Detection-System/tree/ae58fdd6b7de701fe6600741e29f772193d03158/backend).

```python
import pandas as pd
from app.detectors.train_test_contamination import TrainTestContaminationDetector

df = pd.DataFrame(X[ids], columns=list("abcd"))
df["target"] = y[ids]
detector = TrainTestContaminationDetector(df, target_column="target")
for violation in detector.detect():
    if violation.detector_name == "TrainTestContamination/DuplicateRows":
        print(violation.statistical_evidence)
```

```text
{'duplicate_rows': 316, 'duplicate_ratio': 0.79, 'test_size': 400}
```

Here the two counts agree because each record appears exactly twice. With three or more copies, a single shared feature combination could correspond to several test rows. The detector also considers only the first 20 numeric features and skips incomplete rows.

[Back to my profile](https://github.com/Sukumar-Elley)
