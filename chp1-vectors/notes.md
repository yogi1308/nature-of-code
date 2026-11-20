# The Nature of Code: Chapter 1, Vectors (Notes)

**Goal of the chapter:** introduce the **vector**, the most basic building block for programming motion. Everything in the first five chapters of the book depends on it. By the end you can store a mover's position, velocity, and acceleration as vectors and steer it by calculating acceleration alone.

---

## 1. The Point of Vectors

**Euclidean (geometric) vector:** an entity with both **magnitude** (length) and **direction**. Drawn as an arrow from point A to point B, it is an instruction for how to travel from A to B. (Other meanings of "vector" such as the C++ `std::vector` or an epidemiology vector are *not* the focus.)

**Why bother?** The bouncing ball without vectors needs two variables per concept:

| Property | Variables |
| --- | --- |
| Position | `x`, `y` |
| Speed | `xspeed`, `yspeed` |
| Acceleration | `xacceleration`, `yacceleration` |
| Wind | `xwind`, `ywind` |

In 3D you would need three each. With vectors: `let position; let speed;`.

**Honest caveat:** vectors don't let you do anything fundamentally new. They **organize code** and provide **methods for common math** you'll need over and over. The payoff grows with multiple objects and forces (Chapter 2).

**Scope:** stay in 2D for now. `p5.Vector` supports 3D too, but the extra dimension would distract from fundamentals.

---

## 2. Vectors in p5.js

**Think of a vector as the difference between two points**, or instructions for walking from one point to another.

| Vector | Instructions |
| --- | --- |
| (-15, 3) | 15 steps west, 3 steps north |
| (3, 4) | 3 steps east, 4 steps north |
| (2, -1) | 2 steps east, 1 step south |

- **Velocity** = rate of change of position over time. It is a vector: per frame, move some pixels horizontally and some vertically (magnitude + direction).
- **Is position a vector?** Technically it is a single point, but you can treat it as the path from the origin (0, 0) to that point. Then it behaves like a vector.
- **Canvas coordinates:** origin (0, 0) is the **top-left**. Positive y points **down**.

### Creating vectors

```javascript
let position = createVector(100, 100);
let velocity = createVector(1, 3.3);
```

- A vector is just a convenient way to store 2 (or 3) values under one name.
- Use **`createVector(x, y)`**, not `new p5.Vector(x, y)`, except in special circumstances.
- `createVector()` **can't run outside `setup()` / `draw()`** because the library isn't loaded yet. Declare the variable globally, create it inside `setup()`.

### Dot syntax still needed

Functions like `circle()` don't accept a vector, so pull out the components:

```javascript
circle(position.x, position.y, 48);   // correct
// circle(position, 48);              // wrong
```

Same for edge checks: `if (position.x > width || position.x < 0) velocity.x *= -1;`

> **Exercise 1.1:** convert a Chapter 0 walker to vectors. **Exercise 1.2:** convert something of your own that uses separate x/y variables. **Exercise 1.3:** extend the bouncing ball to 3D (a sphere bouncing in a box).

---

## 3. Vector Addition

**Notation:** an arrow over the letter for a vector (v with arrow), plain letter for a **scalar** (single number).

**Rule:** add the components separately.

```
w = u + v
w.x = u.x + v.x
w.y = u.y + v.y
```

*Example:* u = (5, 2), v = (3, 4), so w = (8, 6). Visually, vectors add **tip to tail**.

**Properties** (same as real numbers):

- **Commutative:** u + v = v + u
- **Associative:** u + (v + w) = (u + v) + w

The result doesn't depend on order.

### In p5.js

JavaScript's `+` only works on primitives, so `position = position + velocity` **does not work**. Use the method:

```javascript
position.add(velocity);
```

Inside the class, `add()` is just:

```javascript
add(v) {
  this.x = this.x + v.x;
  this.y = this.y + v.y;
}
```

**Key:** `add()` **changes the vector it is called on** (more in section 10).

---

## 4. More Vector Math: Method Table

These are **methods** of `p5.Vector`. `this` refers to the vector being operated on.

