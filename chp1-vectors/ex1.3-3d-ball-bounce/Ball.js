class Ball {
  constructor(width, height, boxSize) {
    this.boxSize = boxSize;
    this.position = createVector(0, 0, 0);
    this.velocity = createVector(2, 3, 4);
    this.radius = 10;
  }
  update() {
    this.position.add(this.velocity);
  }

  checkEdges() {
    if (
      this.position.x > this.boxSize / 2 - this.radius ||
      this.position.x < -this.boxSize / 2 + this.radius
    ) {
      this.velocity.x *= -1;
    }
    if (
      this.position.y > this.boxSize / 2 - this.radius ||
      this.position.y < -this.boxSize / 2 + this.radius
    ) {
      this.velocity.y *= -1;
    }
    if (
      this.position.z > this.boxSize / 2 - this.radius ||
      this.position.z < -this.boxSize / 2 + this.radius
    ) {
      this.velocity.z *= -1;
    }
  }

  show() {
    push();
    translate(this.position.x, this.position.y, this.position.z);
    sphere(this.radius);
    pop();
  }
}
