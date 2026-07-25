import random

from .grid import Grid


class MazeGenerator:

    def __init__(self, rows, cols):

        # Convert requested size to odd dimensions
        self.rows = rows * 2 - 1
        self.cols = cols * 2 - 1

        self.grid = Grid(self.rows, self.cols)

        # Initially every cell is a wall
        for row in self.grid.grid:
            for cell in row:
                cell.is_wall = True

    def generate(self):

        start = self.grid.get_cell(0, 0)

        self._carve(start)

        self.grid.reset_visits()

        return self.grid

    def _carve(self, current):

        current.visited = True

        current.is_wall = False

        directions = [

            (-2, 0),

            (2, 0),

            (0, -2),

            (0, 2)

        ]

        random.shuffle(directions)

        for dr, dc in directions:

            nr = current.row + dr
            nc = current.col + dc

            if not self.grid.is_valid(nr, nc):
                continue

            neighbor = self.grid.get_cell(nr, nc)

            if neighbor.visited:
                continue

            # Remove wall between current and neighbor

            wall_row = current.row + dr // 2
            wall_col = current.col + dc // 2

            wall = self.grid.get_cell(wall_row, wall_col)

            wall.is_wall = False

            self._carve(neighbor)