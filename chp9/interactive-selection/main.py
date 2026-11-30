import pygame
import pygame._freetype as freetype

from Population import Population

WIDTH = 1200
HEIGHT = 500

POPULATION_SIZE = 8
MUTATION_RATE = 0.10


def layout_population(population):
    for i, flower in enumerate(population.population):
        flower.position = pygame.Vector2(
            (i + 0.5) * WIDTH / population.population_size,
            HEIGHT * 0.59,
        )


def main():
    pygame.init()
    freetype.init()
    info_font = freetype.Font(None, 14)
    button_font = freetype.Font(None, 12)
    screen = pygame.display.set_mode((WIDTH, HEIGHT))

    button = pygame.Rect(10, 34, 190, 30)
    button_label = "Evolve Next Generation"

    population = Population(MUTATION_RATE, POPULATION_SIZE)
    layout_population(population)

    running = True
    while running:
        screen.fill((7, 10, 27))

        # events
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.MOUSEBUTTONDOWN and button.collidepoint(
                event.pos
            ):
                population.selection()
                population.reproduction()
                layout_population(population)

        # draw
        mouse_position = pygame.mouse.get_pos()
        for flower in population.population:
            flower.update_hover_fitness(mouse_position)
            flower.show(screen, info_font)

        hovered = button.collidepoint(mouse_position)
        pygame.draw.rect(
            screen,
            (235, 220, 155) if hovered else (130, 150, 175),
            button,
            width=1,
            border_radius=6,
        )
        button_text_rect = button_font.get_rect(button_label)
        button_text_rect.center = button.center
        button_font.render_to(screen, button_text_rect, button_label, "white")
        info_font.render_to(
            screen,
            (10, 70),
            "hover over flowers to increase their fitness",
            (170, 175, 190),
        )

        info_font.render_to(
            screen, (10, 10), f"Generation: {population.generations}", (235, 235, 235)
        )

        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
