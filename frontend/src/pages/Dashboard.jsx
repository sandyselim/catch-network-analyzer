
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatsGrid from "../components/StatsGrid";
import UploadPanel from "../components/UploadPanel";
import AlertsSection from "../components/AlertsSection";

function Dashboard() {
    return (
        <div className="app-container">

            <Sidebar />

            <main className="main-content">

                <Header />

                <section className="welcome-section">
                    <div>
                        <p className="eyebrow">
                            NETWORK INTELLIGENCE PLATFORM
                        </p>

                        <h2>Catch Every Signal.</h2>

                        <p>
                            Analyze network traffic, identify unusual
                            patterns, and gain meaningful security insights.
                        </p>
                    </div>
                </section>

                <StatsGrid />

                <UploadPanel />

                <AlertsSection />

            </main>

        </div>
    );
}

export default Dashboard;
