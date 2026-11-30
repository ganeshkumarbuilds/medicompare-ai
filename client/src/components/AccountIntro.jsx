import { Link } from "react-router-dom";

export default function AccountIntro() {
    return <aside className="account-intro">
        <Link to="/" className="account-brand"><span aria-hidden="true">✚</span> MediCompare</Link>
        <div><p className="account-title">Your next visit,<br/><em>in focus.</em></p>
            <p>Compare hospitals, choose a service and follow your appointment from request to approval.</p>
        </div>
    </aside>;
}
