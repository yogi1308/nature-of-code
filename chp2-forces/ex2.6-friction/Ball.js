class Ball {
  constructor(x, y, diameter, frictionCoefficient) {
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = diameter;
    this.diameter = diameter;
    this.strokeWidth = 1;
    this.frictionCoefficient = frictionCoefficient;
  }
  checkEdges() {
    if (this.position.y + this.diameter / 2 + this.strokeWidth > height) {
      this.position.y = height - this.diameter / 2;
      this.velocity.y *= -0.75;
    }
    if (this.position.x + this.diameter / 2 + this.strokeWidth > width) {
      this.position.x = width - this.diameter / 2;
      this.velocity.x *= -1;
    }
    if (this.position.y - this.diameter / 2 - this.strokeWidth < 0) {
      this.position.y = this.diameter / 2;
      this.velocity.y *= -0.75;
    }
    if (this.position.x - this.diameter / 2 - this.strokeWidth < 0) {
      this.position.x = this.diameter / 2;
      this.velocity.x *= -1;
    }
  }
  checkBottomEdgeContact() {
    return this.position.y + this.diameter / 2 + this.strokeWidth + 1 >= height;
  }
  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
  }
  applyForce(f) {
    let force = p5.Vector.div(f, this.mass);
    this.acceleration.add(force);
  }
  applyFriction() {
    if (this.checkBottomEdgeContact()) {
      let frictionCoefficient = this.frictionCoefficient;
      let normal = this.mass * 0.1;
      let frictionMag = frictionCoefficient * normal;
      let friction = createVector(this.velocity.x, 0);
      friction.setMag(-1 * frictionMag);
      this.applyForce(friction);
    }
  }
  show() {
    circle(this.position.x, this.position.y, this.diameter);
    text(this.frictionCoefficient, this.position.x - 10, this.position.y - 10);
    text(this.mass, this.position.x - 10, this.position.y + 10);
    strokeWeight(this.strokeWidth);
  }
}
