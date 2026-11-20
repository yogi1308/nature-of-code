let ball1, ball2;
function setup() {
  createCanvas(640, 240);
  ball1 = new Ball(width / 4, height / 2, 100);
  ball2 = new Ball((width / 4) * 3, height / 2, 25);
}

function draw() {
  background(220);
  if (mouseIsPressed) {
    let distToBall1 = abs(mouseX - ball1.position.x);
    distToBall1 = map(distToBall1, 0, width, 1, 0);
    let wind1 = createVector(distToBall1, 0);

    let distToBall2 = abs(mouseX - ball2.position.x);
    distToBall2 = map(distToBall2, 0, width, 1, 0);
    let wind2 = createVector(distToBall2, 0);

    if (mouseX > ball1.position.x) {
      wind1.mult(-1);
    }
    ball1.applyForce(wind1);

    if (mouseX > ball2.position.x) {
      wind2.mult(-1);
    }
    ball2.applyForce(wind2);
  }
  let gravity = createVector(0, 0.1);
  let gravity1 = p5.Vector.mult(gravity, ball1.mass);
  ball1.applyForce(gravity1);
  ball1.update();
  ball1.checkEdges();
  ball1.show();

  let gravity2 = p5.Vector.mult(gravity, ball2.mass);
  ball2.applyForce(gravity2);
  ball2.update();
  ball2.checkEdges();
  ball2.show();
}
