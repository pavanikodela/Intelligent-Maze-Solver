from maze.grid import Grid
from maze.cell import Cell


class DFS:
    """
    Depth-First Search algorithm.
    """

    def solve(self, grid: Grid, start: Cell, end: Cell):

        stack = []

        start.visited = True

        stack.append(start)

        while stack:

            current = stack.pop()

            if current == end:
                return self.reconstruct_path(end)

            for neighbor in reversed(grid.get_neighbors(current)):

                if neighbor.is_wall:
                    continue

                if neighbor.visited:
                    continue

                neighbor.visited = True

                neighbor.parent = current

                stack.append(neighbor)

        return []

    def reconstruct_path(self, end: Cell):

        path = []

        current = end

        while current:

            path.append(current)

            current = current.parent

        path.reverse()

        return path