let rectangles = [];
let liquid;
function setup() {
  createCanvas(1800, 600);
  liquid = new Liquid(0, height / 2, width, height / 2, 5);
  for (let index = 0; index < 4; index++) {
    rectangles[index] = new Rectangle(
      (width / 4) * index + 50,
      height / 8,
      round(random(100, 500)),
      round(random(10, 100)),
    );
  }
}

function draw() {
  background(255);
  liquid.show();
  for (const r of rectangles) {
    if (liquid.contains(r)) {
      let dragForce = liquid.drag(r);
      r.applyForce(dragForce);
    }
    let gravity = createVector(0, 0.1 * r.mass);
    r.applyForce(gravity);
    r.update();
    r.checkEdges();
    r.show();
  }
}
