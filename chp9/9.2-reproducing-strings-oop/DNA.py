import random
import string


class DNA:
    def __init__(self, target_phrase, phrase="") -> None:
        self.genes = rand_char(len(target_phrase)) if not phrase else phrase
        self.fitness = 0.0
        self.target = target_phrase

    def calculate_fitness(self):
        score = 0
        for i in range(len(self.genes)):
            if self.genes[i] == self.target[i]:
                score += 1
        self.fitness = score / len(self.target)
        # self.fitness = score * score
        # self.fitness = ( score * score ) / len(self.target)
        # self.fitness = pow(2, score) 
        # self.fitness = pow(2, score) / len(self.target)

    def mutate(self, mutation_rate):
        for i in range(len(self.genes)):
            if (random.random() < mutation_rate):
                self.genes = self.genes[:i] + rand_char(1) + self.genes[i+1:]

    def crossover(self, partner):
        s = ""
        for i in range(len(self.genes)):
            if random.random() < 0.5:
                s += self.genes[i]
            else:
                s += partner.genes[i]
        s = DNA(self.target, s)
        return s


    def crossover2(self, partner): # block based
        random_midpoint = random.randint(1, len(self.genes))
        s = self.genes[:random_midpoint]
        s += partner.genes[random_midpoint:]
        s = DNA(self.target, s)
        return s



def rand_char(l):
    return "".join(random.choices(string.ascii_letters + string.punctuation + string.digits + " ", k=l))