| Method | Task |
| --- | --- |
| `add()` | Adds a vector to this vector |
| `sub()` | Subtracts a vector from this vector |
| `mult()` | Scales this vector by multiplication |
| `div()` | Scales this vector by division |
| `mag()` | Returns the magnitude |
| `setMag()` | Sets the magnitude |
| `normalize()` | Makes the length 1 |
| `limit()` | Caps the magnitude |
| `heading()` | Returns the 2D heading as an angle |
| `rotate()` | Rotates a 2D vector by an angle |
| `lerp()` | Linear interpolation toward another vector |
| `dist()` | Euclidean distance between two vectors (as points) |
| `angleBetween()` | Angle between two vectors |
| `dot()` | Dot product |
| `cross()` | Cross product (3D only) |
| `random2D()` | Random 2D unit vector |
| `random3D()` | Random 3D unit vector |

---

## 5. Vector Subtraction

- **Negative vector:** flip the sign of each component. If v = (x, y), then -v = (-x, -y). Same length, opposite direction.
- **Subtraction = addition of the negative:** u - v = u + (-v).
- **Rule:** subtract components.

```javascript
sub(v) {
  this.x = this.x - v.x;
  this.y = this.y - v.y;
}
```

**Example 1.3:** `mouse.sub(center)` gives the vector from the window center to the mouse. Subtraction effectively moves the **origin** of a position vector, so use `translate(width / 2, height / 2)` to draw the result from the center instead of the top-left.

**Remember:** `sub(a, b)` style thinking: **target minus current** gives a vector pointing *from* current *to* target.

---

## 6. Vector Multiplication and Division

- Multiplying a vector means **scaling** it by a **scalar** (not by another vector).
- Direction stays the same, length changes.
- **Rule:** multiply (or divide) each component.

```javascript
mult(n) {
  this.x = this.x * n;
  this.y = this.y * n;
}
```

*Example:* u = (-3, 7), `u.mult(3)` gives (-9, 21).

- `mult(0.5)` is the same as `div(2)`.
- `div(n)` works the same way with division.

**Algebra rules still hold:**

- Associative: (n x m) x v = n x (m x v)
- Distributive (two scalars, one vector): (n + m) x v = n x v + m x v
- Distributive (two vectors, one scalar): (u + v) x n = u x n + v x n

---

## 7. Vector Magnitude

**Magnitude** = the length of the arrow, written ||v||.

The components form a right triangle, so use the **Pythagorean theorem** (a² + b² = c²):

```javascript
mag() {
  return sqrt(this.x * this.x + this.y * this.y);
}
```

- Magnitude is **always positive**, even when components are negative.
- **Example 1.5:** `mouse.mag()` after `sub(center)` is used as the width of a rectangle.

---

## 8. Normalizing Vectors

**Normalize:** change a vector's length to **1** without changing its direction. The result is a **unit vector** (written with a hat, u-hat).

**Formula:** u-hat = u / ||u||. Divide each component by the magnitude.

*Example:* (4, 3) has magnitude 5, so the unit vector is (4/5, 3/5).

```javascript
normalize() {
  let m = this.mag();
  if (m > 0) {     // can't divide by zero!
    this.div(m);
  }
}
```

**Why it matters:** a unit vector describes **direction only**. Normalize first, then scale to *any* length (because 1 x anything = anything):

```javascript
mouse.normalize();
mouse.mult(50);   // always length 50, any direction
```

**Shortcut:** `setMag(n)` does normalize + mult in one call. The book uses `normalize()` + `mult()` only to emphasize the math, then `setMag()` from here on.

---

## 9. Motion with Vectors

**Motion 101:**

1. Add the velocity to the position.
2. Draw the object at the position.

### The Mover class

Two questions to design any class: **What data does it have? What can it do?**

- **Data:** `position`, `velocity` (both `p5.Vector`).
- **Functionality:** `update()`, `show()`, `checkEdges()`.

```javascript
class Mover {
  constructor() {
    this.position = createVector(random(width), random(height));
    this.velocity = createVector(random(-2, 2), random(-2, 2));
  }

  update() {
    this.position.add(this.velocity);
  }

  show() {
    stroke(0);
    strokeWeight(2);
    fill(127);
    circle(this.position.x, this.position.y, 48);
  }

  checkEdges() {
    if (this.position.x > width) {
      this.position.x = 0;
    } else if (this.position.x < 0) {
      this.position.x = width;
    }
    if (this.position.y > height) {
      this.position.y = 0;
    } else if (this.position.y < 0) {
      this.position.y = height;
    }
  }
}
```

