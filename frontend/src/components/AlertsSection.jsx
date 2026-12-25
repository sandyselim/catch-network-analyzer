
function AlertsSection() {
    return (
        <section className="alerts-section">

            <div className="section-heading">

                <div>
                    <p className="eyebrow">MONITORING</p>
                    <h2>Recent Security Alerts</h2>
                </div>

                <a href="#" className="view-all">
                    View all
                </a>

            </div>

            <div className="empty-state">

                <h3>No alerts yet</h3>

                <p>
                    Upload a network capture to discover
                    potential security concerns.
                </p>

            </div>

        </section>
    );
}

export default AlertsSection;
