import random


class Perceptron:
    def __init__(self, num_inputs):
        self.weights = [random.uniform(-1, 1) for _ in range(num_inputs)]
        self.learning_constant = 0.001

    def feed_forward(self, inputs):
        sum = 0.0
        for i in range(len(inputs)):
            sum += inputs[i] * self.weights[i]
        return self.activate(sum)

    def activate(self, sum):
        return 1 if sum > 0 else -1

    def train(self, inputs, desired):
        guess = self.feed_forward(inputs)
        error = desired - guess
        for i in range(len(self.weights)):
            self.weights[i] = self.weights[i] + error * inputs[i] * self.learning_constant