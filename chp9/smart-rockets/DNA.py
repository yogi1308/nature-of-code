import random

from pygame import Vector2 as Vector


class DNA:
    def __init__(self, genes_length, genes=None):
        self.max_force = 0.1
        self.genes = [
            Vector(1, 0).rotate(random.uniform(0, 360)) * random.uniform(0, self.max_force)
            for _ in range(genes_length)
        ] if genes is None else genes
