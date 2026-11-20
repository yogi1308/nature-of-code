class Balloon {
  constructor() {
    this.position = createVector(width / 2, height);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.helium = createVector(0, -0.01);
    this.diameter = 25;
  }
  checkEdges() {
    if (this.position.y - this.diameter / 2 - 5 < 0) {
      this.velocity.y *= -0.75;
    }
    if (this.position.x - this.diameter / 2 - 5 < 0) {
      this.velocity.x *= -0.75;
    }
    if (this.position.x + this.diameter / 2 + 5 > width) {
      this.velocity.x *= -0.75;
    }
  }
  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
  }
  applyForce(f) {
    this.acceleration.add(f);
  }
  show() {
    circle(this.position.x, this.position.y, this.diameter);
    const balloonBottom = this.position.y + this.diameter / 2;
    triangle(
      this.position.x,
      balloonBottom,
      this.position.x + 5,
      balloonBottom + 5,
      this.position.x - 5,
      balloonBottom + 5,
    );

    line(
      this.position.x,
      balloonBottom + 5,
      this.position.x,
      balloonBottom + 5 * 10,
    );
  }
}
