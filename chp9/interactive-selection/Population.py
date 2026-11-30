import random

from pygame import Vector2 as Vector

from DNA import DNA
from Flower import Flower


class Population:
    def __init__(self, mutation, populaiton_size):
        self.mutation_rate = mutation
        self.generations = 0
        self.population = [Flower(Vector(i, 0), DNA()) for i in range(populaiton_size)]
        self.mating_pool = []
        self.population_size = populaiton_size


    def selection(self):
        total = sum(flower.fitness for flower in self.population)
        for flower in self.population:
            flower.fitness /= total

    def pick_parent(self):
        start = random.random()
        index = 0
        while start > 0 and index < len(self.population):
            start -= self.population[index].fitness
            index += 1
        return self.population[index - 1]

    def reproduction(self):
        next_gen = []
        for i in range(self.population_size):
            child = self.pick_parent().crossover(self.pick_parent())
            child.mutate(self.mutation_rate)
            next_gen.append(child)

        self.population = next_gen
        self.generations += 1