# Module 4: Three solving strategies

**Objectives:** relate three cube-solving approaches to sequential-modular, equation-oriented and simultaneous-modular simulation, and choose between them for a given situation.

## Strategy 1: layer by layer = sequential-modular (SM)

**On the cube:** solve the first layer, then the middle layer, then the last. Each step builds on what is already done.

**In the simulator:** calculate **unit by unit** in the flow direction. Each unit model takes its inlet streams and computes its outlets. Recycles need tear streams and iteration (Module 3).

| Advantages | Disadvantages |
|---|---|
| Easy to use and understand | Poor performance with many recycles |
| Convergence is easy to control | Directionality: a downstream specification is awkward to impose |
| Rarely fails outright | Hard to add custom unit models |
| Clear diagnostics: you see which unit failed | Limited optimisation capability |

**Typical software:** Aspen Plus (default mode), Aspen HYSYS, CHEMCAD, PRO/II.

## Strategy 2: see the whole cube = equation-oriented (EO)

**On the cube:** treat every piece and every constraint at once and find the complete solution without a fixed order.

**In the simulator:** write **all equations of all units as one large set** of nonlinear algebraic equations (NAE for steady state; stiff differential-algebraic equations, DAE, for dynamic) and solve them **simultaneously**, typically with Newton-type methods.

| Advantages | Disadvantages |
|---|---|
| No directionality: specify any consistent set of variables | Needs good initial guesses |
| Recycles do not slow convergence | Poor failure diagnostics: "it did not converge" with little detail |
| Excellent for optimisation | Harder to set up |
| Fast repeat solves (good for real-time use) | |

**Typical software:** gPROMS, Aspen Custom Modeler, MATLAB/Simulink models written as equations.

## Strategy 3: solve a coupled block together = simultaneous-modular

**On the cube:** some pieces are so tightly linked that you solve that block as a unit (for example, a set of corner and edge pieces in one move sequence) and then carry on layer by layer.

**In the simulator:** keep the familiar modular unit models, but solve **strongly coupled blocks, such as recycle loops, together** with Newton-type steps instead of iterating around the loop one unit at a time.

**Typical software:** Aspen Plus in equation-oriented mode, gPROMS ProcessBuilder.

## Choosing

{% hint style="success" %}
**Rule of thumb.** Learning or a simple flowsheet: SM. Large-scale optimisation with a good initial guess, or many nested recycles: EO. One difficult recycle in an otherwise easy plant: simultaneous-modular.
{% endhint %}

| Situation | Likely choice |
|---|---|
| A once-through process with a good initial guess; you want unit-by-unit error messages | SM |
| A plant-wide optimisation with hundreds of variables | EO |
| Real-time optimisation that must re-solve quickly after small changes | EO |
| A student flowsheet with one small recycle | SM |
| Many interlinked recycles slowing the solver | EO or simultaneous-modular |
| One strongly coupled loop, rest of the plant straightforward | Simultaneous-modular |

{% embed url="https://judebebo32.github.io/Process-Simulators-Rubiks-Cube/strategy.html" %}

## Check your understanding

1. Why is a good initial guess more important in EO than in SM?
2. Why do SM failures tend to be easier to diagnose?
3. Which strategy would you consider first for a flowsheet with six nested recycles that you must optimise?

<details>
<summary>Answers</summary>

1. Newton-type methods on the full system only converge reliably when started near the solution; SM computes unit by unit with each unit model robustly self-contained.
2. You can see exactly which unit or which tear-stream iteration failed.
3. Equation-oriented (or simultaneous-modular), because many recycles slow SM convergence and optimisation is a strength of EO.

</details>

**Watch:** video 2 (Sequential Modular Approach) again, then video 4 or 5 for a real simulator.
