class Rectangle {
  constructor(x, y, base, h) {
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.base = base;
    this.height = h;
    this.mass = base * h;
  }
  applyForce(f) {
    let force = p5.Vector.div(f, this.mass);
    this.acceleration.add(force);
  }
  checkEdges() {
    if (this.position.y + this.height > height) {
      this.position.y = height - this.height;
      this.velocity.y *= -0.75;
    }
  }
  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
  }
  show() {
    fill(100);
    rect(this.position.x, this.position.y, this.base, this.height);
    text(this.mass, this.position.x + this.base / 2 - 10, this.position.y - 10);
    text(this.base, this.position.x + this.base / 2 - 10, this.position.y);
  }
}
