import pygame
from pygame import Vector2 as Vector


class Obstacle:
    def __init__(self, x, y, w, h):
        self.position = Vector(x, y)
        self.w = w
        self.h = h

    def hit(self, rocket):
        return (
            self.position.x < rocket.position.x < self.position.x + self.w
            and self.position.y < rocket.position.y < self.position.y + self.h
        )

    def show(self, screen):
        pygame.draw.rect(screen, "white", (self.position.x, self.position.y, self.w, self.h))
