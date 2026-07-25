import { useState, useRef } from "react";

import Navbar from "./components/Navbar";
import ControlPanel from "./components/ControlPanel";
import MazeGrid from "./components/MazeGrid";
import PerformanceChart from "./components/PerformanceChart";
import api from "./services/api";
import { downloadCSV } from "./utils/downloadCSV";

function App() {
    
    const [animationSpeed, setAnimationSpeed] = useState(50);
    const [maze, setMaze] = useState([]);
    const [path, setPath] = useState([]);
    const [visited, setVisited] = useState([]);
    const [stats, setStats] = useState(null);
    const [comparison, setComparison] = useState([]);
    const [appState, setAppState] = useState("empty");
    const [statusMessage, setStatusMessage] = useState("🟢 Ready");
    const [loading, setLoading] = useState(false);
    const animationCancelled = useRef(false);
    const [startPosition, setStartPosition] = useState({
        row: 0,
        col: 0
    });

    const [endPosition, setEndPosition] = useState({
        row: 19,
        col: 19
    });

const [selectionMode, setSelectionMode] = useState(null);
    

    async function generateMaze(rows, cols, mazeAlgorithm) {

    setLoading(true);
    setStatusMessage("🔄 Generating Maze...");

    try {

        const response = await api.post(
            "/generate-maze",
            {
                rows,
                cols,
                algorithm: mazeAlgorithm,
            }
        );

        setMaze(response.data.maze);
        setStartPosition({
            row: 0,
            col: 0
        });

        setEndPosition({
            row: rows - 1,
            col: cols - 1
        });

        setVisited([]);
        setPath([]);
        setStats(null);
        setComparison([]);

        setAppState("mazeGenerated");
        setStatusMessage("🟢 Maze Generated");

    } catch (error) {

        console.error(error);
        setStatusMessage("❌ Failed to Generate Maze");

    } finally {

        setLoading(false);

        // Remove this if you no longer use isGenerating
        // setIsGenerating(false);

    }

}

    async function solveMaze(algorithm) {

    try {

        setAppState("solving");

        setStatusMessage(`🧠 Solving using ${algorithm.toUpperCase()}...`);

        setVisited([]);

        setPath([]);

        setComparison([]);

        animationCancelled.current = false;

        const response = await api.post(
            "/solve",
            {
                algorithm,
                maze,
                start: startPosition,
                end: endPosition
            }
        );

        const visitedCells = response.data.visited || [];

        const fullPath = response.data.path || [];

        setStats({
            algorithm: response.data.algorithm,
            executionTime: response.data.execution_time_ms,
            visitedNodes: response.data.visited_nodes,
            pathLength: response.data.path_length
        });

        // ----------------------------
        // Animate Visited Nodes
        // ----------------------------

        for (let i = 0; i < visitedCells.length; i++) {

            if (animationCancelled.current) return;

            await new Promise(resolve =>
                setTimeout(resolve, animationSpeed)
            );

            if (animationCancelled.current) return;

            setVisited(prev => [...prev, visitedCells[i]]);
        }

        // Small pause before showing path

        await new Promise(resolve =>
            setTimeout(resolve, 250)
        );

        // ----------------------------
        // Animate Final Path
        // ----------------------------

        for (let i = 0; i < fullPath.length; i++) {

            if (animationCancelled.current) return;

            await new Promise(resolve =>
                setTimeout(resolve, animationSpeed)
            );

            if (animationCancelled.current) return;

            setPath(prev => [...prev, fullPath[i]]);
        }

        setStatusMessage(
            `✅ ${algorithm.toUpperCase()} Completed`
        );

        setAppState("mazeGenerated");

    }
    catch (error) {

        console.error(error);

        setStatusMessage("❌ Failed to Solve Maze");

        setAppState("mazeGenerated");

    }

}

    async function compareAlgorithms() {

    setLoading(true);
    setStatusMessage("📊 Comparing All Algorithms...");

    try {

        const response = await api.post(
            "/compare",
            {
                maze,
                start: startPosition,
                end: endPosition
            }
        );

        setStats(null);
        setComparison(response.data);

        setStatusMessage("✅ Comparison Completed");
        setLoading(false);

    } catch (error) {

        console.error(error);

        setStatusMessage("❌ Comparison Failed");
        setLoading(false);

    }

}
    function resetVisualization() {
        animationCancelled.current = true;

        setVisited([]);
        setPath([]);
        setStats(null);
        setComparison([]);

        setMaze([]);

        setAppState("empty");
        setStatusMessage("🟢 Ready");
        setLoading(false);

        animationCancelled.current = false;
}
    function handleCellClick(row, col) {

    if (selectionMode === "start") {

        setStartPosition({
            row,
            col
        });

        setSelectionMode(null);
    }

    else if (selectionMode === "end") {

        setEndPosition({
            row,
            col
        });

        setSelectionMode(null);
    }

}
  return (
    <>

        {loading && (
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0,0,0,0.6)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 9999
                }}
            >
                <div
                    style={{
                        backgroundColor: "#1f2937",
                        padding: "35px",
                        borderRadius: "15px",
                        textAlign: "center",
                        color: "white",
                        boxShadow: "0 0 20px rgba(0,0,0,0.5)"
                    }}
                >
                    <div
                        style={{
                            fontSize: "50px",
                            marginBottom: "15px"
                        }}
                    >
                        🔄
                    </div>

                    <h2>Loading...</h2>
                    <p>Please wait...</p>

                </div>
            </div>
        )}

        <Navbar />

        <ControlPanel
            onGenerateMaze={generateMaze}
            onSolveMaze={solveMaze}
            onCompareAlgorithms={compareAlgorithms}
            onReset={resetVisualization}
            animationSpeed={animationSpeed}
            setAnimationSpeed={setAnimationSpeed}
            appState={appState}
            selectionMode={selectionMode}
            setSelectionMode={setSelectionMode}
        />

        <div
            style={{
                textAlign: "center",
                margin: "20px 0",
                fontSize: "22px",
                fontWeight: "bold",
                color: "#2563eb"
            }}
        >
            {statusMessage}
        </div>

        <div
            style={{
                display: "flex",
                gap: "25px",
                padding: "20px",
                alignItems: "flex-start"
            }}
        >

            {/* LEFT SIDE */}

            <div
                style={{
                    flex: 2
                }}
            >

                <p className="text-white text-center mb-4">
                    Maze Rows : {maze.length}
                </p>

                <MazeGrid
                    maze={maze}
                    path={path}
                    visited={visited}
                    startPosition={startPosition}
                    endPosition={endPosition}
                    selectionMode={selectionMode}
                    onCellClick={handleCellClick}
                />
                {/* Legend */}

                <div
                    style={{
                        marginTop: "20px",
                        background: "#1f2937",
                        color: "white",
                        padding: "15px",
                        borderRadius: "10px"
                    }}
                >

                    <h3>Legend</h3>

                    <p>🟢 Start</p>
                    <p>🔴 End</p>
                    <p>⚫ Wall</p>
                    <p>⚪ Empty Cell</p>
                    <p>🔵 Visited Cell</p>
                    <p>🟨 Shortest Path</p>

                </div>

            </div>

            {/* RIGHT SIDE */}

            <div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px"
                }}
            >

                {/* Statistics Panel */}

                {stats && (

                    <div
                        style={{
                            padding: "20px",
                            backgroundColor: "#1f2937",
                            color: "white",
                            borderRadius: "10px",
                            border: "2px solid #3b82f6"
                        }}
                    >

                        <h2>📊 Algorithm Statistics</h2>

                        <p>
                            <strong>Algorithm:</strong> {stats.algorithm}
                        </p>

                        <p>
                            <strong>Execution Time:</strong> {stats.executionTime} ms
                        </p>

                        <p>
                            <strong>Visited Nodes:</strong> {stats.visitedNodes}
                        </p>

                        <p>
                            <strong>Path Length:</strong> {stats.pathLength}
                        </p>

                    </div>

                )}

                {/* Comparison Table */}

                {comparison.length > 0 && (

                    <div
                        style={{
                            padding: "20px",
                            backgroundColor: "#1f2937",
                            color: "white",
                            borderRadius: "10px",
                            border: "2px solid #3b82f6"
                        }}
                    >

                        <h2>📈 Compare Algorithms</h2>

                        <button
                            onClick={() => downloadCSV(comparison)}
                            style={{
                                backgroundColor: "#3b82f6",
                                color: "white",
                                border: "none",
                                padding: "10px 20px",
                                borderRadius: "5px",
                                cursor: "pointer",
                                marginBottom: "20px"
                            }}
                        >
                            Download CSV
                        </button>

                        <table
                            style={{
                                width: "100%",
                                borderCollapse: "collapse",
                                textAlign: "center"
                            }}
                        >

                            <thead>

                                <tr
                                    style={{
                                        borderBottom: "1px solid gray"
                                    }}
                                >

                                    <th style={{ padding: "10px" }}>Algorithm</th>
                                    <th style={{ padding: "10px" }}>Time (ms)</th>
                                    <th style={{ padding: "10px" }}>Visited Nodes</th>
                                    <th style={{ padding: "10px" }}>Path Length</th>

                                </tr>

                            </thead>

                            <tbody>

                                {comparison.map((item, index) => (

                                    <tr
                                        key={index}
                                        style={{
                                            borderBottom: "1px solid #374151"
                                        }}
                                    >

                                        <td style={{ padding: "10px" }}>
                                            {item.algorithm}
                                        </td>

                                        <td style={{ padding: "10px" }}>
                                            {item.execution_time_ms}
                                        </td>

                                        <td style={{ padding: "10px" }}>
                                            {item.visited_nodes}
                                        </td>

                                        <td style={{ padding: "10px" }}>
                                            {item.path_length}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

                <PerformanceChart comparison={comparison} />

            </div>

        </div>

    </>
);

}

export default App;
                