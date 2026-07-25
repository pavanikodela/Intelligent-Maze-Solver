import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

function PerformanceChart({ comparison }) {

    if (!comparison || comparison.length === 0) {
        return null;
    }

    return (
        <div
            style={{
                width: "100%",
                height: "400px",
                marginTop: "30px",
                padding: "20px",
                borderRadius: "10px",
                backgroundColor: "#ffffff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
        >
           <h2
    style={{
        textAlign: "center",
        marginBottom: "20px",
        color: "#1f2937",
        fontWeight: "bold",
    }}
>
    Algorithm Performance Dashboard
</h2>

<h3 style={{ textAlign: "center" }}>
    Execution Time Comparison
</h3>

<div style={{ width: "100%", height: "300px" }}>
    <ResponsiveContainer width="100%" height="100%">
        <BarChart
            data={comparison}
            margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 30,
            }}
        >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="algorithm" />
            <YAxis />
            <Tooltip />
            <Bar
                dataKey="execution_time_ms"
                fill="#2563eb"
                radius={[8, 8, 0, 0]}
            />
        </BarChart>
    </ResponsiveContainer>
</div>

<h3
    style={{
        textAlign: "center",
        marginTop: "40px",
    }}
>
    Visited Nodes Comparison
</h3>

            <div style={{ width: "100%", height: "300px" }}>
    <ResponsiveContainer width="100%" height="100%">
        <BarChart
            data={comparison}
            margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 30,
            }}
        >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="algorithm" />
            <YAxis />
            <Tooltip />
            <Bar
                dataKey="visited_nodes"
                fill="#16a34a"
                radius={[8, 8, 0, 0]}
            />
        </BarChart>
    </ResponsiveContainer>
</div>
        </div>
    );
}

export default PerformanceChart;