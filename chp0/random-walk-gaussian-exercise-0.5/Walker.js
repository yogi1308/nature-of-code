class Walker {
    constructor() {
        this.x = width / 2;
        this.y = height / 2;
        this.mx = 0;
        this.my = 0;
    }
    show() {
        stroke(0);
        point(this.x, this.y);
    }
    step() {
        let choice = random(1);
        let dist = randomGaussian()
        if (choice < 0.25) {
            this.y += dist
        } else if (choice < 0.5) {
            this.x += dist
        } else if (choice < 0.75) {
            this.x += dist
        } else {
            this.y += dist
        }
    }
}
