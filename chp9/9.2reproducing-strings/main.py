import random
import string
from math import floor

POPULATION_COUNT = 500


def rand_char(l):
    return "".join(random.choices(string.ascii_letters + string.punctuation + string.digits + " ", k=l))


class DNA:
    def __init__(self, phrase) -> None:
        self.phrase = phrase
        self.fitness = 0.0

    def calculate_fitness(self, target):
        score = 0
        for i in range(len(self.phrase)):
            if self.phrase[i] == target[i]:
                score += 1
        self.fitness = score / len(target)

    def crossover(self, other):
        s = ""
        for i in range(len(self.phrase)):
            if random.random() < 0.01:
                s += rand_char(1)
                continue
            if random.random() < 0.5:
                s += self.phrase[i]
            else:
                s += other.phrase[i]
        return DNA(s)

    def crossover2(self, other):
        el1_length = random.randint(1, len(self.phrase))
        s = self.phrase[0:el1_length]
        s += other.phrase[el1_length:]
        if random.random() < 0.01:
            i = random.randint(0, len(s) - 1)
            s = s[:i] + rand_char(1) + s[i+1:]
        return DNA(s)


def generate_population(target):
    population = []
    mating_pool = []
    for i in range(POPULATION_COUNT):
        s = DNA(rand_char(len(target)))
        s.calculate_fitness(target)
        population.append(s)
        if s.fitness > 0.0:
            mating_pool.append(s)
    return population, mating_pool


def weighted_mating_pool(mating_pool):
    weighted = []
    for element in mating_pool:
        for _ in range(floor(element.fitness * POPULATION_COUNT)):
            weighted.append(element)
    return weighted


if __name__ == "__main__":
    target = input("Enter a string with less than 50 characters with only alphabets:\n")
    population, mating_pool = generate_population(target)
    generation = 0
    found = False
    while not found:
        w_mating_pool = weighted_mating_pool(mating_pool)
        if not w_mating_pool:
            w_mating_pool = population
        population = []
        mating_pool = []

        for i in range(POPULATION_COUNT):
            index1 = random.randint(0, len(w_mating_pool) - 1)
            index2 = random.randint(0, len(w_mating_pool) - 1)
            while ( w_mating_pool[index1].phrase == w_mating_pool[index2].phrase and len(w_mating_pool) > 1):
                index2 = random.randint(0, len(w_mating_pool) - 1)
            child = w_mating_pool[index1].crossover(w_mating_pool[index2])
            child.calculate_fitness(target)
            population.append(child)
            if child.fitness > 0.0:
                mating_pool.append(child)

            print(f"{ child.phrase }, Parent 1: {w_mating_pool[index1].phrase}, Parent 2: {w_mating_pool[index2].phrase}, { child.fitness }")
            if child.phrase == target:
                print(f"generation: {generation}")
                found = True
                break
        # best = max(population, key=lambda e: e.fitness)
        # print(f"gen {generation:4d}  best: {best.phrase}  fitness: {best.fitness:.2f}")
        generation += 1
