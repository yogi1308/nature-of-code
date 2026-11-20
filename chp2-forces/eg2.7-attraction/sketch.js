let G = 1;
/** @type {Mover} */
let mover;
/** @type {Attractor} */
let attractor;

function setup() {
    createCanvas(800, 400);

    mover = new Mover(300, 100, 2);
    attractor = new Attractor();
}

function draw() {
    background(255);
    let force = attractor.attract(mover);
    mover.applyForce(force);
    mover.update();
    mover.show();
    attractor.show();
}

function mousePressed() {
    attractor.handlePress(mouseX, mouseY);
}

function mouseDragged() {
    attractor.handleDrag(mouseX, mouseY);
}

function mouseReleased() {
    attractor.stopDragging();
}
