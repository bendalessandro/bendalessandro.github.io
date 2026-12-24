---
title: Measuring the Household Cost of Sports Betting
summary: A Monte Carlo model of how online sports-betting losses compare with U.S. households' disposable income.
date: 2026-03-02
role: "Modeling and writing"
team: Team of 5
tools: [Python, NumPy, pandas, scikit-learn, Matplotlib, LaTeX, Monte Carlo simulation]
status: complete
tags: [math-modeling, simulation, python]
category: math-modeling
cover: ./disposable-income-distribution.png
draft: true
---

## Background

For the 2026 MathWorks M3 Challenge, our team estimated how much of a U.S. household’s disposable income goes toward covering losses from online sports betting. I helped develop the models and write our paper.

## Methods

### Household disposable income

For the first question, we defined disposable income as the money a household has left after paying taxes and covering basic expenses. We used a Monte Carlo simulation in Python to generate 10,000 households by randomly sampling characteristics such as age, region, household size and income.

For each household, we subtracted the standard deduction from gross income to determine taxable income. We then applied each federal tax rate to the portion of income that fell within the corresponding bracket. We randomly selected a state income tax rate from a range of rates for the household’s region.

The competition provided average annual household expenditures by age group and region separately. We adjusted essential expenses using two ratios. We divided each age group’s average expenditure by that of the under-25 age group and each region’s average expenditure by that of the South.

We recorded disposable income as zero whenever expenses exceeded after-tax income. To test how sensitive disposable income was to changes in salary, we varied salary while holding age group and region constant.

### Betting behavior and annual losses

For the second question, we used the 2025 American Sports Fanship Survey to simulate responses for 10,000 people. The survey grouped responses by age, gender and education level separately. For example, we knew what percentage of 18- to 34-year-olds had an online sports betting account, but not what percentage of men in that age group without a college degree had one.

For each possible answer, we started with the overall percentage of respondents who selected it. For each of the simulated respondent’s three groups, we calculated how far the group’s percentage differed from the overall percentage. We added all three differences to the overall percentage. We set negative probabilities to zero and rescaled the probabilities for each question to sum to one. We used NumPy to sample an answer accordingly.

Anyone without an account received a risk tolerance score of zero. For account holders, we summed the points assigned to their answers. Weekly deposits, for example, counted more than monthly deposits. We also considered withdrawals and whether bettors placed additional bets to recover previous losses.

We compared the distributions of risk scores using different weights for the responses. We excluded scores of zero and used scikit-learn to scale the remaining scores from 0 to 1.

We assumed a mean annual loss of $328 and a median of $75 by applying a 10% loss rate to mean and median annual betting expenditures. We assigned these losses to the mean and median risk scores, respectively, and fit an exponential curve through the two points.

### Financial burden

For the third question, we subtracted the estimated annual loss from the household’s disposable income to determine how much money remained. We divided the loss by disposable income before betting to calculate the fraction lost. We also compared annual losses to average annual entertainment spending by age group.

### Challenges

The hardest part was modeling risk, or turning survey answers into a score for how risky a person’s betting is. We split up the questions and stated our simplifying assumptions in the paper.

## Results

The distribution of disposable income was heavily skewed to the right. Many simulated households had little to no money left over, while a small fraction had over $100,000 a year.

![Histogram of simulated households by annual disposable income, with a peak near zero and a long tail extending past $100,000.](./disposable-income-distribution.png)

*Annual disposable income for the simulated households.*

## Limitations

We treated age, gender and education level as independent and assumed that each person’s betting habits remained constant over time. We fit the loss curve to only two points and placed no upper limit on losses. The model did not account for bettors who made money over the course of a year.

If I did this again, I would base the loss estimates on more than two values and account for how age, gender and education relate to one another. I would also simplify the model so that the results are easier to check.

This was the last of my five math modeling contests. Over that time, I improved most at simplifying a problem and justifying my assumptions, and at dividing and combining work with a team under time pressure.
