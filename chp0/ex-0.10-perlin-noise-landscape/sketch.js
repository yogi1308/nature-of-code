let landscape;
let theta = 0.0;
function setup() {
  createCanvas(800, 600, WEBGL);
  landscape = new Landscape();
}

function draw() {
  background(255);
  push();
  rotateX(PI / 3);
  rotateZ(theta);
  landscape.update();
  landscape.render();
  pop();
  theta += 0.0025;
}
