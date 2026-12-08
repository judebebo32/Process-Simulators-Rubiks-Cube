# Wrap-up and further reading

## What you can now explain

1. A process simulator connects unit operations into a flowsheet and solves the balances, thermodynamics and kinetics together, and it is an approximation.
2. A cube and a process are both systems of interacting variables. Solved means converged.
3. Before solving, count degrees of freedom. With recycles, tear a stream and iterate: successive substitution, Wegstein, Newton.
4. Sequential-modular goes layer by layer; equation-oriented solves everything at once; simultaneous-modular solves coupled blocks together.
5. Converged is not correct. Check direction, limits, balances, physics and comparison.

## Self-check

If you can explain, to a classmate, **why a simulator that says "converged" can still be wrong**, and **why a recycle slows a sequential solver**, you have the main ideas.

## Where to go next

* Pick one simulator (Aspen HYSYS, Aspen Plus, DWSIM, CHEMCAD or PRO/II) and build a flowsheet with a recycle. Change the tear-stream tolerance and watch the iteration count.
* Repeat the same flowsheet in a different mode (sequential, then equation-oriented if your software offers it) and compare behaviour.
* Validate one result against a hand calculation or published data.

## Further reading (search for these topics)

* Textbook chapters on steady-state flowsheeting, tearing and recycle convergence in chemical process design and in your simulator's documentation.
* Documentation of your simulator's "convergence" and "tear stream" settings.
* Introductory material on Newton's method for nonlinear systems in a numerical methods text.

## Credits

Course design and content: Jude A. Okolie. Videos belong to their respective creators and are linked to their original sources. Rubik's Cube is a trademark of its owner; this course is an independent educational analogy and is not affiliated with it.

Contact: jude.okolie@bucknell.edu
