import "./Contact.css";

function Contact() {
  return (
    <div className="contact">
      <h1> We strive to provide an excellent product</h1>
      <h3> Fill out form below to contact us </h3>

      <div className="form">
        <div>
          <label className="form-label">Enter Name</label>
          <input type="text" className="form-control" />
        </div>

        <div>
          <label className="form-label">Enter Email</label>
          <input type="text" className="form-control" />

          <div>
            <label className="form-label">Enter Message</label>
            <textarea className="form-control" rows={3}></textarea>
          </div>

          <div className="controls">
            <button className="btn btn-outline-dark">Send Message</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
