---
title: Guided-Recovery Power Distribution Board
summary: I designed the power distribution board and drew the KiCad schematic for Duke Aero’s guided recovery flight computer.
date: 2026-09-21
when: Sep 2026 – present
role: "Design and schematic owner: requirements, power architecture, part selection, schematic and interlink pinout"
team: Duke Aero avionics (guided recovery)
tools: [KiCad, kicad-cli, Git/GitLab]
status: in-progress
tags: [aerospace, embedded, pcb, hardware, power-electronics]
category: engineering
cover: ./power-board-3d-model.png
draft: true
---

## Overview

I designed the power distribution board for Duke Aero’s guided recovery flight computer. Duke Aero is Duke University’s student rocketry team. During guided recovery, the flight computer steers the rocket’s parachute by controlling the pull on its brake lines.

With input from my teammates on the avionics team, I determined the power requirements for the system, selected the parts and drew the schematic for the board.

## Approach

Power conversion can introduce electrical noise that interferes with sensor readings. It is common practice to keep the circuitry used for power conversion away from sensitive sensors. For this reason, we decided to separate power and logic.

### Requirements and earlier designs

I started with the team’s design document for the guided recovery computer and checked the power requirements it listed against the datasheets for the parts we planned to use. A datasheet specifies the conditions under which a given part can operate. I kept a list of open questions, including which design decisions depended on the answer to each question.

I also reviewed the team’s earlier power distribution boards. For each section of the circuit, I made a trade table comparing the parts proposed in the design document with those used in earlier designs and other alternatives I found. I noted where each option came from, whether it met the requirements for that section and the advantages and disadvantages of using it. When several parts met the requirements, I preferred to reuse a part if we had a team schematic showing how it was used.

### Power and heat estimates

When I received the updated specifications for the guided recovery system, I revised my initial estimates of how much power the system would require. For example, I replaced a single estimate for a group of electronics with a table listing the typical and peak demand of each part and the source of each value. Where I did not yet have a value from a datasheet, I marked it as an estimate.

While some parts only briefly operate at peak power, I estimated the maximum demand by assuming that all of these peaks coincided. I then added a margin to this estimate.

In addition to the power used by the flight computer and steering mechanism, I had to account for the power lost as heat during conversion. Efficiency is the fraction of the input power delivered to the output. I divided the required output power by the estimated efficiency to determine the input power. The difference between the two is an estimate of the power dissipated as heat.

I used these calculations to rule out parts that could handle the typical demand but would not meet the peak requirement. For each section, I documented which parts I chose and where the circuit design came from. I then checked the completed parts list against the datasheets.

![Flowchart: requirements and earlier designs, trade tables, part selection with power and heat estimates, KiCad schematic, datasheet wiring check, and PCB layout by teammates.](./design-process.svg)

*The design process, from determining the power requirements to laying out the board.*

## Implementation

I used KiCad to draw the schematic, a diagram of how the parts of a circuit are electrically connected. I divided the circuit into sections and drew each on a separate sheet. To represent the parts on each sheet, I used symbols from KiCad’s libraries and from previous team designs.

In KiCad, wires on different sheets with the same global label are electrically connected. I used KiCad’s command-line tools to check individual sheets as I drew them. Some connections were incomplete until I had drawn the corresponding section on another sheet.

I also specified how the boards would connect to one another. I documented these connections for my teammates and updated the document as we revised the design.

### Checking the wiring

KiCad’s electrical rules check did not flag any errors in the completed schematic. However, a connection can satisfy these rules and still be incorrect for a given part.

Before layout, I used an AI model to check the wiring pin by pin against each part’s datasheet. For this check, I used a netlist exported from KiCad, which identifies the pins that are electrically connected to one another. I also asked the model to repeat my calculations using the equations in the datasheets. The model then compared its results with my design notes, which it had not seen during the initial check.

My teammates did the printed circuit board (PCB) layout, which determines the physical placement of the parts and the paths of the connections between them. My involvement in the layout was minimal.

![3D model of a green circuit board with a curved cutout at one end, mounting holes, a large cylindrical capacitor and groups of smaller parts.](./power-board-3d-model.png)

*A 3D model of the board. My teammates did the layout.*

### Challenges

Power conversion was new to me, so the hardest part was learning power design as I went. I relied on advice and feedback from more experienced teammates.

## Results

We finalized the first revision of the board on November 16, 2026. We have ordered the board, but as of December 23 it has not arrived. We have yet to assemble or test it.

## Next Steps

Once the board arrives, we plan to assemble it and test it on the bench. We will check power regulation and whether the flight computer can communicate with its sensors. We then plan to use a hardware-in-the-loop test rig, which allows us to test the flight computer under simulated flight conditions.

If I started over, I would ask my teammates to review the design at earlier stages.
