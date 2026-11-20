class Walker {
    constructor() {
        this.position = createVector(width/2, height/2)
    }
    show() {
        stroke(0);
        point(this.position.x, this.position.y);
    }
    step() {
        let choice = floor(random(4));
        if (choice === 0) {
            this.position.x++;
        } else if (choice === 1) {
            this.position.x--;
        } else if (choice === 2) {
            this.position.y++;
        } else {
            this.position.y--;
        }
    }
}
