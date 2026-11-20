let bodies = [];
let G = 1;
let MouseMass = 50;
function setup() {
    createCanvas(800, 400);
    for (let index = 0; index < 10; index++) {
        bodies[index] = new Body(10); // max mass/diameter = 10
    }
}

function draw() {
    background(220);
    for (let i = 0; i < bodies.length; i++) {
        for (let j = 0; j < bodies.length; j++) {
            if (i !== j) {
                let repel = bodies[j].repel(bodies[i]);
                bodies[i].applyForce(repel);
            }
        }
        let force = bodies[i].attract();
        bodies[i].applyForce(force);
        bodies[i].update();
        bodies[i].checkEdges();
        bodies[i].show();
    }
}
