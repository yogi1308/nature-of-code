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
        let xstep = randomGaussian(0, 3);
        let ystep = randomGaussian(0, 3);
        this.x += xstep;
        this.y += ystep;
    }
}
