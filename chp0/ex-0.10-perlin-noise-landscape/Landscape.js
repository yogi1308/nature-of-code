class Landscape {
  constructor() {
    this.w = width * 0.6;
    this.h = height * 0.6;
    this.cellSize = round((this.w + this.h) / 40);
    this.cols = floor(this.w / this.cellSize);
    this.rows = floor(this.h / this.cellSize);
    this.zoff = 0;
    this.heights = [];
    for (let i = 0; i < this.cols; i++) {
      let column = [];
      for (let j = 0; j < this.rows; j++) {
        column.push(0);
      }
      this.heights.push(column);
    }
  }

  update() {
    this.zoff += 0.01;
    for (let x = 0; x < this.cols; x++) {
      for (let y = 0; y < this.rows; y++) {
        this.heights[x][y] = map(
          noise(x * 0.1, y * 0.1, this.zoff),
          0,
          1,
          -100,
          100,
        );
      }
    }
  }

  render() {
    stroke(0);
    for (let x = 0; x < this.cols - 1; x++) {
      beginShape(QUAD_STRIP);
      for (let y = 0; y < this.rows; y++) {
        const px = x * this.cellSize - this.w / 2;
        const py = y * this.cellSize - this.h / 2;
        fill(map(this.heights[x][y], -100, 100, 0, 255));
        vertex(px, py, this.heights[x][y]);
        vertex(px + this.cellSize, py, this.heights[x + 1][y]);
      }
      endShape();
    }
  }
}