```javascript
let mover;
function setup() {
  createCanvas(640, 240);
  mover = new Mover();
}
function draw() {
  background(255);
  mover.update();
  mover.checkEdges();
  mover.show();
}
```

**Notes:**

- Use `else if` in `checkEdges()` so one check doesn't undo the other (wrap to 0, then immediately wrap back).
- **Objects can hold other objects.** A `Mover` holding `p5.Vector`s is normal. Later: a `ParticleSystem` holds `Particle`s, each holding vectors.
- The constructor takes no arguments for now. Arguments come in Chapter 2.

---

## 10. Acceleration

**Acceleration** = rate of change of velocity. Any change in velocity counts: **speeding up, slowing down, or turning**. It is how you steer an object.

**Trickle-down effect** (order matters):

```javascript
velocity.add(acceleration);
position.add(velocity);
```

**Rule the author sets for himself:** don't touch `velocity` or `position` directly (except to initialize). Come up with an algorithm for **acceleration** and let it trickle down.

**Three algorithms:**

1. A constant acceleration
2. A random acceleration
3. An acceleration toward the mouse

### Algorithm 1: Constant acceleration

```javascript
class Mover {
  constructor() {
    this.position = createVector(width / 2, height / 2);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(-0.001, 0.01);
    this.topSpeed = 10;
  }

  update() {
    this.velocity.add(this.acceleration);
    this.velocity.limit(this.topSpeed);
    this.position.add(this.velocity);
  }
}
```

- Values are tiny **on purpose**: acceleration accumulates into velocity every frame (about 30 or 60 times per second).
- **`limit(max)`** caps magnitude. If it is already under the max, leave it. If over, shrink it to max.

> **Exercise 1.4 (write `limit()` yourself):**
>
> ```javascript
> limit(max) {
>   if (this.mag() > max) {
>     this.normalize();
>     this.mult(max);
>   }
> }
> ```

> **Exercise 1.5:** a vehicle that accelerates on UP arrow and brakes on DOWN arrow. See worked notes at the end of this section.

### Algorithm 2: Random acceleration

```javascript
update() {
  this.acceleration = p5.Vector.random2D();   // random direction, length 1
  this.acceleration.mult(random(2));          // random magnitude 0 to 2
  this.velocity.add(this.acceleration);
  this.velocity.limit(this.topSpeed);
  this.position.add(this.velocity);
}
```

- `random2D()` returns a **unit vector** in a random direction.
- Scale it by a constant (`mult(0.5)`) or a random value (`mult(random(2))`).
- **Another random walker, but smoother:** the old walker randomized *velocity* directly (each step independent). Here the *acceleration* is random, so velocity changes **incrementally** and the motion depends on the previous state. That gives continuity and fluidity.

> **Exercise 1.6:** use Perlin noise (see Example 0.6) to calculate acceleration.

### Worked notes for Exercise 1.5 (vehicle with arrow keys)

Common bugs:

| Symptom | Cause | Fix |
| --- | --- | --- |
| Vehicle keeps speeding up after the key is released | Acceleration is only ever added to, never cleared | `this.acceleration.mult(0)` at the end of `update()` |
| Vehicle gets stuck at the right edge | Two separate `if`s in `checkEdges()`: wrapping to 0 triggers the `<= 0` check and wraps right back | Use `else if` |
| Input feels one frame late | Position updated before velocity | Velocity first, then position |
| Speed grows without limit | No cap | `this.velocity.limit(topSpeed)` |

**Takeaway:** when acceleration is set from input or a rule each frame, **recompute or clear it every frame**. (Chapter 2 formalizes this: forces accumulate into acceleration, then acceleration is cleared.)

---

## 11. Static vs. Nonstatic Methods

**Problem:** with plain numbers, `let z = x + y` leaves `x` and `y` unchanged. With vectors, this **does not** behave that way:

```javascript
let w = v.add(u);   // WRONG
```

Two reasons:

1. `add()` **doesn't return** a new vector.
2. `add()` **changes the vector it is called on** (`v` is modified).

