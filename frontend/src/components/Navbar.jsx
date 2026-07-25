import React from "react";

function Navbar() {
    return (
        <nav className="bg-blue-700 text-white shadow-md p-4">
            <h1 className="text-3xl font-bold">
                Intelligent Maze Solver
            </h1>

            <p className="text-sm mt-1">
                BFS • DFS • Dijkstra • A*
            </p>
        </nav>
    );
}

export default Navbar;