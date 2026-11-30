import { Link } from "react-router-dom";

const chapters = [
    {
        title: "Find care close to home",
        description: "Start with a service, a city or a point on the map.",
        features: [
            ["Hospital directory", "Filter hospitals and explore their services, prices and photos.", "/hospitals"],
            ["Nearby hospitals & directions", "Locate hospitals on the map and plan the route from your location.", "/map"],
            ["Patient reviews & favourites", "Read patient feedback, add your own review and save hospitals you want to revisit.", "/hospitals"]
        ]
    },
    {
        title: "Understand your shortlist",
        description: "Look at the numbers, then explore the reasons behind them.",
        features: [
            ["Side-by-side comparison", "Compare prices, ratings and available services with a score out of 100 and a verdict grounded in the comparison.", "/compare"],
            ["Personalised recommendations", "Enter your preferences to find hospitals that match what matters to you.", "/recommendations"],
            ["AI assistant", "Ask follow-up questions as you explore your hospital options.", "/ai-chat"]
        ]
    },
    {
        title: "From an open slot to a visit",
        description: "Choose an appointment and keep track of the hospital’s response.",
        features: [
            ["Appointment booking", "Select a hospital, service and date to see available times before requesting a slot.", "/booking"],
            ["Booking status & notifications", "Follow pending requests, see the hospital’s decision and check appointment updates.", "/bookings"],
            ["Your profile", "Review and update the account details associated with your visits.", "/profile"]
        ]
    }
];

export default function FeatureTour() {
    return <>
        <section id="journey" className="feature-tour" aria-label="Platform features">
            {chapters.map(({ title, description, features }) => <section className="feature-chapter" key={title}>
                <div><h2>{title}</h2><p>{description}</p></div>
                <div className="feature-links">{features.map(([name, copy, path]) =>
                    <Link key={name} to={path}><h3>{name}<span aria-hidden="true">↗</span></h3><p>{copy}</p></Link>
                )}</div>
            </section>)}
        </section>
        <section className="team-panel"><div><p className="care-kicker">For hospital teams</p><h2>Manage the other side of the visit.</h2></div>
            <div><p>Use the admin dashboard to maintain hospital listings and photos, update service pricing and availability, and approve or reject appointment requests.</p><Link to="/admin/login">Hospital team sign-in →</Link></div>
        </section>
        <footer className="care-footer"><div><h2>Ready to plan your visit?</h2><p>Create an account to start your shortlist.</p></div>
            <div className="care-actions"><Link to="/register">Create account →</Link><Link to="/login">Sign in</Link></div></footer>
    </>;
}
