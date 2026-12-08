# Glossary

| Term | Meaning |
|---|---|
| **Process simulator** | Software that connects unit operations into a plant flowsheet to model, analyse and optimise a process |
| **Flowsheet** | The diagram and model of units and the streams that connect them |
| **Flowsheeting** | Steady-state heat and mass balancing, sizing and costing of a whole process |
| **Unit operation** | A single piece of equipment or step: reactor, column, heat exchanger, pump |
| **Stream** | A flow of material with flow rate, composition, temperature and pressure |
| **Property method** | The thermodynamic model used for properties and phase equilibrium |
| **Degrees of freedom (DOF)** | Variables − independent equations − specifications |
| **Specification** | A variable the user fixes, such as a feed flow or a purity |
| **Recycle** | A stream returned upstream, creating a loop in the flowsheet |
| **Tear stream** | A recycle stream that is cut, guessed and iterated to break the loop |
| **Residual** | How far an equation (or the whole system) is from being satisfied |
| **Tolerance** | The residual size below which the solver declares convergence |
| **Convergence** | The state where all residuals are below tolerance |
| **Loop gain (r)** | In a simple recycle, the factor by which the error shrinks (or not) each pass |
| **Successive substitution** | Feed the calculated value back in as the next guess |
| **Wegstein method** | Accelerated iteration using the slope of the last two points, with bounded step factor |
| **Newton's method** | Solves the linearised system using the Jacobian of derivatives |
| **Jacobian** | Matrix of partial derivatives of the equations with respect to the variables |
| **Sequential-modular (SM)** | Solve unit by unit; recycles need tear streams |
| **Equation-oriented (EO)** | Solve all equations as one system |
| **Simultaneous-modular** | Solve strongly coupled blocks, such as recycle loops, together |
| **NAE** | Nonlinear algebraic equations (steady-state EO problem) |
| **DAE** | Differential-algebraic equations (dynamic EO problem, often stiff) |
| **Garbage in, garbage out** | Wrong inputs or models produce wrong results, even if the run converges |
