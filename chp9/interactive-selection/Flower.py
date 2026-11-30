import random
from math import ceil, floor

import pygame
from pygame import Vector2 as Vector

from DNA import DNA
from utils import map_range


class Flower:
    def __init__(self, position, dna):
        self.dna = dna
        self.fitness = 1.0
        self.position = position
        self.rollover_on = False

    def _measure(self):
        genes = self.dna.genes
        petal_radius = map_range(genes[4], 0, 1, 4, 24)
        center_radius = map_range(genes[9], 0, 1, 12, 24)
        stem_length = map_range(genes[13], 0, 1, 75, 200) 
        flower_extent = center_radius + petal_radius * 1.65
        return petal_radius, center_radius, stem_length, flower_extent

    @property
    def bounding_box(self):
        _, center_radius, stem_length, flower_extent = self._measure()
        width = ceil(2 * flower_extent + 12)
        height = ceil(flower_extent + center_radius * 0.7 + stem_length + 12)
        return pygame.Rect(
            round(self.position.x - width / 2),
            round(self.position.y - height / 2),
            width,
            height,
        )

    def update_hover_fitness(self, mouse_position):
        self.rollover_on = self.bounding_box.collidepoint(mouse_position)
        if self.rollover_on:
            self.fitness += 1

    def mutate(self, mutation_rate):
        for i in range(len(self.dna.genes)):
            if random.random() < mutation_rate:
                self.dna.genes[i] = random.random()

    def crossover(self, partner):
        genes = []
        for i in range(len(self.dna.genes)):
            if random.random() < 0.5:
                genes.append(self.dna.genes[i])
            else:
                genes.append(partner.dna.genes[i])
        return Flower(self.position, DNA(genes))

    def crossover2(self, partner):  # block based
        random_midpoint = random.randint(1, len(self.dna.genes))
        genes = self.dna.genes[:random_midpoint]
        genes += partner.dna.genes[random_midpoint:]
        return Flower(self.position, DNA(genes))

    def show(self, screen, fitness_font):
        genes = self.dna.genes
        petal_color = tuple(round(channel * 255) for channel in genes[:3])
        petal_radius, center_radius, stem_length, flower_extent = self._measure()
        petal_count = floor(map_range(genes[5], 0, 1, 2, 16))
        center_color = tuple(round(channel * 255) for channel in genes[6:9])
        stem_color = tuple(round(channel * 255) for channel in genes[10:13])

        box = self.bounding_box
        position = Vector(self.position.x, box.top + 6 + flower_extent)
        stem_start = position + Vector(0, center_radius * 0.7)
        stem_end = stem_start + Vector(0, stem_length)
        pygame.draw.line(
            screen,
            stem_color,
            stem_start,
            stem_end,
            4,
        )

        orbit_radius = center_radius + petal_radius * 0.65
        for i in range(petal_count):
            angle = i * 360 / petal_count
            petal_position = position + Vector(0, -orbit_radius).rotate(-angle)
            pygame.draw.circle(
                screen,
                petal_color,
                (round(petal_position.x), round(petal_position.y)),
                round(petal_radius),
            )

        pygame.draw.circle(
            screen,
            center_color,
            (round(position.x), round(position.y)),
            round(center_radius),
        )

        fitness_text = f"Fitness: {floor(self.fitness)}"
        fitness_rect = fitness_font.get_rect(fitness_text)
        fitness_rect.center = (round(self.position.x), box.bottom + 13)
        fitness_color = (245, 245, 245) if self.rollover_on else (170, 175, 190)
        fitness_font.render_to(screen, fitness_rect, fitness_text, fitness_color)
