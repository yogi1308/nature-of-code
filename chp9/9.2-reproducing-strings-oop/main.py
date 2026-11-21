from Population import Population

TARGET = "What if, we are the HORSES?"
MUTATION_RATE = 0.01
POPULATION_COUNT = 200

if __name__ == "__main__":
    population = Population(TARGET, MUTATION_RATE, POPULATION_COUNT)

    while True:
        population.selection()

        best = population.get_best()
        print(best.genes, population.generation, best.fitness)
        if best.genes == population.target:
            break
        
        population.reproduction()
