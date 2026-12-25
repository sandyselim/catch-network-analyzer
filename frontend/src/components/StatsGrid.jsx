
const statistics = [
    {
        title: "Total Packets",
        value: "--",
        description: "Awaiting analysis",
    },
    {
        title: "Active Connections",
        value: "--",
        description: "Awaiting analysis",
    },
    {
        title: "Security Alerts",
        value: "--",
        description: "Awaiting analysis",
    },
    {
        title: "Data Analyzed",
        value: "--",
        description: "Awaiting analysis",
    },
];

function StatsGrid() {
    return (
        <section className="stats-grid">

            {statistics.map((stat) => (
                <article className="stat-card" key={stat.title}>

                    <p>{stat.title}</p>

                    <h3>{stat.value}</h3>

                    <span>{stat.description}</span>

                </article>
            ))}

        </section>
    );
}

export default StatsGrid;
