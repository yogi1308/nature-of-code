class Wind {
    constructor() {
        this.force = createVector(0,0)
        this.tx = 0
    }
    generateWind() {
        this.force.x = map(noise(this.tx), 0, 1, -0.01, 0.01)
        this.tx += 1
    }
}
