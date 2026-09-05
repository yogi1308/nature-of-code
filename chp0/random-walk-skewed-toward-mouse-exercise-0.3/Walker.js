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
        if (choice < 0.5) {
            if (mouseX) {
                this.mx = mouseX;
            }
            if (mouseY) {
                this.my = mouseY;
            }
            if (choice < 0.25) {
                if (this.x > this.mx) {
                    this.x--;
                } else {
                    this.x++;
                }
            } else {
                if (this.y > this.my) {
                    this.y--;
                } else {
                    this.y++;
                }
            }
        } else if (choice < 0.625) {
            this.x++;
        } else if (choice < 0.75) {
            this.x--;
        } else if (choice < 0.875) {
            this.y++;
        } else {
            this.y--;
        }
    }
}
