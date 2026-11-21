from math import floor

import pygame
import pygame._freetype as freetype
from Population import Population
from pygame import Vector2 as Vector

WIDTH = 800
HEIGHT = 500
FPS = 60

POPULATION_SIZE = 50
MUTATION_RATE = 0.01

ROCKETS_START_POINT_X = floor(WIDTH / 2)
ROCKETS_START_POINT_Y = floor(HEIGHT / 8) * 7

LIFESPAN = 200

def main():
    pygame.init()
    freetype.init()
    font = freetype.Font(None, 14)
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    clock = pygame.time.Clock()
    target = Vector(ROCKETS_START_POINT_X, ROCKETS_START_POINT_Y / 7)
    population = Population(MUTATION_RATE, POPULATION_SIZE, ROCKETS_START_POINT_X, ROCKETS_START_POINT_Y, LIFESPAN)
    life_counter = 0

    running = True
    while running:
        screen.fill((7, 10, 27))
        pygame.draw.circle(surface=screen, color="white", center=target, radius=20, width=1)
        #events
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

            if event.type == pygame.MOUSEBUTTONDOWN:
                target = Vector(pygame.mouse.get_pos())
                population.generations = 0


        #update
        if life_counter < LIFESPAN:
            population.live(screen)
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
