---
title: Guided-Recovery Actuator Modeling Rig
summary: A test rig designed to measure how a servo pulls in and releases a parachute’s brake line under varying tension for Duke Aero’s guided recovery simulation.
date: 2026-11-01
when: Nov 2026 – present
role: "Project lead: actuator model, test procedure, rig CAD, Arduino and electronics"
team: Duke Aero recovery
tools: [Arduino, magnetic angle sensor, load cell, Onshape, 3D printing]
status: in-progress
tags: [aerospace, testing, controls, embedded]
category: engineering
cover: ./rocket-servo-actuator-test-rig-cad.png
featured: 3
draft: true
---

## Overview

I lead a project to model the motion of the parachute steering servo for Duke Aero, Duke University’s student rocketry team. I designed a test rig in Onshape to measure how the servo moves under varying line tension. I also developed the model and test procedure and planned how to use an Arduino to collect the data.

In guided recovery, we steer the parachute by pulling on its brake lines. The flight computer sends a command to a servo, a motor that rotates to a specified angle. As the servo turns, it winds or unwinds the line on a spool. To simulate how the parachute will turn, we need to know how much line the servo has pulled in at any given time.

## Approach

There is a delay between when the servo receives a command and when it starts to move. Once it starts moving, the time it takes to reach the commanded angle depends in part on how far it has to turn. For example, the servo may reach its maximum speed over several revolutions but never reach that speed for a small change in angle.

I used the command sent to the servo and the tension in the line as inputs to my model. The command determines the angle the servo should ultimately reach. To determine how fast the servo will turn after the initial delay, I used the difference between the commanded angle and the current angle of the servo.

In this model, the larger the difference between the two angles, the faster the servo turns, up to its maximum speed. As the servo approaches the commanded angle, the difference decreases and the servo slows down. I included a time constant, a measure of how quickly this difference decreases once the servo is below its maximum speed.

I modeled the maximum speeds for pulling the line in and letting it out separately so that I can compare the two speeds at the same tension. I will also use the test data to determine whether the delay, time constant and maximum speeds vary with line tension.

I defined zero degrees as the position at which the brake lines are fully released. From this reference point, I can use the angle of the spool and its radius to calculate how much line has been pulled in.

## Implementation

### Test rig

I designed the rig to measure the angle of the spool with a magnetic angle sensor and the tension in the line with a load cell, which measures force. The spool turns with the servo, so we can use the same angle measurement to determine how fast the servo is turning and how much line it has pulled in.

<div class="figure-small">

![3D CAD model of a servo mounted in a gray-and-blue frame, turning a flanged spool next to a small sensor circuit board fixed to the opposite bracket.](./rocket-servo-actuator-test-rig-cad.png)

*The servo and spool assembly I designed in Onshape.*

</div>

A microcontroller will send a sequence of commands to the servo and log the time, command, angle and tension on a laptop. By recording the commands along with the sensor readings, we can determine when the servo started moving relative to when we sent a given command and how far it had turned by the time we sent the next one.

### Relating commands to angles

After calibrating the load cell and zeroing the angle sensor, we will first run the servo without a load. We will vary the command in increments over its full range, allowing the servo to settle at each angle before sending the next command. From the final angle for each command, we can determine how much the angle changes for a given change in the command. I will use this relationship to calculate the target angle for each of the subsequent tests.

### Measuring delay and response time

We will then make small changes in the commanded angle under varying line tension. I chose small changes for this test so that the servo can reach the target angle without reaching its maximum speed.

For each trial, we will measure the time between the command and the first movement of the spool. We will average these delays over repeated trials at each tension. To exclude the initial delay from the estimate of the time constant, I will use only the data from the first movement onward.

I will plot the difference between the measured and commanded angles over time and fit an exponential curve to estimate the time constant. However, if the servo turns at a constant speed until it reaches the target angle, the graph will be linear and I will omit the time constant from the model.

### Measuring maximum speed

Finally, we will have the servo make several revolutions in each direction so that it has time to reach its maximum speed. When we plot angle against time, the portion of the graph where the servo is moving at a constant speed should be linear. The slope of this section gives us the change in angle per unit of time. We will compare the magnitudes of the slopes for the two directions at each tension.

### Challenges

The hardest part so far has been building the model, specifically describing the servo’s delay, speed and response to line tension. I started with a simple version and added detail only where it was needed.

## Results

The rig is designed in CAD. We have not built it or started testing, so there are no measurements yet.

## Next Steps

To validate the model, we will first use it to predict the angle of the servo over the course of a realistic sequence of commands. We will then send the same commands to the servo on the rig and compare the predicted and measured angles throughout the sequence. Even if the servo reaches the predicted final angle, it may take more or less time than predicted to get there.

In hardware-in-the-loop testing, we will use the actual flight computer to control a simulated parachute. The model will convert the flight computer’s commands into brake line positions for the simulation. We can also use the time it takes the servo to complete a given movement to determine how soon the guidance system can send the next command.

For drop tests, we will use the commands recorded by the flight computer to estimate how much line the servo had pulled in at any given point during the drop. We can then relate the parachute’s turn to the estimated position of the brake lines at that time.
