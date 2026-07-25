from .cell import Cell


class Grid:

    def __init__(self, rows, cols):

        self.rows = rows
        self.cols = cols

        self.grid = [
            [
                Cell(r, c)
                for c in range(cols)
            ]
            for r in range(rows)
        ]

    def get_cell(self, row, col):

        return self.grid[row][col]

    def is_valid(self, row, col):

        return (
            0 <= row < self.rows
            and
            0 <= col < self.cols
        )

    def reset_visits(self):

        for row in self.grid:

            for cell in row:

                cell.visited = False
                cell.parent = None

    def get_neighbors(self, cell):

        directions = [

            (-1, 0),

            (1, 0),

            (0, -1),

            (0, 1)

        ]

        neighbors = []

        for dr, dc in directions:

            nr = cell.row + dr
            nc = cell.col + dc

            if self.is_valid(nr, nc):

                neighbors.append(
                    self.get_cell(nr, nc)
                )

        return neighbors