import random
from math import floor

from DNA import DNA
from Rocket import Rocket


class Population:
    def __init__(self, mutation, populaiton_size, start_x, start_y, dna_length):
        self.mutation_rate = mutation
        self.generations = 0
        self.population = [Rocket(start_x, start_y, DNA(dna_length)) for _ in range(populaiton_size)]
        self.mating_pool = []
        self.population_size = populaiton_size

    def fitness(self, target):
        for rocket in self.population:
            rocket.calculate_fitness(target)

    def selection(self):
        total = sum(rocket.fitness for rocket in self.population)
        for rocket in self.population:
            rocket.fitness /= total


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

    def live(self, screen, obstacles, target):
        for rocket in self.population:
            rocket.run(screen, obstacles, target)
