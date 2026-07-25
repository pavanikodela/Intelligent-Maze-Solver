import heapq
import itertools

from maze.grid import Grid
from maze.cell import Cell


class AStar:
    """
    A* Search Algorithm.
    """

    def heuristic(self, current: Cell, goal: Cell):

        return (
            abs(current.row - goal.row) +
            abs(current.col - goal.col)
        )

    def solve(self, grid: Grid, start: Cell, end: Cell):

        g_score = {}

        for row in grid.grid:
            for cell in row:
                g_score[cell] = float("inf")

        g_score[start] = 0

        counter = itertools.count()

        priority_queue = []

        heapq.heappush(
            priority_queue,
            (
                self.heuristic(start, end),
                next(counter),
                start
            )
        )

        while priority_queue:

            _, _, current = heapq.heappop(priority_queue)

            if current.visited:
                continue

            current.visited = True

            if current == end:
                return self.reconstruct_path(end)

            for neighbor in grid.get_neighbors(current):

                if neighbor.is_wall:
                    continue

                tentative_g = g_score[current] + 1

                if tentative_g < g_score[neighbor]:

                    g_score[neighbor] = tentative_g

                    neighbor.parent = current

                    f_score = (
                        tentative_g +
                        self.heuristic(neighbor, end)
                    )

                    heapq.heappush(
                        priority_queue,
                        (
                            f_score,
                            next(counter),
                            neighbor
                        )
                    )

        return []

    def reconstruct_path(self, end: Cell):

        path = []

        current = end

        while current:

            path.append(current)

            current = current.parent

        path.reverse()

        return path