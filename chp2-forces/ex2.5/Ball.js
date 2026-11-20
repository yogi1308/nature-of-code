class Ball {
    constructor (x, y, mass) {
        this.position = createVector(x, y)
        this.velocity = createVector(0, 0)
        this.acceleration = createVector(0, 0)
        this.diameter = mass
        this.mass = mass
    }
    checkEdges() {
        const radius = this.diameter / 2 + 5;

        if (this.position.y + radius > height) {
            this.position.y = height - radius;
            this.velocity.y = -abs(this.velocity.y);
        } else if (this.position.y - radius < 0) {
            this.position.y = radius;
            this.velocity.y = abs(this.velocity.y);
        }

        if (this.position.x + radius > width) {
            this.position.x = width - radius;
            this.velocity.x = -abs(this.velocity.x);
        } else if (this.position.x - radius < 0) {
            this.position.x = radius;
            this.velocity.x = abs(this.velocity.x);
        }
    }
    update() {
        this.velocity.add(this.acceleration)
        this.position.add(this.velocity)
        this.acceleration.mult(0)
    }
    applyForce(f) {
        let force = p5.Vector.div(f, this.mass)
        this.acceleration.add(force)
    }
    show() {
        circle(this.position.x, this.position.y, this.diameter)
    }
}
