---
title: Modeling Heat-Wave Risk in Memphis
summary: "A three-part model of indoor heat, future peak grid demand, and neighborhood heat vulnerability for Memphis, Tennessee."
date: 2025-02-28
role: "Indoor temperature model (Question 1) and writing"
team: Team of 4
tools: [R, FactoMineR, factoextra, Python, Excel, Principal component analysis, K-means clustering, Linear regression, Differential equations]
status: complete
tags: [math-modeling, data-analysis, climate]
category: math-modeling
cover: ./q1-indoor-temperature-24h.png
draft: true
---

## Background

For the 2025 MathWorks M3 Challenge, our team modeled the effects of a heat wave in Memphis, Tennessee. I developed the model for Question 1, which asked how the temperature inside a home without air conditioning would change over 24 hours. I also helped write our paper.

Our executive summary for Memphis city officials also addressed future electricity demand and neighborhood vulnerability to heat waves.

## Methods

### Indoor temperature

I divided each house’s total floor area by the number of stories to estimate the area of its roof. Assuming a square footprint and four meters per story, I calculated the area of the walls and the volume of air inside.

The rate of heat transfer through the walls and roof depends on their surface area, insulation and the difference between indoor and outdoor temperatures. I multiplied the volume of air by its density to get its mass. I then calculated its heat capacity, or the energy required to raise the temperature of all the air in the house by 1 °C.

I assumed the house had cooled to the overnight low by morning. To determine how quickly the indoor temperature would change, I divided the rate of heat transfer by the heat capacity of the air. Since we had one outdoor temperature reading per hour, I used Euler’s method to estimate the indoor temperature at the end of each hour from its rate of change at the beginning of the hour.

I converted the five descriptions of shade in the dataset to percentages ranging from 0% to 100% in increments of 25 percentage points. I modeled the intensity of sunlight throughout the day as a parabola and calculated how much sunlight the unshaded portion of the slate roof absorbed. We tested the model across the full range of shade values and plotted indoor temperatures with and without the added heat from sunlight.

### Peak electricity demand

We compared the date of the hottest day each summer with the date of peak electricity demand. Since the two did not always coincide, we used the highest hourly demand recorded by Memphis Light, Gas and Water each summer (June through September). We fit a line to the data from 2012 to 2023 and extended it to 2043.

### Neighborhood vulnerability

We selected five of the 25 variables for each neighborhood. These accounted for households with children, households with elderly residents, households without vehicles, people who walked or took public transit to work, and the proportion of developed open space.

We converted the transportation counts to percentages in Excel. A teammate then used principal component analysis in R to combine the five variables into a smaller set of measures called principal components. We weighted the first two components by the proportion of variation each explained and added them to calculate each neighborhood’s vulnerability score.

We used K-means clustering to classify neighborhoods with similar component scores as having low, medium or high vulnerability.

### Challenges

The hardest parts were the missing information and the 14-hour time limit. We split up the work, simplified the problem, and referred to the underlying physics.

## Results

For a one-story, 88 m² house with 75% of the roof in the shade, the predicted indoor temperature lagged behind the outdoor temperature by about an hour and a half.

![Line chart of temperature (°C) over hours 0–23. Outside peaks near 39 °C at hours 14–15; both indoor curves lag to hour 16, with the solar-modified dashed line peaking just above the blue curve.](./q1-indoor-temperature-24h.png)

*Predicted indoor temperatures for a different home, with and without the effects of solar radiation.*

We predicted a peak demand of 3,394 MW in 2043, with a 95% prediction interval of 2,789 to 4,000 MW. Uptown / Pinch District had the highest vulnerability score.

## Limitations

I assumed all homes had the same insulation and roofing material and did not account for humidity or wind.

Year barely predicted peak demand (R² = 0.073). We had only 10 data points to extrapolate 20 years into the future. The medium and high vulnerability groups overlapped considerably.

If I did this again, I would compare the model’s predictions with measured indoor temperatures.
