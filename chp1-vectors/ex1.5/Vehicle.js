class Vehicle {
  constructor() {
    this.position = createVector(width / 2, height / 2);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
  }
  checkEdges() {
    if (this.position.x > width) {
      this.position.x = 0;
    }
    if (this.position.x < 0) {
      this.position.x = width;
    }
  }
  update() {
    this.position.add(this.velocity);
    this.velocity.add(this.acceleration);
    this.velocity.limit(10);
    if (this.velocity.x < 0) {
      this.velocity.x = 0;
    }
  }
  keyIsPressed() {
    this.acceleration.x = 0.0;
    if (keyIsDown(UP_ARROW)) {
      this.acceleration.x += 0.1;
    }
    if (keyIsDown(DOWN_ARROW)) {
      this.acceleration.x -= 0.5;
    }
  }
  show() {
    circle(this.position.x, this.position.y, 10);
  }
}
