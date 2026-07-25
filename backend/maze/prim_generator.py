import random

from .grid import Grid


class PrimMazeGenerator:

    def __init__(self, rows, cols):

        self.rows = rows * 2 - 1
        self.cols = cols * 2 - 1

        self.grid = Grid(self.rows, self.cols)

        # Initially every cell is a wall
        for row in self.grid.grid:
            for cell in row:
                cell.is_wall = True

    def generate(self):

        start = self.grid.get_cell(0, 0)

        start.is_wall = False
        start.visited = True

        frontier = []

        self.add_frontier(start, frontier)

        while frontier:

            current = random.choice(frontier)
            frontier.remove(current)

            neighbors = self.get_visited_neighbors(current)

            if neighbors:

                neighbor = random.choice(neighbors)

                wall_row = (current.row + neighbor.row) // 2
                wall_col = (current.col + neighbor.col) // 2

                self.grid.get_cell(
                    wall_row,
                    wall_col
                ).is_wall = False

                current.is_wall = False
                current.visited = True

                self.add_frontier(current, frontier)

        self.grid.reset_visits()

        return self.grid

    def add_frontier(self, cell, frontier):

        directions = [

            (-2, 0),

            (2, 0),

            (0, -2),

            (0, 2)

        ]

        for dr, dc in directions:

            nr = cell.row + dr
            nc = cell.col + dc

            if not self.grid.is_valid(nr, nc):
                continue

            neighbor = self.grid.get_cell(nr, nc)

            if neighbor.visited:
                continue

            if neighbor not in frontier:
                frontier.append(neighbor)

    def get_visited_neighbors(self, cell):

        visited = []

        directions = [

            (-2, 0),

            (2, 0),

            (0, -2),

            (0, 2)

        ]

        for dr, dc in directions:

            nr = cell.row + dr
            nc = cell.col + dc

            if not self.grid.is_valid(nr, nc):
                continue

            neighbor = self.grid.get_cell(nr, nc)

            if neighbor.visited:
                visited.append(neighbor)

        return visited