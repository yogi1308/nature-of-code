class Walker {
  constructor() {
    this.position = createVector(width / 2, height / 3);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.tx = 0;
    this.ty = 10000;
    this.oldx = this.position.x;
    this.oldy = this.position.y;
  }
  show() {
    stroke(0);
    line(this.oldx, this.oldy, this.position.x, this.position.y);
  }
  step() {
    this.oldx = this.position.x;
    this.oldy = this.position.y;
    this.acceleration.x = map(noise(this.tx), 0, 1, 0, 10);
    this.acceleration.y = map(noise(this.ty), 0, 1, 0, 10);
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.tx += 0.01;
    this.ty += 0.01;
  }
}