**Fix:** use the **static** version, called on the **class name**:

```javascript
let w = p5.Vector.add(v, u);   // new vector, v and u untouched
```

```javascript
static add(v1, v2) {
  let v3 = createVector(v1.x + v2.x, v1.y + v2.y);
  return v3;
}
```

|  | Nonstatic | Static |
| --- | --- | --- |
| Called on | An instance: `v.add(u)` | The class: `p5.Vector.add(v, u)` |
| Changes original? | **Yes** | **No** |
| Returns | Nothing | A **new** vector |

- Static versions exist for `add()`, `sub()`, `mult()`, `div()`. Also `p5.Vector.random2D()` is static (belongs to the class, not an instance).
- Static methods are rarely needed in your own classes, but pre-written classes like `p5.Vector` use them.

> **Exercise 1.7:** v = (1, 5); u = v x 2; w = v - u; divide w by 3.
>
> ```javascript
> let v = createVector(1, 5);
> let u = p5.Vector.mult(v, 2);
> let w = p5.Vector.sub(v, u);
> w.div(3);
> ```

---

## 12. Algorithm 3: Accelerate Toward the Mouse

**Whenever you compute a vector from a rule, you need two things: direction and magnitude.**

**Steps:**

1. Calculate a vector pointing from the object to the target (mouse).
2. **Normalize** it (length 1).
3. **Scale** it to an appropriate value.
4. Assign it to `acceleration`.

```javascript
update() {
  let mouse = createVector(mouseX, mouseY);
  let dir = p5.Vector.sub(mouse, this.position);  // static: want a NEW vector
  dir.normalize();
  dir.mult(0.2);
  this.acceleration = dir;

  this.velocity.add(this.acceleration);
  this.velocity.limit(this.topSpeed);
  this.position.add(this.velocity);
}
```

- Direction = **target minus position**: dx = mouseX - x, dy = mouseY - y.
- Without normalizing, the magnitude equals the **distance** to the mouse, so the object would jump there instantly.
- Shortcut: `dir.setMag(0.2)`.
- **Why it never stops:** the mover only knows the destination's position and accelerates at a fixed rate. It overshoots, turns around, overshoots again. *Arriving* (slowing on approach) comes in a later chapter.

> **Exercise 1.8:** make the acceleration magnitude **variable**, stronger when closer *or* when farther. Real gravity is inversely proportional to distance (closer = stronger). Details in Chapter 2.

---

## 13. The Ecosystem Project

Use vectors to develop and refine the motion of your creatures. **Direct motion solely by manipulating the acceleration vector.**

- How could acceleration emulate a **nervous fly's buzzing**, a **bunny's hops**, or a **snake's slither**?
- What role does acceleration play in nature? (A bird taking off, a fish suddenly changing direction.)
- How much of a creature's **personality** comes from behavior alone? What does visual design add or take away?

---

## 14. Quick Reference

### Vector operations

| Operation | Component rule | Code |
| --- | --- | --- |
| Add | (a.x + b.x, a.y + b.y) | `a.add(b)` / `p5.Vector.add(a, b)` |
| Subtract | (a.x - b.x, a.y - b.y) | `a.sub(b)` / `p5.Vector.sub(a, b)` |
| Multiply by scalar | (a.x x n, a.y x n) | `a.mult(n)` |
| Divide by scalar | (a.x / n, a.y / n) | `a.div(n)` |
| Magnitude | sqrt(x² + y²) | `a.mag()` |
| Normalize | divide by magnitude | `a.normalize()` |
| Set length | normalize, then multiply | `a.setMag(n)` |
| Cap length | if mag > max, set to max | `a.limit(max)` |

### Concepts

| Concept | One-line takeaway |
| --- | --- |
| Vector | Magnitude + direction. Stores x and y (and z) under one name |
| Scalar | A single number, e.g. `3` or `0.5` |
| Position / velocity / acceleration | Position changes by velocity, velocity changes by acceleration |
| Unit vector | Length 1. Pure direction |
| Normalize then scale | The standard way to build a vector of a chosen length |
| Static method | Called on the class, returns a new vector, leaves inputs alone |
| Nonstatic method | Called on an instance, **modifies** that instance |

### Motion pattern (use this every time)

