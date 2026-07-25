from maze.grid import Grid
from maze.cell import Cell


def prepare_grid(grid: Grid):
    """
    Clears previous traversal state before
    running a search algorithm.
    """

    grid.reset_visits()


def reconstruct_path(end: Cell):
    """
    Builds the path by following parent pointers
    from the destination back to the start.
    """

    path = []

    current = end

    while current:

        path.append(current)

        current = current.parent

    path.reverse()

    return path