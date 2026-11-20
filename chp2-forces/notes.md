# The Nature of Code: Chapter 2, Forces (Notes)

**Goal of the chapter:** build a simple physics engine in which objects respond to environmental forces on a canvas. The chapter shows how to turn a force into a `p5.Vector` and pass it to `applyForce()`. It favors speed and clarity over physical precision.

---

## Table of Contents

1. [Forces and Newton's Laws](#1-forces-and-newtons-laws)
2. [Force Accumulation](#2-force-accumulation)
3. [Factoring In Mass](#3-factoring-in-mass)
4. [Creating Forces (Made Up vs. Modeled)](#4-creating-forces)
5. [Parsing Formulas](#5-parsing-formulas)
6. [Friction](#6-friction)
7. [Drag (Air and Fluid Resistance)](#7-drag)
8. [Gravitational Attraction](#8-gravitational-attraction)
9. [The n-Body Problem](#9-the-n-body-problem)
10. [The Ecosystem Project](#10-the-ecosystem-project)
11. [Quick Reference](#11-quick-reference)
12. [Summary and Key Takeaways](#12-summary-and-key-takeaways)

---

## 1. Forces and Newton's Laws

**Definition used in the book:** *a force is a vector that causes an object with mass to accelerate.*

### First Law (inertia)

- Objects at rest stay at rest, and objects in motion keep constant speed and direction, **unless acted on by an unbalanced force**.
- This overturned Aristotle's roughly 2,000-year-old view that motion needs a continuous push.
- **Equilibrium:** the forces cancel and the net force is zero. A falling ball reaches **terminal velocity** when air resistance equals gravity.
- **In code:** `update()` shouldn't change velocity unless a nonzero net force exists.

### Third Law (action/reaction)

- Forces come in **pairs**, equal in strength and opposite in direction. Each acts on a *different* object, so they don't cancel, and the motions needn't be equal.
- Examples: pushing a wall, or pushing a truck while on roller skates.
- **In code:** if `f` is the force of A on B, the force of B on A is `p5.Vector.mult(f, -1)`.
- It is often fine to skip the reaction. Wind doesn't need to be pushed back on by the object, and the air isn't modeled at all. Gravitational attraction between bodies (Example 2.8) is where both halves matter.

### Second Law (the one that matters most here)

- **F = M × A**, rearranged to **A = F / M**.
- Acceleration is proportional to force and **inversely proportional to mass**.
- **Weight vs. mass:**

| Term | Meaning |
| ---- | ------- |
| Mass | Amount of matter (kg), the same on the moon |
| Weight | Force of gravity on the object (w = m × g, in newtons), one-sixth as much on the moon |
| Density | Mass per unit volume |

- **Pretend pixel world:** if every mass is 1, then A = F. That is why force is "where it all begins."

---

## 2. Force Accumulation

**The problem:** `this.acceleration = force` *overwrites* the previous force, so applying wind and then gravity loses the wind.

**Fix 1: accumulate (add) forces.** The full second law says *net force* equals mass times acceleration, so acceleration is the sum of all forces divided by mass.

```javascript
applyForce(force) {
  this.acceleration.add(force);
}
```

**Fix 2: clear acceleration every frame.** Acceleration has **no memory**, because it reflects only the forces present *this* frame. Position, by contrast, must be remembered.

```javascript
update() {
  this.velocity.add(this.acceleration);
  this.position.add(this.velocity);
  this.acceleration.mult(0);   // clear after applying
}
```

**Time step:** the book assumes one `draw()` cycle equals one time step (no `dt`). This is simpler but less accurate, and it is revisited in Chapter 6 with physics libraries.

> **Exercise 2.1:** a helium balloon that floats up and bounces off the top of the window, with wind that varies over time (Perlin noise).

---

## 3. Factoring In Mass

### Units

- Distances are in **pixels** and time is in **frames** (for example, 2 pixels per frame).
- p5.js has no unit of mass, so invent your own ("pixeloids," "yurkles").
- For visualization, circle size is tied to mass. In the real world, size doesn't determine mass (a metal ball vs. a balloon). Mass is a **scalar**.

### Divide by mass, but copy first

**The bug:** vectors are passed **by reference**. If `applyForce()` does `force.div(this.mass)`, it permanently changes the shared vector. `moverB` then receives wind already divided by `moverA`'s mass.

```javascript
applyForce(force) {
  let f = force.copy();          // protect the original
  f.div(this.mass);
  this.acceleration.add(f);
}
```

**Equivalent with the static method (Exercise 2.2):**

```javascript
applyForce(force) {
  let f = p5.Vector.div(force, this.mass);
  this.acceleration.add(f);
}
```

### The Mover class (final form)

| Piece | Role |
| ----- | ---- |
| `constructor(x, y, mass)` | Takes position and mass as arguments so objects vary |
| `applyForce(force)` | Second law: divide by mass, add to acceleration |
| `update()` | Velocity, then position, then clear acceleration |
| `show()` | Draws a circle sized by mass |
| `checkEdges()` / `bounceEdges()` | Bounce off canvas edges by reversing velocity |
| `contactEdge()` | True when within 1 pixel of the bottom edge |

---

## 4. Creating Forces

Two ways to get a force:

1. **Make it up.** You're the creator of the world, so pick numbers. Wind of `createVector(0.01, 0)` or gravity of `createVector(0, 0.1)` both work.
2. **Model it.** Translate a physics formula into code.

### Examples 2.1 to 2.3

| Example | Idea |
| ------- | ---- |
| 2.1 | One mover with gravity (always) and wind (while the mouse is pressed) |
| 2.2 | Two movers of different mass. The small one reacts more strongly because A = F/M |
| 2.3 | **Gravity scaled by mass**, so both objects fall at the same rate (Galileo and the Leaning Tower of Pisa) |

**Why scaling gravity by mass works:** real gravitational force grows with mass, then the division by mass in the second law cancels it, so all objects accelerate equally. Wind is independent of mass, so the lighter object still speeds up faster.

```javascript
let gravityA = p5.Vector.mult(gravity, moverA.mass);
moverA.applyForce(gravityA);
```

**Practical note:** with many objects, use an **array and a loop** rather than duplicating every call.

> **Exercise 2.3:** an invisible force pushing objects back from the edges, stronger when closer.
> **Exercise 2.4:** make the *edge* of the circle bounce, not the center (requires a `radius`).
> **Exercise 2.5:** variable or interactive wind, such as a fan at the mouse.

---

## 5. Parsing Formulas

Three tips for reading physics formulas:

1. **Evaluate the right side, assign to the left**, just like code.
2. **Vector or scalar?** An arrow over a symbol means a vector, and a hat (v̂) means a unit vector.
3. **Adjacent symbols multiply.**

**The repeatable process for modeling any force:**

1. Understand the concept.
2. Split the formula into **direction** and **magnitude**.
3. Translate it to code, producing a vector for `applyForce()`.

---

## 6. Friction

**Concept:** a dissipative force from two surfaces in contact. Kinetic energy turns into another form (heat). The book models only kinetic friction, not static.

**Formula:** `f = −μ · N · v̂`

| Part | Meaning | In code |
| ---- | ------- | ------- |
| −1 × v̂ | Direction: opposite to velocity | copy velocity, `mult(-1)`, normalize |
| μ (mu) | Coefficient of friction (ice is low, sandpaper is high) | an arbitrary constant, e.g. `c = 0.1` |
| N | Normal force (perpendicular to the surface) | simplified to `1` |

```javascript
let friction = mover.velocity.copy();
friction.mult(-1);
friction.setMag(c);          // magnitude = c * normal
mover.applyForce(friction);
```

**Important details:**
- **Copy the velocity** or you'll reverse the object's own motion.
- **Normalize** because friction's strength is independent of speed.
- **When to apply it** is your choice. Here, friction applies when `contactEdge()` is true.
- **Inelastic bounce:** multiply velocity by a factor such as `-0.9` on each bounce, so 10% is lost. A perfect bounce is an idealized *elastic* collision.

**Example 2.4:** wind (on click), gravity (always), and friction (at the bottom). The mover eventually comes to rest.

> **Exercise 2.6:** two objects with different masses and per-object friction coefficients. Should friction be a Mover method?
> **Exercise 2.7:** toss the circle with the mouse instead of using wind.

---

## 7. Drag

**Concept:** friction as an object moves through a liquid or gas (also called viscous force, air resistance, or fluid resistance). It slows an object but should never reverse it.

**Full formula:** `F_d = −½ · ρ · v² · A · C_d · v̂`

| Symbol | Meaning | Treatment in the book |
| ------ | ------- | --------------------- |
| −½ | Constant (negative means opposite to velocity) | folded into `C_d` |
| ρ | Fluid density | set to 1 |
| v² | Speed squared | `velocity.mag()` squared |
| A | Frontal surface area | ignored (all objects treated as spheres) |
| C_d | Coefficient of drag | the one tunable constant |
| v̂ | Velocity unit vector | direction is opposite to velocity |

**Simplified:** magnitude = `c × speed²`, direction = opposite to velocity.

```javascript
let speed = this.velocity.mag();
let dragMagnitude = c * speed * speed;
let drag = this.velocity.copy();
drag.mult(-1);
drag.setMag(dragMagnitude);
```

### The Liquid class

| Member | Purpose |
| ------ | ------- |
| `x, y, w, h` | Rectangle bounds |
| `c` | Coefficient of drag (low is air-like, high is molasses-like) |
| `contains(mover)` | Is the mover's position inside the rectangle? |
| `calculateDrag(mover)` | Returns the drag force vector |
| `show()` | Draws the liquid |

The intended interaction reads like a sentence: *"if the liquid contains the mover, apply the drag force to it."*

```javascript
if (liquid.contains(mover)) {
  let dragForce = liquid.calculateDrag(mover);
  mover.applyForce(dragForce);
}
```

**Example 2.5:** nine movers of random mass spaced evenly with `40 + i * 70`. Small movers slow down much more than large ones, because the acceleration is F/M. (The chapter's draw loop calls the method `liquid.drag()`, while the class defines `calculateDrag()`. Use one name consistently.)

> **Exercise 2.8:** with a high drag coefficient, circles can *bounce* off the liquid because of large time steps. Use `limit()` to prevent reversal, and try different drop heights.
> **Exercise 2.9:** boxes falling into water, with drag based on the side hitting the water.
> **Exercise 2.10:** lift-induced drag (a perpendicular force that lifts an angled wing).

---

## 8. Gravitational Attraction

**Concept:** every object with mass attracts every other object. The apple pulls on Earth too (third law), but Earth is far more massive.

**Formula:** `F_g = G · m₁ · m₂ / r² · r̂`

| Part | Effect |
| ---- | ------ |
| G | Scaling constant (setting it to 1 is fine) |
| m₁, m₂ | Bigger masses give a stronger force |
| r² | Force is **inversely proportional to distance squared** |
| r̂ | Unit vector from one object toward the other |

### Computing it (direction first, then magnitude)

A vector pointing from one object to another is the **difference of positions**, and its length is the **distance**:

```javascript
let force = p5.Vector.sub(this.position, mover.position);  // direction
let distance = force.mag();                                 // grab distance first
let strength = (G * this.mass * mover.mass) / (distance * distance);
force.setMag(strength);                                     // normalize and scale
return force;
```

### Division danger and `constrain()`

- A tiny distance gives a huge force (the mover flies off), and a large distance gives an almost nonexistent one.
- Clamp the distance **before** using it in the formula:

```javascript
distance = constrain(distance, 5, 25);
```

### Design choice: how should objects communicate?

| Option | Verdict |
| ------ | ------- |
| Global function `attraction(a, m)` | Rejected (not object-oriented) |
| `attractor.attract(mover)` | Possible |
| `mover.attractedTo(attractor)` | Possible |
| `attract()` **returns a force** that you pass to `applyForce()` | **Author's favorite**, because it keeps one consistent way to apply forces |

### Classes and examples

- **Attractor:** a fixed position and a mass, with `attract()` and `show()`.
- **Example 2.6:** one mover and one attractor (with `G` as a global scaling constant).
- **Example 2.7:** one attractor and ten movers in an array.
- **Mass and area (Exercise 2.11):** area is πr², so draw the diameter as `sqrt(mass) * 2` to make mass proportional to area.

> **Exercise 2.12:** systems of both movers and attractors. Try invisible attractors and trail patterns.
> **Exercise 2.13:** design your own rules, such as attraction that weakens as objects get closer, or attract far and repel near.

---

## 9. The n-Body Problem

**Idea:** many objects attract many objects. Since all forces come in pairs, the Mover/Attractor split is misleading. Use a single **`Body`** class with `attract()` inside it.

| Case | Solvability |
| ---- | ----------- |
| Two-body | Solved with exact equations |
| Three-body or more | No formal solution (chaotic and complex) |

**Two bodies:** call `bodyA.attract(bodyB)` and `bodyB.attract(bodyA)`. **Example 2.8:** give them opposite horizontal starting velocities, such as `(1, 0)` and `(-1, 0)`, for a circular orbit. The results depend entirely on **initial conditions**.

**n bodies (Example 2.9):** a nested loop where every body attracts every other body.

```javascript
for (let i = 0; i < bodies.length; i++) {
  for (let j = 0; j < bodies.length; j++) {
    if (i !== j) {                                // don't attract yourself
      let force = bodies[j].attract(bodies[i]);
      bodies[i].applyForce(force);
    }
  }
  bodies[i].update();
  bodies[i].show();
}
```

**Performance:** this is an **n-squared algorithm**, so it slows quickly as bodies increase. The book promises a fix using spatial subdivision (quadtrees and Barnes-Hut) in Chapter 5.

> **Exercise 2.14:** add a third (or more) body to Example 2.8 and look for choreographies (periodic motions following each other).
> **Exercise 2.15:** switch to repulsion, with all bodies attracted to the mouse but repelling each other.
> **Exercise 2.16:** arrange bodies to orbit the canvas center like a spiral galaxy (a large central body may help).

---

## 10. The Ecosystem Project

Add forces to your creatures:

- Environmental effects such as **water vs. mud**, or the **current of a river**.
- New elements such as **food** or a **predator**, and whether the creature is attracted or repelled by them.
- Think abstractly: design forces based on a creature's **desires or goals**.

---

## 11. Quick Reference

### Functions and methods

| Function | What it does |
| -------- | ------------ |
| `createVector(x, y)` | Make a vector |
| `v.copy()` | Return a new vector with the same data |
| `v.add()`, `v.mult()`, `v.div()` | Modify the vector in place |
| `p5.Vector.add/sub/mult/div()` | Static versions that return a new vector |
| `v.mag()` | Length of the vector |
| `v.normalize()` | Set length to 1 |
| `v.setMag(m)` | Normalize and scale to length `m` |
| `v.limit(max)` | Cap the magnitude |
| `constrain(n, lo, hi)` | Clamp a number to a range |

### Formulas

| Force | Formula | Simplified for p5.js |
| ----- | ------- | -------------------- |
| Newton's second law | F = M × A | `A = F / mass`, accumulated |
| Weight | w = m × g | gravity scaled by mass |
| Friction | −μ N v̂ | `setMag(c)` on the reversed velocity |
| Drag | −½ ρ v² A C_d v̂ | `c × speed²`, opposite to velocity |
| Gravitation | G m₁ m₂ / r² · r̂ | `(G*m1*m2)/(d*d)`, direction from `sub()` |

### Rules of thumb

- **Accumulate, then clear.** Add all forces during the frame, then `acceleration.mult(0)` in `update()`.
- **Copy before dividing**, or use the static `p5.Vector.div()`.
- **Gravity should scale by mass** if you want objects to fall together.
- **Direction and magnitude are separate steps.** Build direction first, then `setMag()`.
- **Constrain distance** in any force that divides by distance.
- **Don't touch position and velocity directly**, except for quick edge-bounce handling.

### Exercise checklist

- [ ] 2.1: helium balloon with noise-driven wind
- [ ] 2.2: `applyForce()` using static `div()`
- [ ] 2.3: invisible force keeping objects in the window
- [ ] 2.4: bounce off the circle's edge, not its center
- [ ] 2.5: variable or interactive wind (a fan at the mouse)
- [ ] 2.6: two objects with different masses and friction coefficients
- [ ] 2.7: toss the circle with the mouse
- [ ] 2.8: use `limit()` to stop drag from reversing motion
- [ ] 2.9: boxes with surface-area-dependent drag
- [ ] 2.10: lift-induced drag (a wing)
- [ ] 2.11: map mass to circle area (`sqrt(mass) * 2`)
- [ ] 2.12: systems of movers and attractors, with trail patterns
- [ ] 2.13: custom attraction and repulsion rules
- [ ] 2.14: three-body choreographies
- [ ] 2.15: repulsion between bodies plus attraction to the mouse
- [ ] 2.16: spiral galaxy orbit

---

## 12. Summary and Key Takeaways

**The big picture:** a force is a vector, and every force follows the same pipeline: **compute a vector, pass it to `applyForce()`, and let the object divide by mass and accumulate it.** Forces can be made up or modeled, and either is valid in a creative simulation.

### The most important ideas

1. **A force is a vector that causes an object with mass to accelerate.**
2. **Newton's first law:** with zero net force (equilibrium), velocity stays constant.
3. **Newton's second law:** A = F / M. This is the core of the chapter.
4. **Newton's third law:** forces come in equal and opposite pairs acting on different objects. Model both halves only when it matters.
5. **Forces must accumulate**, and acceleration must be **cleared every frame**.
6. **Copy vectors before modifying them**, because JavaScript passes objects by reference.
7. **Scaling gravity by mass** makes objects fall at the same rate, while mass-independent forces like wind affect light objects more.
8. **Friction** opposes velocity with constant magnitude. **Drag** opposes velocity with magnitude proportional to speed squared.
9. **Gravitational attraction** is proportional to the masses and inversely proportional to distance squared. Use `constrain()` to keep it well behaved.
10. **The n-body problem** is a nested loop where every body attracts every other (skipping itself). It is an n-squared algorithm.

### Common mistakes to avoid

- Setting `acceleration = force` instead of adding, which loses earlier forces.
- Forgetting to clear acceleration each frame, so forces stack across frames.
- Dividing the original force vector by mass without copying, which corrupts it for the next object.
- Reversing or normalizing the object's own velocity instead of a copy when computing friction or drag.
- Dividing by distance with no `constrain()`, which gives huge or negligible forces.
- Letting a body attract itself in the n-body loop (`i === j`).
- Setting the drag coefficient too high, so the object reverses direction (a time-step artifact).
- Reading mass as size. They are only tied together for visualization.

### One-minute recap

> Forces are vectors. Each object sums the forces applied to it, divides by its mass to get acceleration, then updates velocity and position and clears acceleration. You can invent forces (wind, gravity) or model them from formulas (friction, drag, gravitational attraction) by splitting each into direction and magnitude. Scale, constrain, and apply forces conditionally to get the behavior you want.

### Looking ahead

**Chapter 3 (Oscillation):** angles, trigonometry, and periodic motion, which also let you return to the friction example and compute a proper normal force.

