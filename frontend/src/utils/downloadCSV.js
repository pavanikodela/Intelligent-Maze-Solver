export function downloadCSV(comparison) {

    if (!comparison || comparison.length === 0) {
        alert("No comparison data available!");
        return;
    }

    const headers = [
        "Algorithm",
        "Execution Time (ms)",
        "Visited Nodes",
        "Path Length"
    ];

    const rows = comparison.map(item => [
        item.algorithm,
        item.execution_time_ms,
        item.visited_nodes,
        item.path_length
    ]);

    const csvContent = [
        headers.join(","),
        ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "maze_algorithm_results.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}