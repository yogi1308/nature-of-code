import random
from math import floor

from DNA import DNA


class Population:
    def __init__(self, target_phrase, mutation_rate, population_count):
        self.population = []
        self.mating_pool = []
        self.target = target_phrase
        self.mutation_rate = mutation_rate
        self.generation = 0
        self.population_count = population_count

        for i in range(population_count):
            self.population.append(DNA(self.target))


    def selection(self):
        self.mating_pool = []
        for phrase in self.population:
            phrase.calculate_fitness()
            for _ in range(floor(phrase.fitness * 100)):
                self.mating_pool.append(phrase)
        if not self.mating_pool:
            self.mating_pool = list(self.population)  


    def pick_parents(self):
        parent1 = random.choice(self.mating_pool)
        parent2 = random.choice(self.mating_pool)
        tries = 0
        while parent1.genes == parent2.genes and tries < 100:
            parent2 = random.choice(self.mating_pool)
            tries += 1
        return parent1, parent2

    def reproduction(self):
        next_gen = []
        for i in range(self.population_count):
            parent1, parent2 = self.pick_parents()
            child = parent1.crossover(parent2)
            child.mutate(self.mutation_rate)
            next_gen.append(child)

        self.population = next_gen
        self.generation += 1


    def get_best(self):
        return max(self.population, key=lambda e: e.fitness)
