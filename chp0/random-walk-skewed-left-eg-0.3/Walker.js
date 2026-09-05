class Walker {
    constructor() {
        this.x = width / 2;
        this.y = height / 2;
    }
    show() {
        stroke(0);
        point(this.x, this.y);
    }
    step() {
        let choice = random(1);
        if (choice < 0.2) {
            this.y++;
        } else if (choice > 0.2 && choice < 0.4) {
            this.y--;
        } else if (choice > 0.4 && choice < 0.6) {
            this.x++;
        } else {
            this.x--;
        }
    }
}
