# Module 5: Using simulators wisely

**Objectives:** recognise common mistakes, check results for physical sense, and take responsibility for the answer.

## A cube can look done from one side

Hold a cube so that you only see one face and it looks solved. Turn it round and it is not. A simulator that reports **converged** is like that: it has satisfied the equations *you gave it*, which says nothing about whether those equations describe your plant.

{% hint style="danger" %}
**Converged does not mean correct.** Convergence says the numerical problem was solved. It does not say the model, the data or the specifications are right.
{% endhint %}

## Common mistakes

| Mistake | What goes wrong | What to do |
|---|---|---|
| Playing the simulator like a video game | You get numbers without insight | Understand your process first: balances, reactions, operating window |
| Garbage in, garbage out | Wrong inputs or wrong property model give confident wrong answers | Check data and choose the property method deliberately |
| Accepting defaults | Defaults are not decisions (pressure drop, efficiency, tolerances) | Use engineering judgement for each default |
| Loose tolerances | The solver stops while the tear stream is still moving | Tighten and confirm the tear stream stopped changing |
| Skipping sanity checks | Impossible results pass unnoticed | Check energy and mass balances, signs, limits, and orders of magnitude |

## A sanity-check list

1. **Direction.** A cooler cools, a pump raises pressure, a reactor product is not 5 times the feed.
2. **Limits.** Recoveries and conversions are between 0 and 100 percent. Mole fractions sum to 1. Temperatures are above absolute zero and consistent with phase.
3. **Balances.** Overall mass and energy balances close, *and* the individual units make sense.
4. **Physics.** Is the property method appropriate (polar or azeotropic mixtures need non-ideal models)?
5. **Comparison.** Does the answer agree with plant data, a shortcut calculation, or a similar case?

## You are the engineer

The simulator will carry out whatever you tell it. If you tell it something impossible, it may still converge. It cannot know what you meant. Your job is to know the process well enough to notice when the answer is wrong.

{% embed url="https://judebebo32.github.io/Process-Simulators-Rubiks-Cube/checks.html" %}

## Check your understanding

1. A heat exchanger labelled "cooler" shows the outlet hotter than the inlet but the run converged. What do you do?
2. Why can an ethanol–water separation be misleading with an ideal property method?
3. Name two defaults you should always review.

<details>
<summary>Answers</summary>

1. Investigate: check the specification, sign convention, and stream connections before trusting any number.
2. Ethanol–water forms an azeotrope and is non-ideal; an ideal model cannot represent that behaviour.
3. For example pressure drop, equipment efficiency, tolerances and the property method.

</details>

**Final step:** take the [Final quiz](practice.md) (Activity 6).
