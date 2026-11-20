# The Nature of Code: Chapter 0, Randomness (Notes)

**Goal of the chapter:** a refresher on computational thinking and the foundational tools for simulations: random numbers, random distributions, and noise. It is the "zeroth element" of the book, a gateway to what follows. Chapter 1 introduces vectors as the building block of motion.

---

## Table of Contents

1. [Random Walks](#1-random-walks)
2. [The Walker Class (OOP review)](#2-the-walker-class-oop-review)
3. [Uniform Distribution and Pseudorandomness](#3-uniform-distribution-and-pseudorandomness)
4. [Probability and Nonuniform Distributions](#4-probability-and-nonuniform-distributions)
5. [Normal (Gaussian) Distribution](#5-normal-gaussian-distribution)
6. [Custom Distributions (Accept-Reject)](#6-custom-distributions-accept-reject)
7. [Perlin Noise](#7-perlin-noise)
8. [Two-Dimensional Noise](#8-two-dimensional-noise)
9. [Exercise 0.10: Noise Landscape (worked notes)](#9-exercise-010-noise-landscape)
10. [The Ecosystem Project](#10-the-ecosystem-project)
11. [Quick Reference](#11-quick-reference)

---

## 1. Random Walks

**Definition:** a path defined as a series of random steps.

**1D version (balance beam):** flip a coin every step. Heads, step forward. Tails, step backward.

**2D version:** flip the coin twice per step to get four outcomes.

| Flip 1 | Flip 2 | Result        |
| ------ | ------ | ------------- |
| Heads  | Heads  | Step forward  |
| Heads  | Tails  | Step right    |
| Tails  | Heads  | Step left     |
| Tails  | Tails  | Step backward |

**Real-world uses:** movement of molecules in a gas, animal foraging, a gambler's day at the casino.

**Why start with the random walk (three reasons):**

1. It reviews **object-oriented programming (OOP)**. The walker is a template for things that move on a canvas.
2. It introduces the two questions the book asks over and over:
   - _"How do you define the rules that govern the behavior of your objects?"_
   - _"How do you implement these rules in code?"_
3. It demonstrates the basics of randomness, probability, and Perlin noise needed later.

---

## 2. The Walker Class (OOP review)

### Key vocabulary

- **Object:** an entity with both **data** (properties) and **functionality** (methods).
- **Class:** the template for objects. _Class = cookie cutter, objects = cookies._
- **Constructor:** `constructor()` initializes an object, like `setup()` does for a sketch.
- **Method:** a function defined inside a class. A good clue is that the `function` keyword does not appear inside a class.
- **`this`:** attaches properties to the object itself. Never forget `this.` when referencing an object's own properties.
- **`new`:** creates an instance, e.g. `walker = new Walker();`

### The class

```javascript
class Walker {
  constructor() {
    this.x = width / 2; // start at canvas center
    this.y = height / 2;
  }

  show() {
    stroke(0);
    point(this.x, this.y);
  }

  step() {
    let choice = floor(random(4)); // 0, 1, 2, or 3
    if (choice === 0) this.x++;
    else if (choice === 1) this.x--;
    else if (choice === 2) this.y++;
    else this.y--;
  }
}
```

### Using it in the sketch

```javascript
let walker;

function setup() {
  createCanvas(640, 240);
  walker = new Walker();
  background(255); // drawn ONCE so the trail stays visible
}

function draw() {
  walker.step();
  walker.show();
}
```

### Key details

- `random(4)` returns a float from 0 (inclusive) to 4 (**exclusive**). It can never be exactly 4.
- `floor()` removes the decimals, giving the integers 0, 1, 2, 3.
- **Trail effect:** `background()` in `setup()` rather than `draw()` means nothing clears the canvas, so the path stays.

### Coding conventions the author uses

- **`let` vs `const`:** the usual practice is `const` by default and `let` when reassigning. The book uses `let` everywhere, following p5.js examples, to avoid distracting beginners.
- **`===` (strict equality):** compares value **and** type. `3 === '3'` is `false`, while `3 == '3'` is `true` because of type coercion. Prefer `===` and `!==`.

### Variations on step rules

| Variation                          | Code idea                                  | Result                            |
| ---------------------------------- | ------------------------------------------ | --------------------------------- |
| 4 directions                       | `floor(random(4))`                         | Up, down, left, right             |
| 8 neighbors + stay put (9 options) | `floor(random(3)) - 1` for each of x and y | Steps of -1, 0, or 1 on each axis |
| Continuous steps                   | `random(-1, 1)` for each of x and y        | Any float step from -1 to 1       |

**Common feature:** every direction has an equal probability (1 in 4, or 1 in 9 ≈ 11.1%).

> **Exercise 0.1:** create a walker with a greater tendency to move down and to the right.

---

## 3. Uniform Distribution and Pseudorandomness

- `random()` produces a **uniform distribution**: every value in the range is equally likely.
- **Testing it (Example 0.2):** keep an array of counters, pick a random index each frame, increment that counter, and graph the bars.
  - With a small sample, bars differ in height by chance.
  - Over time, with a good generator, the bars even out.

### Pseudorandom numbers

- `random()` is **pseudorandom**: the result of a mathematical function that _simulates_ randomness.
- Over a very long period the pattern repeats, but the period is so long that it is "random enough" for this book.
- Historical note: in 1947 the RAND Corporation published _A Million Random Digits with 100,000 Normal Deviates_, a table generated by simulating a roulette wheel. Printed tables ended once computers could generate numbers faster than a book could be read.

---

## 4. Probability and Nonuniform Distributions

**Why not always uniform?** Uniform randomness is often not the thoughtful choice for organic, natural-looking simulations. Sometimes you "put your thumb on the scales."

**Motivating example:** Chapter 9 (genetic algorithms) needs **selection**, where fitter members should be more likely to reproduce (_"probability of the fittest"_).

### Probability basics

- **Outcome:** one possible result of a random process.
- **Event:** the specific outcome (or combination of outcomes) being considered.
- **Single-event probability** (when all outcomes are equally likely):

  `P(event) = matching outcomes / total outcomes`

| Example          | Calculation       |
| ---------------- | ----------------- |
| Coin lands heads | 1/2 = 50%         |
| Draw an ace      | 4/52 ≈ 0.077 ≈ 8% |
| Draw a diamond   | 13/52 = 25%       |

- **Sequential events:** multiply the individual probabilities.
  - Three heads in a row: (1/2)³ = 1/8 = 12.5%. In 500 trials of three flips, expect about 63 occurrences.

> **Exercise 0.2:** probability of drawing two aces in a row
>
> - With reshuffling: 4/52 × 4/52 ≈ 0.0059, or 0.6%
> - Without reshuffling: 4/52 × 3/51 ≈ 0.0045, or 0.4%

### Technique 1: array of repeated values

```javascript
let stuff = [1, 1, 2, 3, 3];
let value = random(stuff); // picks a random element
```

- 1: 40%, 2: 20%, 3: 40%.

### Technique 2: compare a random float to a threshold

```javascript
let probability = 0.1;
let r = random(1);
if (r < probability) print("Sing!"); // 10% of the time
```

### Technique 3: multiple weighted outcomes (cascading ranges)

| Range of `random(1)` | Outcome | Probability |
| -------------------- | ------- | ----------- |
| 0.0 to 0.6           | Sing    | 60%         |
| 0.6 to 0.7           | Dance   | 10%         |
| 0.7 to 1.0           | Sleep   | 30%         |

```javascript
let num = random(1);
if (num < 0.6) print("Sing!");
else if (num < 0.7) print("Dance!");
else print("Sleep!");
```

### Biased walker (Example 0.3)

Probabilities: right 40%, left 20%, down 20%, up 20%.

```javascript
let r = random(1);
if (r < 0.4)
  this.x++; // 40% right
else if (r < 0.6) this.x--;
else if (r < 0.8) this.y++;
else this.y--;
```

**Another use:** trigger sporadic events. A 1% chance per frame of spawning a walker is equivalent on average to one every 100 frames, but feels more dynamic.

> **Exercise 0.3:** a walker with a 50% chance of moving toward the mouse (`mouseX`, `mouseY`).

---

## 5. Normal (Gaussian) Distribution

**Idea:** values cluster around a **mean**, with outliers becoming progressively rarer. It is the "bell curve."

**Motivating example:** the heights of a population of monkeys (or people). Most are near average, and very short or tall ones are rare. `random(200, 300)` would be wrong because it is uniform.

### Terms

- **Mean (μ, mu):** the average, the center of the curve.
- **Standard deviation (σ, sigma):** how spread out values are.
  - Low σ: values pile up tightly around the mean.
  - High σ: values spread further.

### The 68-95-99.7 rule

| Within         | Share of values |
| -------------- | --------------- |
| 1σ of the mean | 68%             |
| 2σ             | 95%             |
| 3σ             | 99.7%           |

_Example:_ mean 250, σ = 5. 68% fall between 245 and 255. Only 0.3% are below 235 or above 265.

### Computing mean and standard deviation (steps)

1. **Mean** = sum of values / count.
2. For each value, take the **difference** from the mean.
3. **Square** each difference (squared deviation).
4. **Average** the squared deviations (the variance).
5. Take the **square root** of the variance, which is σ.

_Test-score example:_ scores 85, 82, 88, 86, 85, 93, 98, 40, 73, 83. Mean = 81.3, variance ≈ 228.21, σ ≈ 15.13.

### In p5.js

```javascript
let num = randomGaussian(); // mean 0, std dev 1 (standard normal)
let x = randomGaussian(320, 60); // mean 320, std dev 60
```

**Under the hood:** `randomGaussian(mean, sd)` is the same as:

```javascript
let x = 60 * randomGaussian() + 320; // multiply by σ, add μ
```

**Example 0.4:** draw semi-transparent circles at `randomGaussian(320, 60)` x-positions with `fill(0, 10)`. Overlap makes the darkest spot sit at the center, where values cluster.

> **Exercise 0.4:** paint splatter using Gaussian positions (and Gaussian colors), with a slider for σ.
> **Exercise 0.5:** a **Gaussian random walk**, where the _step size_ is normally distributed.

---

## 6. Custom Distributions (Accept-Reject)

### Motivation: Lévy flight

- Random walkers **oversample** (revisit the same positions). That is inefficient when foraging.
- Fix: occasionally take a **very large step**. This is a **Lévy flight**: the longer the step, the less likely it is.

**Simple (fixed) version:**

```javascript
let r = random(1);
if (r < 0.01) {
  // 1% chance of a big step
  xstep = random(-100, 100);
  ystep = random(-100, 100);
} else {
  xstep = random(-1, 1);
  ystep = random(-1, 1);
}
```

_Limitation:_ only two options (99% small, 1% large).

### The general idea

Make a rule like "the higher a number, the more likely it is picked," which is the graph `y = x` where y is the probability that x is picked. Any curve you can write as a formula can define a distribution.

### Accept-reject algorithm (a Monte Carlo method)

Use a **qualifying random value** to decide whether to keep the first random number.

1. Pick a random number `r1`.
2. Compute a qualifying probability `p` for it (here `p = r1`).
3. Pick another random number `r2`.
4. If `r2 < p`, **accept** `r1`.
5. Otherwise **reject** and start over.

```javascript
function acceptreject() {
  while (true) {
    let r1 = random(1);
    let probability = r1;
    let r2 = random(1);
    if (r2 < probability) return r1;
  }
}
```

- `r1 = 0.1` qualifies 10% of the time. `r1 = 0.83` qualifies 83% of the time.
- **Drawback:** inefficient, because many samples may be thrown away, especially when qualifying probabilities are low. Chapter 9 uses a better approach.
- Named after the Monte Carlo Casino.

> **Exercise 0.6:** use a custom distribution (e.g., probability = value², a quadratic) to vary the walker's step size. The default step code is a _uniform_ range, `random(-step, step)`, so change that. Chapter 1 shows a more efficient way with vectors.

---

## 7. Perlin Noise

### Why noise?

- Pure randomness has no relationship between successive values. It looks jagged.
- **Perlin noise** produces a naturally ordered sequence where each value is **close to the one before it**, giving smooth transitions and an organic look. It suits clouds, landscapes, and marble-like textures.
- **Figure 0.4:** smooth curve (noise) vs. jagged (random).

### History

- Invented by **Ken Perlin** in 1983 while working on _Tron_. It won him an Academy Award for technical achievement.
- Designed for **procedural textures** (generated algorithmically, not hand-designed).
- Other noise flavors: value noise, Worley noise, simplex noise (Perlin, 2001), OpenSimplex.
- **p5.js's `noise()` is not an exact Perlin implementation.** It belongs to the value noise category, adapted for performance from Processing.

### 1D noise

- `noise(t)` takes a "moment in time" and returns a value from **0 to 1** (a fixed range, unlike `random(min, max)`).
- **Mistake:** `noise(0, width)` does **not** mean "range from 0 to width." Those are _input coordinates_, not a range.
- Use the **same** `t` and you get the **same** value (noise is **deterministic**).
- Increment `t` to move through the noise:

```javascript
let t = 0;
function draw() {
  let n = noise(t);
  print(n);
  t += 0.01; // small steps = smooth; large steps = more random (Figure 0.5)
}
```

### Mapping ranges with `map()`

`map(value, currentMin, currentMax, newMin, newMax)`

```javascript
let n = noise(t);
let x = map(n, 0, 1, 0, width);
ellipse(x, 180, 16, 16);
t += 0.01;
```

### Perlin noise walker (Example 0.6)

```javascript
class Walker {
  constructor() {
    this.tx = 0;
    this.ty = 10000; // different part of the noise space
  }
  step() {
    this.x = map(noise(this.tx), 0, 1, 0, width);
    this.y = map(noise(this.ty), 0, 1, 0, height);
    this.tx += 0.01;
    this.ty += 0.01;
  }
}
```

**Why `tx = 0` and `ty = 10000`?** Noise is deterministic. If both used the same offset, x and y would always be equal and the walker would move only along a diagonal. Different starting points sample different parts of the noise space so x and y act independently.

**Space vs. time:** "time" is just a metaphor. It is really a position along a line in noise space, which is why you often see `xoff` instead of `t`.

> **Exercise 0.7:** map `noise()` to the walker's **step size** rather than its position.

---

## 8. Two-Dimensional Noise

- **1D:** each value has two neighbors (before and after).
- **2D:** values fill a grid. Each value is similar to **all** its neighbors (above, below, left, right, diagonals). Visualized as brightness, it looks like **clouds** (Figure 0.9). With color tweaks it becomes marble, wood, and other textures.

### Pixels in p5.js

Pixels are stored in a flat array, **4 slots per pixel** (R, G, B, A): `index = (x + y * width) * 4`.

### Random version (for contrast)

```javascript
loadPixels();
for (let x = 0; x < width; x++) {
  for (let y = 0; y < height; y++) {
    let index = (x + y * width) * 4;
    let bright = random(255);
    pixels[index] = bright;
    pixels[index + 1] = bright;
    pixels[index + 2] = bright;
    pixels[index + 3] = 255;
  }
}
updatePixels();
```

### Noise version

- `noise(x, y)` with step 1 per pixel is **too large a jump** and looks random.
- Use **separate offset variables**, stepping by **0.01**:

```javascript
let xoff = 0.0;
for (let x = 0; x < width; x++) {
  let yoff = 0.0; // reset for every column
  for (let y = 0; y < height; y++) {
    let bright = map(noise(xoff, yoff), 0, 1, 0, 255);
    let index = (x + y * width) * 4;
    pixels[index] = pixels[index + 1] = pixels[index + 2] = bright;
    pixels[index + 3] = 255;
    yoff += 0.01;
  }
  xoff += 0.01;
}
```

**Key point:** `x`, `y` are _pixel positions_. `xoff`, `yoff` are _positions in noise space_. Keep them separate.

### `noiseDetail()`

Noise is computed over several **octaves**. `noiseDetail()` changes the number of octaves and their relative importance, which changes the quality of the result.

### 1D vs. 2D noise: the confusing part

| Case             | Noise used                                                         | Why                                                          |
| ---------------- | ------------------------------------------------------------------ | ------------------------------------------------------------ |
| Walker's x and y | **Two separate 1D** noise values (`tx`, `ty` from different spots) | Two _independent_ values that happen to move an object in 2D |
| Pixel brightness | **One 2D** noise value (`xoff`, `yoff` both start at 0)            | One value at a point in a 2D space                           |

> **Exercise 0.8:** play with color, `noiseDetail()`, and increment rates.
> **Exercise 0.9:** add a third argument to `noise()` that increments each `draw()` to animate 2D noise.
> **Exercise 0.10:** use noise values as the elevations of a landscape (see next section).

### Noise is just values

Perlin noise values are not inherently tied to pixels or color. Anything with a variable can be controlled by noise: wind strength, branch angles in a fractal tree, flow-field direction and speed (Figure 0.10).

**Caution:** don't overuse noise. "How should it move? Noise! What color? Noise!" is a trap. The goal is a growing toolbox of rule-building options.

---

## 9. Exercise 0.10: Noise Landscape

_Notes from working through the exercise._

### Core idea

Make a **grid of heights** from 3D noise, draw it as a mesh in `WEBGL`, tilt it, and animate by moving through the third noise dimension.

### Why a 2D array?

- Only the **height** is new information per point. x and y are implied by the array indexes (like cell addresses in a spreadsheet).
- Drawing needs neighbors, and with `heights[x][y]` the neighbors are just `x + 1` or `y + 1`.

### Pieces

| Piece                         | Purpose                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------- |
| `cols`, `rows`                | `floor(size / cellSize)` for each dimension                                     |
| `heights[x][y]`               | The elevation grid                                                              |
| `zoff`                        | Third noise argument. Incrementing it animates the terrain                      |
| Noise step ~0.1               | Larger than the 0.01 used for pixels, because you sample only ~25 points across |
| Height range e.g. -100 to 100 | Centered on zero so there are hills **and** valleys                             |

### Rendering

- `createCanvas(w, h, WEBGL)` switches to 3D. The origin moves to the **canvas center**, and there is a z-axis.
- Positions: `x * cellSize - totalWidth / 2` (and the same for y) to center the grid.
- **`beginShape(QUAD_STRIP)`:** vertices go in pairs. Each new pair joins the previous pair to make a quad.
  - Per row, add the left vertex at column `x` and the right vertex at column `x + 1` (**using column `x + 1`'s height**). This makes a continuous surface. Reusing column `x`'s height gives a stair-step look.
  - The outer loop stops at `cols - 1` because column `x + 1` must exist.
- `fill(map(height, -100, 100, 0, 255))` shades by elevation. The map ranges must match the height range.
- `rotateX(PI / 3)` tilts the view so the heights are visible.
- `push()` / `pop()` isolate the rotations so they don't accumulate.
- `background()` at the start of `draw()` is essential. Without it, old frames pile up as black clutter.

### Frame order

1. `background()`
2. `rotateX` / `rotateZ` (inside `push()` / `pop()`)
3. Advance `zoff`
4. Recompute heights
5. Render

### Common bugs encountered

| Symptom                           | Cause                                                                    |
| --------------------------------- | ------------------------------------------------------------------------ |
| Only a dot or a thin line of dots | y-position was the raw index (`y`) instead of `y * cellSize - h / 2`     |
| `heights[x + 1] is undefined`     | Outer loop reaches the last column and reads `x + 1`. Stop at `cols - 1` |
| Blocky stair-steps                | Right vertex used height from column `x` instead of `x + 1`              |
| Dense black clutter               | Missing `background()` in `draw()`                                       |
| `NaN` / odd shapes                | Heights left as empty arrays `[]` instead of numbers                     |

---

## 10. The Ecosystem Project

An optional running project across the book: a simulated ecosystem of computational creatures living in and around a digital pond.

**First step (this chapter):** define rules for a creature's real-world behavior based on random-walk or noise-driven motion.

- Ideas: a **jittery bug** that flies unpredictably, or a **floating leaf** carried by an inconsistent breeze.
- Express **personality through behavior first**, and visual design second.
- The book's examples use simple primitives, but you are encouraged to design richly. The appendix has an illustrator's guide to drawing for code.

---

## 11. Quick Reference

### p5.js functions

| Function                                    | What it does                                      |
| ------------------------------------------- | ------------------------------------------------- |
| `random()`                                  | Float 0 to 1                                      |
| `random(max)`                               | Float from 0 up to (not including) max            |
| `random(min, max)`                          | Float in range                                    |
| `random(array)`                             | Random element of an array                        |
| `floor(x)`                                  | Round down to an integer                          |
| `randomGaussian(mean, sd)`                  | Normally distributed value (default mean 0, sd 1) |
| `noise(x)`, `noise(x, y)`, `noise(x, y, z)` | Smooth value 0 to 1 in 1D / 2D / 3D               |
| `noiseDetail(octaves, falloff)`             | Adjust noise character                            |
| `map(v, a, b, c, d)`                        | Re-map `v` from range [a, b] to [c, d]            |
| `loadPixels()` / `updatePixels()`           | Access the `pixels[]` array                       |
| `mouseX`, `mouseY`                          | Current mouse position                            |

### Concepts

| Concept                 | One-line takeaway                                                       |
| ----------------------- | ----------------------------------------------------------------------- |
| Random walk             | A path of random steps. A template for OOP and randomness               |
| Uniform distribution    | Every outcome equally likely (`random()`)                               |
| Pseudorandom            | Simulated randomness from a deterministic function                      |
| Nonuniform distribution | Some outcomes more likely, built by arrays, thresholds, or custom rules |
| Normal distribution     | Values cluster around a mean, with spread set by σ                      |
| 68-95-99.7 rule         | Share of values within 1σ, 2σ, 3σ of the mean                           |
| Lévy flight             | A walk with occasional big jumps to reduce oversampling                 |
| Accept-reject           | Pick a value, accept it with a probability. A Monte Carlo method        |
| Perlin noise            | Smooth, naturally ordered pseudorandom values                           |
| Deterministic           | Same input always gives the same output                                 |
| Octaves                 | Layers of noise combined. Adjusted with `noiseDetail()`                 |

### Rules of thumb

- **Noise step size:** ~0.01 for smooth changes. Larger steps look more random.
- **Separate offsets:** use different noise offsets for independent values (e.g., `tx = 0`, `ty = 10000`).
- **`noise()` always returns 0 to 1.** Use `map()` to get the range you need.
- **Noise inputs are coordinates, not a range.**
- **Use independent variables** for noise offsets and pixel/grid indexes.

### Exercise checklist

- [ ] 0.1: walker biased down and right
- [ ] 0.2: probability of two aces (with and without reshuffle)
- [ ] 0.3: walker that moves toward the mouse 50% of the time
- [ ] 0.4: Gaussian paint splatter with a σ slider
- [ ] 0.5: Gaussian random walk (step size)
- [ ] 0.6: custom distribution for step size (quadratic)
- [ ] 0.7: noise-controlled step size
- [ ] 0.8: color, `noiseDetail()`, and increments in 2D noise
- [ ] 0.9: animate 2D noise with a third argument
- [ ] 0.10: noise landscape

---

## 12. Summary and Key Takeaways

**The big picture:** randomness in simulation is a design choice, not a single tool. Choose the *kind* of randomness (uniform, weighted, normal, custom, or smooth noise) that matches the behavior you want, and map the result onto whatever property you're controlling.

### The most important ideas

1. **A random walk is a path of random steps.** It is the template for OOP (the `Walker` class) and for the book's two recurring questions: what are the rules, and how do you code them?
2. **`random()` is uniform and pseudorandom.** Every value is equally likely, and it is a deterministic function that simulates randomness well enough for our purposes.
3. **Probability can be programmed.** Use an array of repeated values, compare `random(1)` to a threshold, or cascade ranges for multiple weighted outcomes. Sequential events multiply.
4. **Normal distributions cluster around a mean.** `randomGaussian(mean, sd)` gives bell-curve values, and the 68-95-99.7 rule describes the spread.
5. **Custom distributions use accept-reject.** Pick a value, then accept it with a probability tied to that value. It is flexible but inefficient. Lévy flights (rare big steps) are the motivating example.
6. **Perlin noise is smooth.** Successive values are close to each other, so motion looks organic. `noise()` always returns 0 to 1, so use `map()` to reach the range you need.
7. **Noise is deterministic.** The same input gives the same output, so use different offsets (e.g. `tx = 0`, `ty = 10000`) for independent values.
8. **Noise inputs are coordinates, not a range.** Step by about 0.01 for smooth results. Larger steps look more random.
9. **2D noise fills a grid** where each value resembles all its neighbors. Keep pixel positions (`x`, `y`) separate from noise offsets (`xoff`, `yoff`).
10. **Noise is just values.** It can drive position, step size, color, wind, angles, or terrain height. Don't overuse it.

### Common mistakes to avoid

- Using `random(200, 300)` when the data should cluster (a normal distribution fits better).
- Reading `noise(0, width)` as a range (it is a coordinate).
- Using the same noise offset for x and y, which makes the walker move only along a diagonal.
- Stepping through noise by 1 per pixel, which looks random.
- Forgetting `background()` in `draw()` (clutter) or putting it there when you want a trail.
- Forgetting `this.` when referencing an object's own properties.

### One-minute recap

> Uniform randomness treats every outcome equally. Weighted, Gaussian, and custom distributions bias outcomes to match natural behavior. Perlin noise trades pure randomness for smooth continuity, and `map()` fits its 0-to-1 output to any range. Choose the distribution that fits the behavior you're modeling.

### Looking ahead

**Chapter 1 (Vectors):** the walker's x and y become `p5.Vector`s, and motion becomes position, velocity, and acceleration.
