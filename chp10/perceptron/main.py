import random

import pygame

from Perceptron import Perceptron

WIDTH = 800
HEIGHT = 500
NUM_TRAINING_DATA_POINTS = 2000


def f(x):
    return -5 * x + 10


def pos(x, y):
    return int(WIDTH / 2 + x), int(HEIGHT / 2 - y)


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    clock = pygame.time.Clock()

    training = [
        [random.uniform(-WIDTH / 2, WIDTH / 2),
         random.uniform(-HEIGHT / 2, HEIGHT / 2), 1]
        for _ in range(NUM_TRAINING_DATA_POINTS)
    ]
    perceptron = Perceptron(3)
    count = 0
    running = True

    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        # Train one point
        point = training[count]
        desired = 1 if point[1] > f(point[0]) else -1
        perceptron.train(point, desired)
        count = (count + 1) % len(training)

        screen.fill((7, 10, 27))

        # Target line
        pygame.draw.line(screen, (120, 124, 141),
                         pos(-WIDTH / 2, f(-WIDTH / 2)),
                         pos(WIDTH / 2, f(WIDTH / 2)), 2)

        # Draw points by the perceptron's guess
        for x, y, bias in training:
            color = (120, 124, 141) if perceptron.feed_forward([x, y, bias]) > 0 else (57, 77, 128)
            pygame.draw.circle(screen, color, pos(x, y), 4)

        pygame.display.flip()
        clock.tick(60)

    pygame.quit()


if __name__ == "__main__":
    main()
