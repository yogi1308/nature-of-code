class Liquid {
  constructor(x, y, w, h, c) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.c = c;
  }
  contains(r) {
    return ( r.position.y + r.height > this.y );
  }
  drag(r) {
      let speed = r.velocity.mag()
      let dragMagnitude = this.c * speed * speed * r.base
      let dragForce = r.velocity.copy()
      dragForce.mult(-1)
      dragForce.setMag(dragMagnitude)
      dragForce.limit(r.mass * speed * 0.75);
      return dragForce
  }
  show() {
    fill(175);
    rect(this.x, this.y, this.w, this.h);
  }
}
