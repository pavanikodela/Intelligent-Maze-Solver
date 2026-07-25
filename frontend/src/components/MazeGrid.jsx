import Cell from "./Cell";

function MazeGrid({
    maze,
    path,
    visited,
    startPosition,
    endPosition,
    selectionMode,
    onCellClick
}) {

    if (!maze || maze.length === 0) {
        return null;
    }

    return (
        <div
            style={{
                marginTop: "20px",
                display: "inline-block",
                border: "3px solid yellow"
            }}
        >
            {maze.map((row, rowIndex) => (

                <div
                    key={rowIndex}
                    style={{
                        display: "flex"
                    }}
                >

                    {row.map((cell, colIndex) => {

                        const isStart =
                            startPosition &&
                            startPosition.row === rowIndex &&
                            startPosition.col === colIndex;

                        const isEnd =
                            endPosition &&
                            endPosition.row === rowIndex &&
                            endPosition.col === colIndex;

                        const isVisited = visited.some(
                            (v) =>
                                v.row === rowIndex &&
                                v.col === colIndex
                        );

                        const isPath = path.some(
                            (p) =>
                                p.row === rowIndex &&
                                p.col === colIndex
                        );

                        let type = "path";

                        if (cell === 1) {
                            type = "wall";
                        }

                        if (isVisited) {
                            type = "visited";
                        }

                        if (isPath) {
                            type = "solution";
                        }

                        if (isStart) {
                            type = "start";
                        }

                        if (isEnd) {
                            type = "end";
                        }

                        return (
                            <Cell
                                key={`${rowIndex}-${colIndex}`}
                                type={type}
                                row={rowIndex}
                                col={colIndex}
                                isWall={cell === 1}
                                selectionMode={selectionMode}
                                onCellClick={onCellClick}
                            />
                        );

                    })}

                </div>

            ))}
        </div>
    );
}

export default MazeGrid;