class Body {
    /**
     * @param {number } mass
     */
    constructor(mass) {
        let x = random(0, width);
        let y = random(0, height);
        this.position = createVector(x, y);
        this.velocity = createVector(0, 0);
        this.acceleration = createVector(0, 0);
        this.mass = random(1, mass);
        this.diameter = this.mass * 5;
    }

    attract() {
        let mouse = createVector(mouseX, mouseY)
        let force = p5.Vector.sub(mouse, this.position); // direction vector
        let distance = force.mag()
        distance = constrain(distance, 5, 25)
        let magnitude = (G * this.mass * MouseMass)/ (distance*distance) // F_g = (Gm1m2)/(r^2) * rhat
        force.setMag(magnitude) // Normalizes and sets the magnitude
        return force
    }

    repel(repelThisBody) {
        let force = p5.Vector.sub(repelThisBody.position, this.position); // direction vector
        let distance = force.mag()
        distance = constrain(distance, 5, 25)
        let magnitude = (G * this.mass * repelThisBody.mass)/ (distance*distance) // F_g = (Gm1m2)/(r^2) * rhat
        force.setMag(magnitude) // Normalizes and sets the magnitude
        return force
    }

    applyForce(f) {
        let force = p5.Vector.div(f, this.mass); // A = f/m
        this.acceleration.add(force);
    }

    checkEdges() {
        const radius = this.diameter / 2;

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
        this.velocity.add(this.acceleration);
        this.position.add(this.velocity);
        this.acceleration.mult(0);
    }

    show() {
        circle(this.position.x, this.position.y, this.diameter);
    }
}
