let walker
function setup() {
    createCanvas(400, 400).style('border', '1px solid black')
    walker = new Walker()
    background(255)
}

function draw() {
    walker.step()
    walker.show()
}
