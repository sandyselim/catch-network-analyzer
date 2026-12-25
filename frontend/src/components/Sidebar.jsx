
function Sidebar() {
    const navigationItems = [
        { label: "Overview", active: true },
        { label: "Analyze Capture", active: false },
        { label: "Security Alerts", active: false },
        { label: "Network Insights", active: false },
        { label: "Reports", active: false },
    ];

    return (
        <aside className="sidebar">

            <div className="brand">
                <h2>
                    <span>CAT</span>CH
                </h2>
                <p>NETWORK INTELLIGENCE</p>
            </div>

            <nav className="navigation">

                <p className="nav-label">WORKSPACE</p>

                {navigationItems.map((item) => (
                    <a
                        href="#"
                        key={item.label}
                        className={`nav-link ${item.active ? "active" : ""}`}
                    >
                        {item.label}
                    </a>
                ))}

                <p className="nav-label settings-label">
                    PREFERENCES
                </p>

                <a href="#" className="nav-link">
                    Settings
                </a>

            </nav>

            <div className="sidebar-footer">
                <span className="status-dot"></span>
                Offline Analysis Mode
            </div>

        </aside>
    );
}

export default Sidebar;
