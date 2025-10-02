import MeetingRequest from "../components/MeetingRequest";

export default function SponsorProposal() {
  return (
    <>
      <h1>Sponsor Recruitment Proposal</h1>
      <div className="card">
        <h3>Pricing Snapshot</h3>
        <p>Single study fixed fee: $9,900</p>
        <p>Each additional study of identical scope: $7,500</p>
        <p>Overages (with approval): Outreach $45/hr, Nurse $60/hr</p>
      </div>
      <MeetingRequest path="/sponsor/proposal" />
    </>
  );
}
