let balloon;
let wind;
function setup() {
  createCanvas(640, 240);
  balloon = new Balloon();
  wind = new Wind();
}

function draw() {
  background(220);
  balloon.applyForce(balloon.helium);
  wind.generateWind();
  balloon.applyForce(wind.force);
  balloon.update();
  balloon.checkEdges();
  balloon.show();
}
