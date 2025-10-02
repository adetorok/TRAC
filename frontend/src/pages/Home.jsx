import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <h1>TRACS — Trial Recruitment and Clinical Services</h1>
      <p>Your one-stop partner for compliant, effective clinical trial recruitment.</p>
      <div className="card">
        <h3>Our Difference</h3>
        <ul>
          <li>IRB-ready bilingual materials</li>
          <li>Community outreach and nurse-led pre-screening</li>
          <li>Transparent reporting & compliance</li>
        </ul>
      </div>
      <div className="card">
        <h3>Get Started</h3>
        <p><Link className="btn" to="/sponsor">I’m a Sponsor / CRO</Link></p>
        <p><Link className="btn" to="/site">I’m a Site / Vendor</Link></p>
        <p><Link to="/about">Learn more About Us</Link></p>
      </div>
    </>
  );
}
