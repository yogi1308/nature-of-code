import random


class DNA:
    def __init__(self, genes=None):
        self.genes = (
            list(genes)
            if genes is not None
            else [random.uniform(0, 1) for _ in range(14)]
        )
