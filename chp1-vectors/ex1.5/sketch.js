let vehicle;
function setup() {
  createCanvas(640, 240);
  vehicle = new Vehicle();
}

function draw() {
  background(220);
  vehicle.keyIsPressed();
  vehicle.update();
  vehicle.checkEdges();
  vehicle.show();
}
