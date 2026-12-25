---
title: Increasing Forklift Operator Situational Awareness
summary: A portable radar-and-camera system that warns telehandler operators about people and obstacles in their blind spots on construction sites, designed for Skanska.
date: 2026-09-17
when: Sep – Dec 2026 (phase 1)
role: "Electronics and software lead: radar, camera, in-cab display, wiring and power"
team: Team of 4 (EGR 101, Fall 2026)
tools: [Python, Raspberry Pi 4B, XM125 60 GHz radar, Raspberry Pi Camera, Swift (UWB prototype), Onshape, 3D printing]
status: complete
tags: [engineering-design, embedded, sensors, prototyping]
category: engineering
cover: ./display-running-alert-with-sensor.jpg
featured: 1
---

## Overview

In my first-year engineering design course at Duke, our team of four designed and built a portable device for Skanska to alert forklift operators to people and objects in their blind spots. I led the electronics and software development and helped build and test the prototype.

A telehandler is a forklift with an extendable arm (the boom). When raised, the boom can obstruct the operator’s view to the right and rear of the telehandler. A spotter can help the operator navigate these blind spots, though the spotter is also a pedestrian working near the moving vehicle.

We used radar to detect obstacles in these two areas and cameras to give the operator a live view of each. In our tests, the radar reliably detected people up to 4 m away, a third of our target distance.

![Poster titled “Increasing Forklift Operator Situational Awareness” with photos, CAD models and a testing table covering drop, IPX4, 4 m person range and 2 h 15 min runtime results.](./poster.jpg)

*Our final project poster.*

