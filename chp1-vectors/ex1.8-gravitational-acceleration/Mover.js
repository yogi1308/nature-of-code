class Mover {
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
    if (this.position.y > height) {
      this.position.y = 0;
    }
    if (this.position.y < 0) {
      this.position.y = height;
    }
  }
  update() {
    let mouse = createVector(mouseX, mouseY);
    let dir = p5.Vector.sub(mouse, this.position);
    let newMag = map(dir.mag(), 0, max(width, height), 1, 0);
    dir.normalize();
    dir.mult(newMag);
    this.acceleration = dir;
    this.velocity.add(this.acceleration);
    this.velocity.limit(4);
    this.position.add(this.velocity);
    text(round(this.acceleration.mag()), 10, 10);
    text(newMag, 10, 30);
  }
  show() {
    circle(this.position.x, this.position.y, 10);
  }
}
