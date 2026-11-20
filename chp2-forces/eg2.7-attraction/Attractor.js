class Attractor {
    constructor() {
        this.position = createVector(width / 2, height / 2);
        this.mass = 40;
        this.dragOffset = createVector(0, 0);
        this.dragging = false;
    }
    /** @param {Mover} obj */
    attract(obj) {
        // Calculate direction of force
        let force = p5.Vector.sub(this.position, obj.position);
        // Distance between objects
        let distance = force.mag();
        // Limiting the distance to eliminate "extreme" results for very close or very far objects
        distance = constrain(distance, 5, 25);

        // Calculate gravitional force magnitude
        let strength = (G * this.mass * obj.mass) / (distance * distance);
        // Get force vector --> magnitude * direction
        force.setMag(strength);
        return force;
    }
    show() {
        fill(100);
        circle(this.position.x, this.position.y, this.mass);
    }
    handlePress(mx, my) {
        let d = dist(mx, my, this.position.x, this.position.y);
        if (d < this.mass) {
            this.dragging = true;
            this.dragOffset.x = this.position.x - mx;
            this.dragOffset.y = this.position.y - my;
        }
    }

    stopDragging() {
        this.dragging = false;
    }

    handleDrag(mx, my) {
        if (!this.dragging) return;

        this.position.set(
            mx + this.dragOffset.x,
            my + this.dragOffset.y
        );
    }
}
