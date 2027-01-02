<img src="./assets/profile-header.svg" width="100%" alt="Sukumar Elley · Data engineering and machine learning">

[Résumé](https://github.com/Sukumar-Elley/Sukumar-Elley/blob/main/assets/Sukumar-Elley-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/sukumar-elley/) · [Email](mailto:sukumarelley13431@gmail.com) · [LeetCode](https://leetcode.com/u/sukumar456/)

I’m a computer science student specializing in data science at **MLR Institute of Technology**. I use Python, SQL, and Java to investigate problems like inflated model scores and slow database queries.

## Selected projects

### [LeakShield](https://github.com/Sukumar-Elley/Data-Leakage-Detection-System) · ML data quality

I built a FastAPI service and React dashboard to flag data leakage. Six checks look for problems such as repeated records and features that reveal the target.

In a synthetic experiment, a classifier reached **87% accuracy on random labels**. LeakShield found 316 of the 400 test rows in the training data. Removing those copies brought accuracy down to **50.25%**.

[Run the experiment](./notes/train-test-overlap.md) · [Python detectors](https://github.com/Sukumar-Elley/Data-Leakage-Detection-System/tree/main/backend/app/detectors)

### [IntelliOps](https://github.com/Sukumar-Elley/intelliops) · Incident triage

Why did a service start timing out after a deployment? This prototype uses simulated metrics and logs to trace the problem to a slow SQL query that tied up all 20 database connections.

[Triage logic](https://github.com/Sukumar-Elley/intelliops/blob/main/apps/ai-service/app/agent/triage_agent.py) · [Spring Boot service](https://github.com/Sukumar-Elley/intelliops/tree/main/apps/core-service)

### [Activity explorer](https://sukumar-elley.github.io/Sukumar-Elley/) · JavaScript

Explore a year of GitHub activity in 30-day windows. I built this interactive SVG chart with keyboard and swipe controls. GitHub Actions refreshes the data daily.

[Data workflow](./.github/workflows/contribution-graph.yml) · [Chart code](./docs/contribution-graph.js)

## Algorithms

My [algorithm solutions](https://github.com/Sukumar-Elley/Leetcode-Solutions) include [Jump Game IV](https://github.com/Sukumar-Elley/Leetcode-Solutions/blob/main/1345-jump-game-iv/1345-jump-game-iv.py) with breadth-first search in Python and [Sudoku Solver](https://github.com/Sukumar-Elley/Leetcode-Solutions/blob/main/0037-sudoku-solver/0037-sudoku-solver.java) with backtracking in Java.