```javascript
update() {
  // 1. compute acceleration (constant, random, toward target, from input...)
  this.velocity.add(this.acceleration);
  this.velocity.limit(this.topSpeed);
  this.position.add(this.velocity);
}
```

### Rules of thumb

- **Acceleration values should be tiny** (around 0.01) because they accumulate every frame.
- **Use `createVector()` inside `setup()`**, never at the top level.
- **Need a new vector? Use the static method.** Modifying in place? Use the instance method.
- **Target - current** gives the direction vector toward a target.
- **Guard against zero magnitude** before dividing (`normalize()` does this for you).
- **Use `else if`** in edge checks so one case can't trigger the other.
- **Acceleration means any change in velocity**, not just speeding up.

### Exercise checklist

- [ ] 1.1: convert a Chapter 0 walker to vectors
- [ ] 1.2: convert your own x/y sketch to vectors
- [ ] 1.3: 3D bouncing sphere in a box
- [ ] 1.4: write `limit()`
- [ ] 1.5: vehicle with UP/DOWN arrow acceleration and braking
- [ ] 1.6: Perlin-noise acceleration
- [ ] 1.7: static vs nonstatic pseudocode translation
- [ ] 1.8: variable-magnitude acceleration toward the mouse

---

## 15. Summary and Key Takeaways

**The big picture:** a vector bundles magnitude and direction (stored as x and y) under one name, and `p5.Vector` gives you the math methods to work with it. Motion is then a chain of vectors: **acceleration changes velocity, velocity changes position**. To make something move the way you want, design the rule for acceleration and let that trickle down.

### The most important ideas

1. **A vector is a difference between two points** (or a path from the origin). It has magnitude and direction, and in code it is just two numbers (three in 3D).
2. **Vectors organize code.** They replace pairs of variables like `x`/`y` and `xspeed`/`yspeed` and give you reusable math: `add()`, `sub()`, `mult()`, `div()`, `mag()`, `normalize()`, `limit()`, `setMag()`.
3. **Add and subtract component by component.** Subtraction gives a vector from one point to another, so **target minus current** is the direction toward a target.
4. **Multiply and divide by scalars to scale.** Direction stays the same, only length changes.
5. **Normalize, then scale.** A unit vector (length 1) is pure direction. `normalize()` followed by `mult(n)`, or `setMag(n)`, gives a vector of exactly the length you want.
6. **Motion 101:** `velocity.add(acceleration)`, then `position.add(velocity)`, then draw. Order matters.
7. **Acceleration is any change in velocity** (speeding up, slowing down, or turning). It is the tool for steering objects, and its values should be small because they accumulate every frame.
8. **Put the logic in a class.** A `Mover` holds its own `position`, `velocity`, and `acceleration` vectors and exposes `update()`, `show()`, and `checkEdges()`.
9. **Static vs. nonstatic matters.** `v.add(u)` modifies `v` and returns nothing. `p5.Vector.add(v, u)` returns a new vector and leaves both inputs alone. Use the static version whenever you need a fresh vector.
10. **Three acceleration algorithms:** constant, random (`random2D()` scaled by a value), and toward a target (`sub`, `normalize`, `mult`).

### Common mistakes to avoid

- Writing `position = position + velocity` (JavaScript `+` doesn't work on vector objects).
- Calling `createVector()` outside `setup()` / `draw()`.
- Passing a vector to `circle()` instead of `position.x, position.y`.
- Using `let w = v.add(u)` and expecting a new vector.
- Forgetting to clear or recompute acceleration every frame, so it keeps piling up.
- Two separate `if`s in `checkEdges()` that undo each other (use `else if`).
- Normalizing a zero-length vector (guard against dividing by zero).

### One-minute recap

> Vectors store magnitude and direction. Add, subtract, and scale them with `p5.Vector` methods. Normalize to get pure direction, then scale to any length. Give every moving object a position, velocity, and acceleration, and each frame compute acceleration, add it to velocity (with a limit), and add velocity to position. Use static methods when you need a new vector and nonstatic ones when you're modifying in place.

### Looking ahead

**Chapter 2 (Forces):** acceleration will come from forces like gravity, wind, and friction, applied to objects with mass, and `p5.Vector` will do much of the heavy lifting.

