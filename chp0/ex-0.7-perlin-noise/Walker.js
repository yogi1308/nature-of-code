class Walker {
    constructor() {
        this.tx = 0
        this.ty = 10000
        this.x = width / 2
        this.y = height / 2
        this.oldx = this.x
        this.oldy = this.y
    }
    show() {
        stroke(0)
        point(this.x, this.y)
        line(this.oldx, this.oldy, this.x, this.y)
    }
    step() {
        this.oldx = this.x
        this.oldy = this.y
        this.x = map(noise(this.tx), 0, 1, 0, width)
        this.y = map(noise(this.ty), 0, 1, 0, height)
        this.tx += 0.01;
        this.ty += 0.01;
    }
}
