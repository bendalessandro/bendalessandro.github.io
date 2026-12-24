---
title: Simulating Emergency Building Sweeps
summary: A graph model and Monte Carlo simulation of how responders should sweep a multi-room building during an evacuation.
date: 2025-11-01
role: "Co-developed the model and simulation code; analysis and writing"
team: Team of 4
tools: [Python, NetworkX, NumPy, Matplotlib, Jupyter, Monte Carlo simulation]
status: complete
tags: [math-modeling, simulation, python]
category: math-modeling
cover: ./hospital-floor-graph.png
draft: true
---

## Background

For the 2025 High School Mathematical Contest in Modeling (HiMCM), a teammate and I co-developed the model and Python code for our team’s simulation of emergency building sweeps. We split the modeling and programming evenly. I also helped analyze the results and write our team’s paper.

Problem A asked us to minimize the time it took responders to check every room in a building and safely evacuate its occupants.

## Methods

### Modeling the floor plans

We first modeled a six-room building with an exit at either end of a hallway. We then modeled a 24-room hospital ward and an existing office building.

We used NetworkX to represent each floor plan as a graph. Each node represented a room, a section of hallway, or an exit. We connected two nodes if a responder could move directly between them. For example, moving from room 1 to room 19 in the hospital ward takes two steps, one into the hallway and one into room 19.

![A loop of hallway segments connects 24 rooms in blue and two exits in orange.](./hospital-floor-graph.png)

*Our graph of the hospital ward.*

In our object-oriented Python model, each room stored its priority level and whether a responder had checked it. We defined separate classes for occupants and responders. Both stored a location, while the responder class also kept track of the responder’s path and search timer.

### Simulating a sweep

We divided the responders as evenly as possible among the exits so they could search different areas simultaneously. Each responder went to the nearest unchecked room, breaking ties at random. We allowed 10 seconds per step and two minutes per room. If a responder found an occupant, they escorted the occupant to the nearest exit before resuming the search.

We timed each sweep from the first step inside until responders had checked every room and exited.

We also tested a variation in which responders searched nearby high-priority rooms first. For example, we gave the intensive care unit a high priority because we expected patients there to need assistance evacuating.

### Comparing sweep times

We initially assigned 3 occupants to the six-room building, 10 to the hospital ward, and 25 to the office building. Since responders would not know which rooms were occupied, we ran Monte Carlo simulations, randomly assigning occupants to rooms in each trial.

For the hospital ward, we ran 500 trials for each number of responders from 5 to 15. We recorded every sweep time and saved each responder’s path for the fastest trial. We then compared mean sweep times to estimate the time saved by adding one responder.

For our sensitivity analysis, we varied both the number of occupants and the number of responders. We used Matplotlib to plot the minimum sweep time for each combination on a heat map.

### Challenges

The hardest part was the time it took to run hundreds of trials for every setup. To make this manageable, we simplified the rules and organized the code.

## Results

In the hospital ward with 10 occupants, adding a sixth responder decreased the mean sweep time by 241 seconds. By comparison, adding a fifteenth responder decreased it by 26 seconds.

![Box plot of sweep time (s) vs. 5 to 15 responders. Mean time falls with diminishing returns from 2,182.0 s at 5 responders to 1,141.7 s at 15, while the spread narrows by roughly half.](./hospital-sweep-time-boxplot.png)

*Hospital sweep times for 500 trials per responder count. The numbers above the boxes are means.*

In a letter to a local emergency planning committee, we recommended assigning starting locations in advance and using simulations to estimate how many responders each building would need.

Our team received the Successful Participant designation.

## Limitations

We assumed that anyone able to evacuate independently had already left. The remaining occupants stayed in place until a responder found them. In an actual evacuation, an occupant could enter a room that a responder had already checked.

The fastest of 500 trials depended in part on where we placed the occupants. We could not determine whether the responders’ routes in that trial were optimal.

If I did this again, I would start the paper earlier and write it alongside the modeling.
