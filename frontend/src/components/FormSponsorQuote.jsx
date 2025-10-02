import { useState } from "react";
import { postJSON } from "../utils/api";

export default function FormSponsorQuote() {
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', orgType:'Sponsor', role:'' });
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState('');

  const onChange = e => setForm(f => ({...f, [e.target.name]: e.target.value}));

  async function submit(e){
    e.preventDefault();
    setErr('');
    try {
      await postJSON("/api/quotes/sponsor", form);
      setOk(true);
    } catch (e) {
      setErr(e.message);
    }
  }

  if (ok) {
    return <div className="card">Thanks! Please check your email for your secure proposal link.</div>;
  }

  return (
    <form className="card" onSubmit={submit}>
      <h3>Request a Quote (Sponsor / CRO)</h3>
      {err && <div style={{color:'red'}}>{err}</div>}
      <label>First Name</label>
      <input className="input" name="firstName" onChange={onChange} required />
      <label>Last Name</label>
      <input className="input" name="lastName" onChange={onChange} required />
      <label>Email</label>
      <input className="input" type="email" name="email" onChange={onChange} required />
      <label>Phone</label>
      <input className="input" name="phone" onChange={onChange} />
      <label>Organization Type</label>
      <select className="input" name="orgType" onChange={onChange}>
        <option>Sponsor</option>
        <option>CRO</option>
      </select>
      <label>Role/Title</label>
      <input className="input" name="role" onChange={onChange} />
      <button className="btn" type="submit">Send Link</button>
    </form>
  );
}
