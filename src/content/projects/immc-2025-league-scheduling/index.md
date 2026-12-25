---
title: Scheduling a Fair Global Sports League
summary: A fair double round-robin schedule for a 20-team global football league of club champions, optimized with simulated annealing.
date: 2025-04-01
role: "Main modeler and coder: cost function, simulated annealing, team selection and writing"
team: Team of 4
tools: [Python, simanneal, Simulated annealing, Excel]
status: complete
tags: [math-modeling, optimization, python]
category: math-modeling
cover: ./schedule-cost-vs-steps.png
featured: 3
---

## Background

For the 2025 International Mathematical Modeling Challenge, our team selected 20 clubs for a global football league and developed a scheduling model. As the team’s main modeler and programmer, I proposed using simulated annealing and implemented it in Python. I also helped select teams and develop the cost function.

## Methods

### Team selection and scheduling

We chose football because of its worldwide popularity and the availability of data. After allotting the required two spots to each of six continents, we divided the remaining eight according to population. Asia received five additional spots, Africa two, and Europe one.

We used FIFA rankings to approximate the skill of each country’s players. We then selected the highest-ranked countries on each continent and chose the most recent champion of each country’s top league.

In our double round-robin schedule, each team would play every other team once at home and once away. To generate the first week’s games, we paired the first team in a list with the last, the second with the second to last, and so on. Each week, we kept the first team in place and rotated the other 19 by one position. After 19 weeks, the matchups repeated with the home and away teams reversed.

### Cost of a schedule

The order of these 38 games determines how far each team has to travel. For each trip between consecutive games, we scaled four factors from 0 to 1 and applied the following weights.

- **Distance (50%)** received the most weight because our primary objective was to minimize travel. We calculated the distance along the Earth’s surface from each venue’s coordinates and divided it by the maximum distance between venues.
- **Climate (30%)** came next because we assumed players could take over a week to adjust to changes in temperature and humidity. We numbered the four nonpolar Köppen–Geiger climate groups from 1 to 4 and divided the absolute difference between groups by 3.
- **Time zone (10%)** accounted for jet lag. We multiplied the time difference in hours by the number of full three-hour intervals in that difference and divided by 48. Changes of less than three hours had no cost.
- **Elevation (10%)** was the increase in elevation divided by the largest elevation difference between venues. Traveling to a lower elevation had no cost.

We gave these last two factors less weight because we assumed players would adjust to both within a few days. We summed the trip costs across all teams.

### Simulated annealing

There were too many possible orders of the 38 match days to test each one. At each step, the program tried swapping two randomly selected match days for the entire league.

Simulated annealing accepts any swap that lowers the cost. To explore other schedules, it also allows swaps that raise the cost. As a parameter called the temperature decreases, the probability of accepting a given increase in cost decreases. Using simanneal, we compared costs and runtimes for 100 to 100,000 steps, decreasing the temperature from 25,000 to 2.5 each run.

### League expansion

We added clubs from Canada, Colombia, the Netherlands, and Uruguay. With 24 teams, each would play 46 games. To maintain the length of the season, we proposed playing approximately every six days instead of every seven.

### Challenges

The hardest part was deciding what makes a schedule fair and expressing that as a cost. We based our decisions on research. I also came across simulated annealing while researching ways to solve the problem.

## Results

After 100,000 steps, the cost fell from 23,308 for one randomly generated schedule to 9,775, a 58% decrease.

![Line chart of schedule cost across 0, 100, 1,000, 10,000, and 100,000 steps. Cost drops steeply from 23,308 to about 12,000 by 1,000 steps, then flattens to 9,775 at 100,000 steps.](./schedule-cost-vs-steps.png)

*Schedule cost at five step counts. After 100 steps, each successive point represents ten times as many steps.*

We submitted the schedule and a letter explaining our recommendations. Our team received the Successful Participant designation.

## Limitations

The climate cost ignores differences in temperature and humidity within a climate group. Simulated annealing does not guarantee the lowest possible cost. A low total cost can also mask differences in travel between teams.

If I did this again, I would add more factors to the cost function, such as rest days or balance between teams.
