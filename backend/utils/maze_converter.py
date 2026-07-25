from maze.grid import Grid


def matrix_to_grid(matrix):
    """
    Converts a 0/1 maze matrix received from React
    back into a Grid object.
    """

    rows = len(matrix)
    cols = len(matrix[0])

    grid = Grid(rows, cols)

    for r in range(rows):
        for c in range(cols):

            cell = grid.get_cell(r, c)

            cell.is_wall = matrix[r][c] == 1

    return grid