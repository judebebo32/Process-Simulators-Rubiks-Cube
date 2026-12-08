# Module 1: Why we simulate

**Objectives:** explain the purpose of a process simulator, list its main uses, and say why the user (you) remains responsible for the answer.

## The black-box feeling

Most students meet a simulator as a program where you drag unit operations onto a canvas, connect streams, press Run, and numbers appear. When it converges it feels like magic. When it fails it feels like a lock with no key. The goal of this course is to replace that feeling with a mental model.

## What a process simulator is

A process simulator is a computer-based tool used to **model, analyse and optimise** chemical processes by virtually connecting unit operations into a complete plant flowsheet. Behind the canvas it does three jobs:

1. **Mass and energy balances** for every unit and for the plant as a whole.
2. **Thermodynamics and physical properties** (vapour-liquid equilibrium, enthalpies, densities) through a chosen property method.
3. **Reaction kinetics and equipment models** where they matter (reactor performance, column stages, heat-exchanger duty).

Then a **solver** finds values of all stream variables that satisfy all of those equations at the same time. That solving step is the heart of this course.

{% hint style="warning" %}
A simulation is only an **approximation** of reality. How reliable it is depends on the models, the data and the assumptions you chose. Judging that reliability is your job, not the software's.
{% endhint %}

## What simulators are used for

| Use | Example question |
|---|---|
| Model an existing facility | Does our current column meet spec at today's feed rate? |
| Troubleshoot | Why did the product purity drop after the feed change? |
| Optimise energy, material and cost | Can heat integration cut steam use by 15 percent? |
| Design a new facility | What size reactor and column does the new plant need? |
| Compare alternatives | Is a membrane or a distillation column cheaper for this split? |
| Process optimisation | What operating pressure minimises cost? |
| Techno-economic analysis | What is the minimum selling price of the product? |
| Life cycle assessment | What are the emissions of each route? |

## Flowsheeting in one sentence

Flowsheeting is **steady-state heat and mass balancing, sizing and costing** of a whole process. It is used for new plants, for existing plants, for operations, and for plant-wide control studies.

## Why a Rubik's cube?

Because the cube makes the *structure* of solving visible. You can see the pieces, see what each move disturbs, and feel the difference between fixing things step by step and trying to see the whole puzzle at once. The next module builds the mapping.

## Check your understanding

1. In one sentence, what is a process simulator?
2. Name three uses of simulators, one of which is not about design.
3. Why is a simulation described as an approximation?

<details>
<summary>Answers</summary>

1. Software that connects unit operations into a plant flowsheet to model, analyse and optimise a process.
2. For example: troubleshooting, energy optimisation, techno-economic analysis.
3. Because models, data and assumptions are never perfect, so you must evaluate whether the result is reliable.

</details>

**Watch:** [The concept of a process simulation, easily explained](videos.md) (video 1).
