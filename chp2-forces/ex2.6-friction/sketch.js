let ball1, ball2, ball3;
function setup() {
  createCanvas(640, 240);
  ball1 = new Ball(width / 4, height / 2, 50, 0.1);
  ball2 = new Ball(width / 2, height / 2, 100, 0.1);
  ball3 = new Ball((width / 4) * 3, height / 2, 100, 0.01);
}

function draw() {
  background(220);
  if (mouseIsPressed) {
    let distToBall1 = abs(ball1.position.x - mouseX);
    let distToBall2 = abs(ball2.position.x - mouseX);
    let distToBall3 = abs(ball3.position.x - mouseX);

    let windMag1 = map(distToBall1, 0, width, 5, 0);
    let windMag2 = map(distToBall2, 0, width, 5, 0);
    let windMag3 = map(distToBall3, 0, width, 5, 0);

    let wind1 = createVector(windMag1, 0);
    let wind2 = createVector(windMag2, 0);
    let wind3 = createVector(windMag3, 0);

    if (mouseX > ball1.position.x) {
      wind1.mult(-1);
    }
    if (mouseX > ball2.position.x) {
      wind2.mult(-1);
    }
    if (mouseX > ball3.position.x) {
      wind3.mult(-1);
    }

    ball1.applyForce(wind1);
    ball2.applyForce(wind2);
    ball3.applyForce(wind3);
  }

  let gravity = createVector(0, 0.1);
  let gravity1 = p5.Vector.mult(gravity, ball1.mass);
  ball1.applyForce(gravity1);

  gravity = createVector(0, 0.1);
  let gravity2 = p5.Vector.mult(gravity, ball2.mass);
  ball2.applyForce(gravity2);

  gravity = createVector(0, 0.1);
  let gravity3 = p5.Vector.mult(gravity, ball3.mass);
  ball3.applyForce(gravity3);

  ball1.applyFriction();
  ball1.update();
  ball1.checkEdges();
  ball1.show();

  ball2.applyFriction();
  ball2.update();
  ball2.checkEdges();
  ball2.show();

  ball3.applyFriction();
  ball3.update();
  ball3.checkEdges();
  ball3.show();
}
