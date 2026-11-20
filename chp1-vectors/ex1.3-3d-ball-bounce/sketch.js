let boxSize;
let ball;

function setup() {
  createCanvas(400, 400, WEBGL);
  boxSize = width / 4;
  ball = new Ball(width, height, boxSize);
}

function draw() {
  background(255);
  orbitControl();
  noFill();
  rotateY(PI / 3);
  rotateX(PI / 1.5);
  box(boxSize);
  ball.update();
  ball.checkEdges();
  ball.show();
}
