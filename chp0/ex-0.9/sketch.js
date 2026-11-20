let noiseobj;
function setup() {
  noiseobj = new NoiseObj();
  createCanvas(400, 400);
}

function draw() {
  noiseobj.updateZ();
  noiseobj.show();
}
