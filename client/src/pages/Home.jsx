import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import FeatureTour from "../components/FeatureTour";

const factors = [
    ["Quality", 40, "The platform rating blends with patient ratings as more reviews arrive. At 20 reviews, the patient average receives the full weight."],
    ["Price", 35, "Prices are compared within your shortlist. The lowest cost index earns the full 35 points."],
    ["Service coverage", 15, "Hospitals earn points for the range of available services relative to the other hospitals in your comparison."],
    ["Review evidence", 10, "Each review adds half a point to the evidence score, up to 10 points for 20 reviews."]
];

export default function Home() {
    const [selected, setSelected] = useState(0);
    const [label, points, detail] = factors[selected];
    return <div className="care-home">
        <header><Link to="/" className="care-brand"><span aria-hidden="true">✚</span> MediCompare</Link>
            <nav><a href="#journey">How it works</a><Link to="/login">Sign in ↗</Link></nav>
        </header>
        <main>
            <section className="care-hero">
                <div><p className="care-kicker">Hospital comparison & booking</p>
                    <h1>Find care with<br/><em>clarity.</em></h1>
                    <p className="care-intro">Compare hospital prices, services and patient reviews across South India. See what shapes each score before choosing an appointment.</p>
                    <div className="care-actions"><Link to="/hospitals">Explore hospitals →</Link><a href="#journey">How it works ↓</a></div>
                </div>
                <section className="care-panel" aria-label="Interactive scoring model">
                    <h2>Inside the hospital score</h2>
                    <div className="care-meter" aria-hidden="true">{factors.map(([name, value], i) => <i key={name} style={{flex:value, opacity:selected === i ? 1 : 0.25}} />)}</div>
                    <div className="care-factor" aria-live="polite"><strong>{points}<small> / 100 pts</small></strong><h3>{label}</h3><p>{detail}</p></div>
                    <div className="care-options">{factors.map(([name], i) => <button key={name} aria-pressed={selected === i} onClick={() => setSelected(i)}>{name}</button>)}</div>
                </section>
            </section>
            <FeatureTour />
        </main>
    </div>;
}
