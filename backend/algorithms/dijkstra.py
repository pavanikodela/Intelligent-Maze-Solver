import heapq

from maze.grid import Grid
from maze.cell import Cell


class Dijkstra:
    """
    Dijkstra's shortest path algorithm.
    """

    def solve(self, grid: Grid, start: Cell, end: Cell):

        distances = {}

        for row in grid.grid:
            for cell in row:
                distances[cell] = float("inf")

        distances[start] = 0

        priority_queue = []

        counter = 0

        heapq.heappush(priority_queue, (0, counter, start))

        while priority_queue:

            current_distance, _, current = heapq.heappop(priority_queue)

            if current.visited:
                continue

            current.visited = True

            if current == end:
                return self.reconstruct_path(end)

            for neighbor in grid.get_neighbors(current):

                if neighbor.is_wall:
                    continue

                new_distance = current_distance + 1

                if new_distance < distances[neighbor]:

                    distances[neighbor] = new_distance

                    neighbor.parent = current

                    counter += 1

                    heapq.heappush(
                        priority_queue,
                        (new_distance, counter, neighbor)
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