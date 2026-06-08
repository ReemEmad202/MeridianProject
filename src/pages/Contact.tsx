import InquiryForm from "../components/InquiryForm";

export default function Contact() {
  return (
    <section className="section page-top split-page">
      <div>
        <p className="eyebrow">Contact</p>
        <h1>Tell us where you want the search to go.</h1>
        <p>Send a general inquiry and a Meridian advisor will route your request to the right specialist.</p>
        <div className="contact-lines">
          <span>hello@meridian-estate.com</span>
          <span>+1 (212) 555-0128</span>
          <span>155 Chambers Street, New York, NY</span>
        </div>
      </div>
      <div className="side-panel">
        <h2>Start an inquiry</h2>
        <InquiryForm />
      </div>
    </section>
  );
}
