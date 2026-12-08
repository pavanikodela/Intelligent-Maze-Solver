from flask import Flask, request, jsonify
from flask_cors import CORS
from maze.prim_generator import PrimMazeGenerator
from maze.generator import MazeGenerator
from utils.maze_converter import matrix_to_grid

from algorithms.bfs import BFS
from algorithms.dfs import DFS
from algorithms.dijkstra import Dijkstra
from algorithms.astar import AStar

from utils.benchmark import Benchmark

app = Flask(__name__)
CORS(app)


# -----------------------------------------
# Home Route
# -----------------------------------------

@app.route("/")
def home():
    return jsonify({
        "message": "Maze Solver Backend Running"
    })


# -----------------------------------------
# Generate Maze
# -----------------------------------------

@app.route("/generate-maze", methods=["POST"])
def generate_maze():

    data = request.json

    rows = data.get("rows", 20)
    cols = data.get("cols", 20)

    maze_algorithm = data.get("algorithm", "recursive")

    # For now all options use the same generator.
    # Later we will replace these with different algorithms.

    if maze_algorithm == "recursive":
        generator = MazeGenerator(rows, cols)

    elif maze_algorithm == "prim":
        generator = PrimMazeGenerator(rows, cols)

    

    else:
        generator = MazeGenerator(rows, cols)

    grid = generator.generate()

    maze = []

    for row in grid.grid:

        maze_row = []

        for cell in row:

            if cell.is_wall:
                maze_row.append(1)
            else:
                maze_row.append(0)

        maze.append(maze_row)

    return jsonify({
        "maze": maze
    })

# -----------------------------------------
# Solve Maze
# -----------------------------------------

@app.route("/solve", methods=["POST"])
def solve():

    data = request.json

    algorithm_name = data["algorithm"]
    maze = data["maze"]

    grid = matrix_to_grid(maze)

    start_data = data.get(
    "start",
    {
        "row": 0,
        "col": 0
    }
)

    end_data = data.get(
        "end",
        {
            "row": grid.rows - 1,
            "col": grid.cols - 1
        }
    )

    start = grid.get_cell(
        start_data["row"],
        start_data["col"]
    )

    end = grid.get_cell(
        end_data["row"],
        end_data["col"]
    )

    start.is_wall = False
    end.is_wall = False

    algorithms = {
        "bfs": BFS(),
        "dfs": DFS(),
        "dijkstra": Dijkstra(),
        "astar": AStar()
    }

    algorithm = algorithms.get(
        algorithm_name.lower()
    )

    if algorithm is None:

        return jsonify({
            "error": "Invalid Algorithm"
        }), 400

    benchmark = Benchmark()

    result = benchmark.run(
        algorithm,
        grid,
        start,
        end
    )

    return jsonify(result)


# -----------------------------------------
# Compare Algorithms
# -----------------------------------------

@app.route("/compare", methods=["POST"])
def compare():

    data = request.json

    maze = data["maze"]

    grid = matrix_to_grid(maze)

    start_data = data.get(
    "start",
    {
        "row": 0,
        "col": 0
    }
)

    end_data = data.get(
        "end",
        {
            "row": grid.rows - 1,
            "col": grid.cols - 1
        }
    )

    start = grid.get_cell(
        start_data["row"],
        start_data["col"]
    )

    end = grid.get_cell(
        end_data["row"],
        end_data["col"]
    )

    start.is_wall = False
    end.is_wall = False

    benchmark = Benchmark()

    algorithms = [
        BFS(),
        DFS(),
        Dijkstra(),
        AStar()
    ]

    results = []

    for algorithm in algorithms:

        grid.reset_visits()

        result = benchmark.run(
            algorithm,
            grid,
            start,
            end
        )

        results.append(result)

    return jsonify(results)


# -----------------------------------------
# Run Server
# -----------------------------------------

if __name__ == "__main__":
    import os

    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=False
    )