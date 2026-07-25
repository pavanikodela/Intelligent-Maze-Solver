from collections import deque

from maze.grid import Grid
from maze.cell import Cell


class BFS:
    """
    Breadth-First Search algorithm.
    Finds the shortest path in an unweighted maze.
    """

    def solve(self, grid: Grid, start: Cell, end: Cell):

        queue = deque()

        start.visited = True

        queue.append(start)

        while queue:

            current = queue.popleft()

            if current == end:
                return self.reconstruct_path(end)

            for neighbor in grid.get_neighbors(current):

                if neighbor.is_wall:
                    continue

                if neighbor.visited:
                    continue

                neighbor.visited = True

                neighbor.parent = current

                queue.append(neighbor)

        return []

    def reconstruct_path(self, end: Cell):

        path = []

        current = end

        while current:

            path.append(current)

            current = current.parent

        path.reverse()

        return path