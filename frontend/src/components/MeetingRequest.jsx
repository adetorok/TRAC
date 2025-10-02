import { useState } from "react";
import { postJSON } from "../utils/api";

export default function MeetingRequest({ path }) {
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', date:'', time:'' });
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState('');

  const onChange = e => setForm(f => ({...f, [e.target.name]: e.target.value}));

  async function submit(e){
    e.preventDefault();
    setErr('');
    try {
      await postJSON("/api/meetings", { ...form, path });
      setOk(true);
    } catch (e) {
      setErr(e.message);
    }
  }

  if (ok) return <div className="card">Thanks! Our team will contact you to confirm the meeting.</div>;

  return (
    <form className="card" onSubmit={submit}>
      <h3>Request a Meeting</h3>
      {err && <div style={{color:'red'}}>{err}</div>}
      <label>First Name</label>
      <input className="input" name="firstName" onChange={onChange} required />
      <label>Last Name</label>
      <input className="input" name="lastName" onChange={onChange} required />
      <label>Email</label>
      <input className="input" type="email" name="email" onChange={onChange} required />
      <label>Phone</label>
      <input className="input" name="phone" onChange={onChange} />
      <label>Preferred Date</label>
      <input className="input" type="date" name="date" onChange={onChange} required />
      <label>Preferred Time</label>
      <input className="input" type="time" name="time" onChange={onChange} required />
      <button className="btn" type="submit">Submit</button>
    </form>
  );
}
