import { useState } from "react";

function ControlPanel({
    onGenerateMaze,
    onSolveMaze,
    onCompareAlgorithms,
    onReset,
    appState,
    animationSpeed,
    setAnimationSpeed,
    selectionMode,
    setSelectionMode,
}) {

    const [rows, setRows] = useState(20);
    const [cols, setCols] = useState(20);
    const [algorithm, setAlgorithm] = useState("bfs");
    const [mazeAlgorithm, setMazeAlgorithm] = useState("recursive");

    return (
        <div
            style={{
                maxWidth: "900px",
                margin: "30px auto",
                backgroundColor: "#1f2937",
                color: "white",
                padding: "25px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
            }}
        >

            <h2
                style={{
                    textAlign: "center",
                    marginBottom: "25px",
                    fontSize: "28px"
                }}
            >
                🎮 Control Panel
            </h2>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: "20px",
                    marginBottom: "25px"
                }}
            >

                {/* Rows */}
                <div>
                    <label
                        style={{
                            display: "block",
                            marginBottom: "8px",
                            fontWeight: "bold"
                        }}
                    >
                        Rows
                    </label>

                    <input
                        type="number"
                        value={rows}
                        onChange={(e) => setRows(Number(e.target.value))}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "8px",
                            border: "none",
                            fontSize: "16px"
                        }}
                    />
                </div>

                {/* Columns */}
                <div>
                    <label
                        style={{
                            display: "block",
                            marginBottom: "8px",
                            fontWeight: "bold"
                        }}
                    >
                        Columns
                    </label>

                    <input
                        type="number"
                        value={cols}
                        onChange={(e) => setCols(Number(e.target.value))}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "8px",
                            border: "none",
                            fontSize: "16px"
                        }}
                    />
                </div>
                {/* Maze Generator */}

            <div>
                <label
                    style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "bold"
                    }}
                >
                    Maze Generator
                </label>

                <select
                    value={mazeAlgorithm}
                    onChange={(e) => setMazeAlgorithm(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        borderRadius: "8px",
                        border: "none",
                        fontSize: "16px"
                    }}
                >
                    <option value="recursive">
                        Recursive Backtracking
                    </option>

                    <option value="prim">
                        Prim's Algorithm
                    </option>

                   
                </select>
            </div>

                {/* Algorithm */}
                <div>
                    <label
                        style={{
                            display: "block",
                            marginBottom: "8px",
                            fontWeight: "bold"
                        }}
                    >
                        Algorithm
                    </label>

                    <select
                        value={algorithm}
                        onChange={(e) => setAlgorithm(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "8px",
                            border: "none",
                            fontSize: "16px"
                        }}
                    >
                        <option value="bfs">BFS</option>
                        <option value="dfs">DFS</option>
                        <option value="dijkstra">Dijkstra</option>
                        <option value="astar">A*</option>
                    </select>
                </div>

                {/* Animation Speed */}
                <div
                    style={{
                        gridColumn: "1 / span 3",
                        marginTop: "10px"
                    }}
                >
                    <label
                        style={{
                            display: "block",
                            marginBottom: "10px",
                            fontWeight: "bold"
                        }}
                    >
                        🐢 Animation Speed 🐇 : <b>{animationSpeed} ms</b>
                    </label>

                    <input
                        type="range"
                        min="10"
                        max="100"
                        step="10"
                        value={animationSpeed}
                        onChange={(e) =>
                            setAnimationSpeed(Number(e.target.value))
                        }
                        style={{
                            width: "100%",
                            cursor: "pointer"
                        }}
                    />
                </div>

            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "15px",
                    flexWrap: "wrap"
                }}
            >

                {/* Generate */}
                <button
                    disabled={appState !== "empty"}
                    onClick={() => onGenerateMaze(rows, cols, mazeAlgorithm)}
                    style={{
                        backgroundColor: "#2563eb",
                        color: "white",
                        padding: "12px 22px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: appState !== "empty" ? "not-allowed" : "pointer",
                        opacity: appState !== "empty" ? 0.6 : 1,
                        fontSize: "16px",
                        fontWeight: "bold"
                    }}
                >
                    Generate Maze
                </button>



                <button
                    disabled={appState !== "mazeGenerated"}
                    onClick={() => setSelectionMode("start")}
                    style={{
                        backgroundColor: "#22c55e",
                        color: "white",
                        padding: "12px 22px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: appState !== "mazeGenerated" ? "not-allowed" : "pointer",
                        opacity: appState !== "mazeGenerated" ? 0.6 : 1,
                        fontSize: "16px",
                        fontWeight: "bold"
                    }}
                >
                    {selectionMode === "start"
                        ? "Click a Cell..."
                        : "Select Start"}
                </button>

                <button
                    disabled={appState !== "mazeGenerated"}
                    onClick={() => setSelectionMode("end")}
                    style={{
                        backgroundColor: "#ef4444",
                        color: "white",
                        padding: "12px 22px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: appState !== "mazeGenerated" ? "not-allowed" : "pointer",
                        opacity: appState !== "mazeGenerated" ? 0.6 : 1,
                        fontSize: "16px",
                        fontWeight: "bold"
                    }}
                >
                    {selectionMode === "end"
                        ? "Click a Cell..."
                        : "Select End"}
                </button>
                {/* Solve */}
                <button
                    disabled={appState !== "mazeGenerated"}
                    onClick={() => onSolveMaze(algorithm)}
                    style={{
                        backgroundColor: "#16a34a",
                        color: "white",
                        padding: "12px 22px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: appState !== "mazeGenerated" ? "not-allowed" : "pointer",
                        opacity: appState !== "mazeGenerated" ? 0.6 : 1,
                        fontSize: "16px",
                        fontWeight: "bold"
                    }}
                >
                    Solve Maze
                </button>

                {/* Compare */}
                <button
                    disabled={appState !== "mazeGenerated"}
                    onClick={onCompareAlgorithms}
                    style={{
                        backgroundColor: "#9333ea",
                        color: "white",
                        padding: "12px 22px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: appState !== "mazeGenerated" ? "not-allowed" : "pointer",
                        opacity: appState !== "mazeGenerated" ? 0.6 : 1,
                        fontSize: "16px",
                        fontWeight: "bold"
                    }}
                >
                    Compare All Algorithms
                </button>

                {/* Reset */}
                <button
                    disabled={appState === "empty"}
                    onClick={onReset}
                    style={{
                        backgroundColor: appState === "empty" ? "#6b7280" : "#ef4444",
                        color: "white",
                        padding: "12px 22px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: appState === "empty" ? "not-allowed" : "pointer",
                        opacity: appState === "empty" ? 0.6 : 1,
                        fontSize: "16px",
                        fontWeight: "bold"
                    }}
                >
                    Reset
                </button>

            </div>

        </div>
    );
}

export default ControlPanel;