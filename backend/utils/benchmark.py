import time

from utils.helpers import prepare_grid


class Benchmark:
    """
    Runs a pathfinding algorithm and collects
    performance statistics.
    """

    def run(self, algorithm, grid, start, end):
        """
        Executes an algorithm and returns
        benchmark statistics.
        """

        prepare_grid(grid)

        start_time = time.perf_counter()

        path = algorithm.solve(grid, start, end)

        end_time = time.perf_counter()

        execution_time = (end_time - start_time) * 1000

        visited_nodes = []

        for row in grid.grid:
            for cell in row:
                if cell.visited:
                    visited_nodes.append({
                        "row": cell.row,
                        "col": cell.col
                    })

        path_length = len(path)

        return {
            "algorithm": algorithm.__class__.__name__,
            "execution_time_ms": round(execution_time, 3),
            "visited_nodes": len(visited_nodes),
            "visited": visited_nodes,
            "path_length": path_length,
            "path": [
                {
                    "row": cell.row,
                    "col": cell.col
                }
                for cell in path
            ]
        }

    def count_visited_nodes(self, grid):
        """
        Counts how many cells were explored
        during the search.
        """

        count = 0

        for row in grid.grid:
            for cell in row:
                if cell.visited:
                    count += 1

        return count