---
title: Modeling the Carbon Cost of Supercomputing
summary: A model of global high-performance-computing energy use and emissions through 2030 under different renewable-energy scenarios. HiMCM Meritorious.
date: 2024-11-01
role: "Computing-power model, research and writing"
team: Team of 4
tools: [Google Sheets, Desmos, Power-law fit, Linear and polynomial regression, TOP500 and EIA data]
status: complete
tags: [math-modeling, data-analysis, energy]
category: math-modeling
cover: ./top500-cores-vs-rank.png
draft: true
---

## Background

For Problem B of the 2024 High School Mathematical Contest in Modeling (HiMCM), our team estimated worldwide electricity use and CO₂ emissions from supercomputing. I developed the model for global computing power, did some of the research, and wrote an equal share of the paper.

## Methods

### Global computing power

We used Google Sheets and Desmos to develop our models. We defined a supercomputer as any computer with at least 1,000 processor cores. For comparison, it would take 125 eight-core processors to reach that cutoff.

The TOP500 list ranks supercomputers by how quickly they perform a given set of calculations (the LINPACK benchmark). The list includes each computer’s core count, but many computers meeting our cutoff fall outside the top 500.

I fit a power law to the June 2024 TOP500 data to estimate the number of cores in a computer given its rank. As the rank increases, the estimated core count approaches zero. I then extrapolated the curve until the estimated core count reached 1,000 and summed the estimated core counts up to that rank.

![Scatter plot of processor cores (log scale) vs. June 2024 TOP500 rank. The fitted curve, 4.3 million times rank to the -0.73 power, drops steeply and levels off just under 50,000 cores at rank 500.](./top500-cores-vs-rank.png)

*Processor core count by TOP500 rank and the power law I fit to the data.*

### Electricity use and CO₂ emissions

For the computers on the TOP500 list that reported power consumption, we plotted power consumption against the number of cores. We used linear regression to estimate power consumption from the global core count.

![Scatter plot of power (MW) vs. millions of cores. Most points cluster below 2 million cores; the fit (power in kW = 0.00295 × cores + 898) rises about 3 MW per million cores.](./top500-power-vs-cores.png)

*Power consumption by core count for the supercomputers that reported both.*

Some supercomputers run continuously, while others run for months at a time on a single task and then sit idle. We assumed the computers were active 80% of the time and multiplied total power by the number of active hours per year.

Carbon intensity is the amount of CO₂ emitted per megawatt-hour of electricity generated. We used annual data from the U.S. Energy Information Administration dating back to 1990 to estimate carbon intensity in 2024. We fit a quadratic function because a straight line fit the data poorly. We then multiplied the estimated carbon intensity by annual electricity use to estimate CO₂ emissions.

### Renewable energy scenarios for 2030

The median power consumption reported by computers on the TOP500 list had changed very little since 2019. Based on this trend, we held annual electricity use constant through 2030 and varied the percentage of electricity generated from renewable sources.

We fit a line to global carbon intensity data from 2000 to 2023 and extrapolated it to 2030. We assumed that renewable sources had no direct CO₂ emissions, so we applied the projected carbon intensity only to the remaining portion of the electricity.

### Waste heat

We assumed that all of the electrical energy used by supercomputers was eventually converted to heat. The LUMI supercomputer supplies heat to buildings in Kajaani through the city’s district heating system. We also looked at a proposal to use waste heat from the University of Edinburgh’s supercomputer to heat homes. To estimate how many homes it could heat, we divided its annual heat output by the annual heating requirement of an average U.S. home.

### Challenges

The hardest part was defining the problem. We had to decide what counted as high-performance computing and what to include in our estimate. We split up the work, did a lot of research, and narrowed the scope using assumptions we could justify.

## Results

We estimated that supercomputers worldwide had roughly 300 million cores and drew about 1 GW of power when active.

We wrote a letter to a United Nations advisory board recommending greater use of renewable electricity and standards for how much power individual components consume.

Our paper received a Meritorious designation, placing us in approximately the top 13% of the 501 teams that chose Problem B.

## Limitations

We assumed that the relationship between rank and core count held for tens of thousands of computers outside the TOP500. We used U.S. carbon intensity data to approximate the global average in 2024, although the sources of electricity vary by country. Our model excluded emissions from manufacturing the computers and building the facilities that house them.

If I did this again, I would start writing the paper earlier, alongside the modeling.