![Ben D'Alessandro (far left) and three teammates beside their poster and a table displaying the orange mounts and screen reading CAUTION 5' 6".](./team-at-design-showcase.jpg)

*Our team at the design showcase.*

## Approach

### Design criteria

Because Skanska rents the telehandlers, we could not make permanent changes to them. The device also needed its own power supply and could not decrease the lift capacity of the telehandler or cause any additional accidents.

Since the operator would likely install the device alone, we wanted one person to be able to carry it. Our target was less than 50 lb including packaging. We allotted 15 minutes each for installation and training and aimed to keep the cost below $5,000 per unit.

To determine the relative importance of our eight objectives, we compared each one to every other objective and counted how often we prioritized it. Durability ranked first, followed by resistance to environmental conditions. Specifically, we wanted the device to withstand a 2 ft drop, jolts from driving over a curb, and exposure to rain.

### Selecting a design

We initially considered 11 sensing technologies. We needed to detect both moving and stationary objects at short and long distances. For example, the microwave Doppler sensor we considered could detect a moving person but would miss a wall. We also ruled out mirrors because they could not automatically alert the operator.

We narrowed the options down to five combinations of sensors, all of which included a camera for live video. We then used a morphological chart, a table listing the different ways to perform each function of the device. For a given combination of sensors, we could display the video on one large screen or two smaller screens and send audio alerts through speakers in the cab or bone conduction headphones.

We kept the data connection and mounting method constant across designs. We chose wired connections for reliability and to minimize the delay between detection and an alert. The available mounting surfaces on the telehandler determined how we could attach the device regardless of which sensors we chose.

We compared 11 complete designs using a Pugh matrix. For each criterion, we chose a reference design and assigned it a score of 3. We then scored the other designs from 1 to 5 based on how well we expected them to perform relative to that design.

We weighted durability and environmental resistance at 25% each, operating time and detection range at 15% each, and ease of installation and intuitive use at 10% each. We excluded portability and cost from the score because the sensors weighed very little relative to our 50 lb limit and Skanska did not want cost to limit the designs we considered.

The highest-scoring design (3.95 out of 5) combined a camera and radar with ultra-wideband (UWB) tags to identify pedestrians, directional speakers, and one large screen. I prototyped the UWB system, but we dropped the tags from the final design. There was not enough time in the semester to integrate a second component, so we focused on our primary system.

## Implementation

We designed separate mounts for the rear and the right side of the telehandler, where the boom is located. We modeled the sensor and display housings in Onshape and 3D-printed copies for drop testing.

<div class="photo-pair" style="--a: 1.333; --b: 0.75">

![Orange trapezoidal mounting plate bolted to the black rear panel of a telehandler with two hex bolts, featuring a raised circular socket for the sensor module.](./rear-mount-installed-on-telehandler.jpg)
![Orange mount with a cylindrical front housing strapped with webbing to the black frame above a telehandler tire, directly below the green boom.](./boom-side-mount-on-telehandler.jpg)

*The rear mount (left) and the side mount below the boom (right).*

</div>

Each sensor module consists of an XM125 60 GHz radar and a Raspberry Pi camera in an acrylic enclosure with a rain cover.

In an early cardboard prototype, we connected the camera to a Raspberry Pi (a small computer) with a ribbon cable.

I wired the sensors to a Raspberry Pi 4B and connected the Pi to a battery pack. Each module sends the Pi a distance measurement from the radar and a live video feed from the camera.

<div class="photo-pair" style="--a: 0.75; --b: 0.9">

![Top-down view of a Raspberry Pi 4B in an open black case on a workbench, with a white camera ribbon cable bent over corrugated cardboard and jumper wires to a small blue circuit board.](./early-cardboard-prototype-pi-wiring.jpg)
![Raspberry Pi 4B in an open black case stacked on a black power bank with a looped USB-C cable, linked by a white ribbon cable and jumper wires to the taped sensor enclosure on the right.](./raspberry-pi-and-power-bank.jpg)

*The wiring in an early cardboard prototype (left) and the Raspberry Pi, power bank and sensor module (right).*

</div>

I defined the software requirements, integrated the radar and camera feeds with the in-cab display, and tested the alerts.

A switch on the display changes which camera feed is shown. When the radar detects a nearby obstacle, the screen displays a warning and the distance to the obstacle, and a speaker sounds an alert.

<div class="photo-pair" style="--a: 1.455; --b: 0.75">

![Front of the sensor module with the camera at the upper left and the red radar board at the lower right.](./sensor-module-front.jpg)
![Orange hooded display housing outdoors showing STOP TOO CLOSE, 3' 5" and 105 cm below a camera preview, wired to a sensor module with a green rain cover on the orange rear mount.](./display-running-alert-with-sensor.jpg)

*The camera and radar in a sensor module (left) and the display warning of an obstacle 3 ft 5 in away (right).*

</div>

### Challenges

The hardest part of this project was working as a team toward a long-term goal. The hardest technical problem was getting all of the components to work and fit together. We tested the parts separately before combining them, then revised the design over several rounds of testing. We did not fully solve this problem, and we had to reduce the scope of the project.

## Results

### Detection range and operating time

We tested the radar at different distances and angles to determine how far away it could reliably detect a person or a wall. Our target was 12 m across a 60° field of view (30° to either side of center). Over this range of angles, the radar reliably detected people up to 4 m away and walls up to 6 m away.

To measure operating time, we fully charged the 29.6 Wh battery pack and timed how long the device ran before it shut down. It ran for 2 hours and 15 minutes, well short of our 24-hour target.

### Durability and water resistance

While our target was a 2 ft drop, we dropped the screen housing and both mounts from 3 ft onto concrete, grass, and mud. The test called for five drops in each of six orientations (30 drops per surface) without any parts separating. We checked for scratches and breakage.

The screen housing passed. The rear mount also passed, though one corner broke during drop testing.

![Orange rear mount standing on two hex bolts on concrete, holding the clear sensor box and green rain cover on top; its right corner is cracked open, exposing the orange 3D-printed infill.](./mount-corner-damage-after-drop-test.jpg)

*The broken corner of the rear mount after drop testing.*

The side mount failed. It broke when dropped onto concrete but held up on grass and mud.

We tested water resistance by simulating rainfall with the housings tilted up to 60° and checking for water inside. Both the sensor and screen housings passed our IPX4 test for resistance to water splashing from any direction.

### Operator feedback

We planned to ask operators to rate how easy the device was to learn, how distracting it was, and how well it helped them identify obstacles. Our target was an average score of 4 out of 5 on each question. We did not test how intuitive the device was to use because our planned site visit with Skanska did not take place.

## Next Steps

We are continuing this project in spring 2027. We would like to test a higher-capacity battery pack and a radar with a longer range. We would also like to try stronger magnets for the mounts, evaluate whether machining the parts out of aluminum improves their durability, and test the device with telehandler operators on site.

If I started over, I would involve telehandler operators earlier in the project. I would also set targets for detection range and operating time that better matched our budget and schedule.
