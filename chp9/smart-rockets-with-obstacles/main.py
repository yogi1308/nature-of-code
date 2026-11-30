from math import floor

import pygame
import pygame._freetype as freetype
from Obstacle import Obstacle
from Population import Population
from pygame import Vector2 as Vector

WIDTH = 800
HEIGHT = 500
FPS = 160

POPULATION_SIZE = 50
MUTATION_RATE = 0.01

ROCKETS_START_POINT_X = floor(WIDTH / 2)
ROCKETS_START_POINT_Y = floor(HEIGHT / 8) * 7

TARGET_WIDTH = 40
TARGET_HEIGHT = 40
LIFESPAN = 200

def main():
    pygame.init()
    freetype.init()
    font = freetype.Font(None, 14)
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    clock = pygame.time.Clock()
    population = Population(MUTATION_RATE, POPULATION_SIZE, ROCKETS_START_POINT_X, ROCKETS_START_POINT_Y, LIFESPAN)
    life_counter = 0

    target = Obstacle(ROCKETS_START_POINT_X, ROCKETS_START_POINT_Y / 7, TARGET_WIDTH, TARGET_HEIGHT)
    obstacles = [Obstacle(WIDTH/2 - 70, HEIGHT/2, 160, 10)]

    running = True
    while running:
        screen.fill((7, 10, 27))
        target.show(screen=screen)
        for obstacle in obstacles:
            obstacle.show(screen=screen)
        #events
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

            if event.type == pygame.MOUSEBUTTONDOWN:
                target = Vector(pygame.mouse.get_pos())
                target = Obstacle(pygame.mouse.get_pos()[0], pygame.mouse.get_pos()[1], TARGET_WIDTH, TARGET_HEIGHT)
                population.generations = 0


        #update
        if life_counter < LIFESPAN:
            population.live(screen, obstacles, target)
            life_counter += 1
        else:
            life_counter = 0
            population.fitness(target)
            population.selection()
            population.reproduction()


        #draw
        lines = (
                f"Generation: {population.generations}",
                f"Cycles left: {LIFESPAN - life_counter}",
        )
        line_height = font.get_sized_height() + 8
        for i, line in enumerate(lines):
            font.render_to(screen, (10, 10 + i * line_height), line, (235, 235, 235))


        pygame.display.flip()
        clock.tick(FPS)

    pygame.quit()

if __name__ == "__main__":
    main()
