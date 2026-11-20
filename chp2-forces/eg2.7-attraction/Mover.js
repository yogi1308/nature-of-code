class Mover {
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} mass
     */
    constructor(x, y, mass) {
        this.position = createVector(x, y);
        this.velocity = createVector(2, 0);
        this.acceleration = createVector(0, 0);
        this.mass = mass;
        this.radius = mass * 8;
    }
    /** @param {p5.Vector} f */
    applyForce(f) {
        // Newton's 2nd law: F = M * A
        // or A = F / M
        let force = p5.Vector.div(f, this.mass);
        this.acceleration.add(force);
    }
    update() {
        this.velocity.add(this.acceleration);
        this.position.add(this.velocity);
        this.acceleration.mult(0);
    }
    show() {
        fill(50);
        circle(this.position.x, this.position.y, this.radius);
    }
}
