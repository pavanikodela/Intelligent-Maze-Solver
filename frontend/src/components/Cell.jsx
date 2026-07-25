function Cell({
    type,
    row,
    col,
    isWall,
    selectionMode,
    onCellClick
}) {

    let color = "white";

    switch (type) {

        case "wall":
            color = "black";
            break;

        case "path":
            color = "white";
            break;

        case "visited":
            color = "deepskyblue";
            break;

        case "solution":
            color = "gold";
            break;

        case "start":
            color = "limegreen";
            break;

        case "end":
            color = "red";
            break;

        default:
            color = "white";
    }

    function handleClick() {

        if (isWall) {
            return;
        }

        if (!selectionMode) {
            return;
        }

        onCellClick(row, col);
    }

    return (
        <div
            onClick={handleClick}
            style={{
                width: "12px",
                height: "12px",
                backgroundColor: color,
                border: "1px solid #ddd",
                boxSizing: "border-box",
                cursor: selectionMode ? "pointer" : "default"
            }}
        />
    );
}

export default Cell;