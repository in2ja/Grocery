function Contact() {
  function handleSubmit(e) {
    e.preventDefault();

    alert(
      "🎉 Thank you!\n\nYour enquiry has been received successfully.\nOur support team will contact you soon."
    );
  }

  return (
    <section className="contact-page">
      <h1>Contact Us</h1>

      <form className="contact-box" onSubmit={handleSubmit}>
        <h2>
          Contact <span>Us</span>
        </h2>

        <p>Let's get in touch!</p>

        <input type="text" placeholder="Name" required />

        <input type="email" placeholder="Email" required />
          <input type="text" placeholder="Enter your Query" required />

        <textarea
          placeholder="Contact"
          rows="5"
          required
        ></textarea>

        <label className="check-box">
          <input type="checkbox" />
          I would like to receive newsletter
        </label>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default Contact;