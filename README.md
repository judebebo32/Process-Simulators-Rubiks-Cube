# How Process Simulators Work: A Rubik's Cube Analogy

A short course for chemical engineering students who use process simulators but feel the software is a black box.

**Author:** Jude A. Okolie · **Format:** five short modules, curated videos, and six interactive activities · **Time:** about 3 hours

## The idea

A scrambled Rubik's cube looks impossible until you notice that it is a **system**: pieces that interact, rules for how they can move, and algorithms that make progress without undoing earlier work. A chemical process flowsheet is the same kind of system. Units interact through streams, variables are linked by mass and energy balances, and the simulator applies numerical algorithms to find a state where everything is consistent.

By the end you will be able to say, in plain language, **what the simulator is doing when you press Run**, and when not to trust what it tells you.

## Learning objectives

1. **Explain** the purpose of process simulators and where they are used.
2. **Describe** a process and a Rubik's cube as systems of interacting variables.
3. **Explain** how a solver reaches a converged solution (tear streams, recycles, degrees of freedom).
4. **Relate** cube-solving strategies to sequential-modular, equation-oriented and simultaneous-modular simulation.
5. **Apply** engineering judgement: a converged result is not automatically a correct one.

## Start here

{% embed url="https://judebebo32.github.io/Process-Simulators-Rubiks-Cube/" %}

| Module | Cube idea | Simulator idea |
|---|---|---|
| 1. Why we simulate | Why learn the cube at all | Purpose and uses of simulators |
| 2. The cube as a system | Pieces, moves, solved state | Variables, equations, convergence |
| 3. Inside the solver | Does a move help or hurt? | Tear streams, recycles, DOF, Newton |
| 4. Three solving strategies | Layer by layer / all at once / blocks | Sequential-modular, equation-oriented, simultaneous-modular |
| 5. Using simulators wisely | A cube that looks done but is not | Converged does not mean correct |

{% hint style="info" %}
Questions or corrections: jude.okolie@bucknell.edu
{% endhint %}
