# Module 3: Inside the solver

**Objectives:** explain tear streams and recycles, count degrees of freedom, and describe how successive substitution, Wegstein acceleration and Newton's method reach convergence.

## Step 0: is the problem well posed?

Before any solver runs, count:

**Degrees of freedom (DOF) = variables − independent equations − specifications**

* DOF = 0: well posed, one solution (a cube with exactly the right pieces fixed).
* DOF > 0: under-specified, infinitely many solutions (too few pieces fixed).
* DOF < 0: over-specified, contradictory (pieces fixed that cannot all be right).

For a steady unit with no reaction, every stream has C variables (one total flow plus C−1 mole fractions) and the unit has C material balances. With one reaction add one variable for the extent of reaction.

**Worked example.** A reactor with one feed and one product, three components, one reaction. Variables = 2 × 3 + 1 = 7. Equations = 3. If you specify 4 independent variables (for example the feed flow, two feed compositions and the conversion), DOF = 7 − 3 − 4 = 0. Well posed.

{% embed url="https://judebebo32.github.io/Process-Simulators-Rubiks-Cube/dof.html" %}

## Step 1: recycles create loops

Without a recycle, a sequential simulator can compute unit 1, then unit 2, then unit 3, straight through. With a recycle, unit 1 needs the recycle stream, which depends on unit 3, which depends on unit 1. The calculation chases its own tail.

The standard remedy is to **tear** the loop: cut the recycle stream, **guess** its values, calculate around the loop, **compare** the calculated stream with the guess, and update the guess. Repeat until the difference (the residual) is below tolerance. The cut stream is the **tear stream**.

## Step 2: a toy recycle you can solve by hand

A fresh feed F = 100 kmol/h enters a reactor that converts a fraction X. A separator returns a fraction φ of the unconverted material as recycle R. Then

R = φ (1 − X) (F + R)

Define the **loop gain** r = φ(1 − X). Rearranged, R = r F / (1 − r). For X = 0.6 and φ = 0.8, r = 0.32 and R = 47.06 kmol/h.

### Successive substitution (direct iteration)

Guess R, compute the new R, use it as the next guess. The error shrinks by about the factor **r** each pass. Since the simulator stops when the relative change per pass is below a tolerance, the iterations needed are about

N ≈ ln( tol / (1 − r) ) / ln(r)

For r = 0.32 and tol = 10⁻⁶ that is about 13 iterations. For r = 0.855 it is about 76. When r approaches 1 the loop is *stiff* and convergence crawls. High recycle ratios are the classic difficulty of sequential flowsheets.

### Wegstein acceleration

Wegstein estimates the slope of the iteration from the last two points and extrapolates. For this linear toy problem an unbounded Wegstein step is exact in one jump, but real simulators bound the acceleration factor (commonly to between −5 and 0) to avoid wild steps on nonlinear problems.

### Newton's method

Newton linearises the whole set of equations using the **Jacobian** (matrix of derivatives) and solves for the correction. It converges very quickly near the solution, but needs a good starting point and derivative information. This is the engine of the equation-oriented approach in Module 4.

{% embed url="https://judebebo32.github.io/Process-Simulators-Rubiks-Cube/recycle.html" %}

## Cube connection

Each cube algorithm *preserves* what you have already fixed while changing something new. A good numerical method does the same: each iteration should reduce the residual rather than throw away earlier progress. A bad guess is a random move, it may help, but you cannot count on it.

## Check your understanding

1. What is a tear stream, and why is it needed?
2. Compute the DOF for a mixer with 2 inlets and 1 outlet, two components, no reaction, where you specify both inlet flows and both inlet compositions.
3. r = 0.9. Roughly how many successive-substitution iterations are needed for tol = 10⁻⁶?

<details>
<summary>Answers</summary>

1. A stream cut to break a recycle loop. The solver guesses it, calculates around the loop and updates the guess until it stops changing.
2. Variables = 3 streams × 2 = 6; equations = 2; specs = 4; DOF = 0.
3. ln(10⁻⁶ / 0.1) / ln(0.9) ≈ −11.5 / −0.105 ≈ 109 iterations.

</details>

**Watch:** videos 2 (Sequential Modular Approach) and 3 (Newton-Raphson for systems) in the [Video library](videos.md).
