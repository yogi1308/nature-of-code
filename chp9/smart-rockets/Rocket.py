import random

import pygame
from DNA import DNA
from pygame import Vector2 as Vector


class Rocket:
    def __init__(self, x, y, dna):
        self.dna = dna
        self.fitness = 0
        self.gene_counter = 0
        self.start = Vector(x, y)
        self.position = Vector(x, y)
        self.velocity = Vector(0, 0)
        self.acceleration = Vector(0, 0)
        self.r = 4

    def run(self, screen):
        self.applyForce(self.dna.genes[self.gene_counter])
        self.gene_counter += 1
        self.update()
        self.show(screen)

    def applyForce(self, force):
        self.acceleration += force

    def update(self):
        self.velocity += self.acceleration
        self.position += self.velocity
        self.acceleration *= 0

    def calculate_fitness(self, target):
        distance = self.position.distance_to(target)
        self.fitness = 1 / distance
        # self.fitness = 1 / ( distance * distance )

    def mutate(self, mutation_rate):
        for i in range(len(self.dna.genes)):
            if (random.random() < mutation_rate):
                self.dna.genes[i] = Vector(1, 0).rotate(random.uniform(0, 360)) * random.uniform(0, 0.1)

    def crossover(self, partner):
        s = []
        for i in range(len(self.dna.genes)):
            if random.random() < 0.5:
                s.append(self.dna.genes[i])
            else:
                s.append(partner.dna.genes[i])
        s = Rocket(self.start.x, self.start.y, DNA(len(self.dna.genes), s))
        return s

    def crossover2(self, partner):  # block based
        random_midpoint = random.randint(1, len(self.dna.genes))
        s = self.dna.genes[:random_midpoint]
        s += partner.dna.genes[random_midpoint:]
        s = Rocket(self.start.x, self.start.y, DNA(len(self.dna.genes), s))
        return s

    def show(self, screen):
        angle = self.velocity.as_polar()[1] + 90  # degrees, screen-clockwise
        r = self.r
        local = [Vector(0, -2 * r), Vector(-r, 2 * r), Vector(r, 2 * r)]
        pts = [self.position + v.rotate(angle) for v in local]
        pygame.draw.polygon(screen, (251, 93, 93), pts)          
