# Module 2: The cube as a system

**Objectives:** describe both the cube and a chemical process as systems of interacting variables; use the mapping table to translate between them.

## A cube is a system

A Rubik's cube has 26 visible pieces and 54 stickers. Three things make it a system rather than a pile of plastic:

1. **Structure.** Corner, edge and centre pieces; each kind has fixed behaviour. The centres never move relative to each other.
2. **Rules.** You may only turn a face by a quarter turn. That is a set of *allowed operations*.
3. **Interactions.** One turn moves many pieces at once. Fixing one place can disturb another.

Anyone who has solved a cube knows the practical lesson: you do not fiddle randomly. You apply **algorithms**, short move sequences that achieve a specific change while **preserving earlier progress**.

## A chemical process is a system

A plant has multiple unit operations. Each stream carries interacting variables (flow, composition, temperature, pressure). Mass and energy balances and thermodynamic constraints tie the variables together, just as the geometry of the cube ties its pieces together.

## The mapping

| Rubik's cube | Process simulator |
|---|---|
| Pieces (and their positions) | Variables (flows, compositions, T, P) |
| A move or an algorithm | Equations and solver steps |
| Solved cube | Converged solution: all equations satisfied |
| Scrambled cube | Unknown or inconsistent conditions |
| Layer by layer | Sequential-modular strategy |
| Treat all pieces and constraints at once | Equation-oriented strategy |
| Solve a tightly linked block together | Simultaneous-modular strategy |
| Algorithms preserve earlier progress | Numerical methods preserve convergence progress |

{% hint style="info" %}
No analogy is perfect. The cube has exactly one solved state; a flowsheet can have several mathematical solutions, and some are not physically meaningful. Keep that in mind in Module 5.
{% endhint %}

## The residual

How do you measure how far from solved the cube is? Count misplaced stickers. In the activity below the **residual** is the misplaced fraction of the 48 movable stickers. A simulator does the same with equations: it computes the **residual** (how far each equation is from being satisfied) and works until all residuals fall below a tolerance.

## Try it

{% embed url="https://judebebo32.github.io/Process-Simulators-Rubiks-Cube/cube.html" %}

Scramble the cube, press one move, and watch the residual. Then scramble 25 moves and let the solver retrace the history.

## Check your understanding

1. What on the cube corresponds to the unknown variables of a flowsheet?
2. What does "solved" correspond to?
3. Why can a single move increase the residual even when you are heading in the right direction?

<details>
<summary>Answers</summary>

1. The positions and orientations of the pieces (the stickers that are not yet at home).
2. A converged solution, where every equation is satisfied within tolerance.
3. Because variables are coupled. A move changes many pieces; fixing one can disturb others, the same way a recycle loop does.

</details>

**Watch:** [How to solve the Rubik's cube in 5 easy steps](videos.md) (video 6): notice how every step is a *fixed algorithm* that protects what is already solved.
