"use client";
import React, { useState } from "react";
import Link from "next/link";

const EmailSection = () => {
  // idle, sending, sent or failed
  const [status, setStatus] = useState("idle");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };
    const JSONdata = JSON.stringify(data);
    const endpoint = "/api/send";

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSONdata,
    };

    setStatus("sending");
    try {
      const response = await fetch(endpoint, options);
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };
  return (
    <section className="contact" id="contact">
      <div className="container contact__grid">
        <div className="contact__head">
          <h2>Contact</h2>
          <p className="lead contact__lead">
            My inbox is always open, whether it&apos;s about a role, a project or Nepal Script.
          </p>
          <a href="mailto:ryaashakya@gmail.com" className="contact__mail">
            ryaashakya@gmail.com
          </a>
          <ul className="socials">
            <li>
              <Link href="https://github.com/Aryashakya" className="social">
                <span className="social__icon social__icon--github" aria-hidden="true"></span>
                GitHub
              </Link>
            </li>
            <li>
              <Link href="https://www.linkedin.com/in/aryashakya/" className="social">
                <span className="social__icon social__icon--linkedin" aria-hidden="true"></span>
                LinkedIn
              </Link>
            </li>
          </ul>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email" className="field__label">
              Your email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="field__input"
            />
          </div>
          <div className="field">
            <label htmlFor="subject" className="field__label">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              id="subject"
              required
              className="field__input"
            />
          </div>
          <div className="field">
            <label htmlFor="message" className="field__label">
              Message
            </label>
            <textarea
              name="message"
              id="message"
              rows={5}
              className="field__input field__input--area"
              placeholder="Leave a message"
            ></textarea>
          </div>
          <button type="submit" className="btn btn--primary btn--wide" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>
          <p className={`form__status${status === "failed" ? " form__status--error" : ""}`} aria-live="polite">
            {status === "sent" ? "Email sent successfully!" : ""}
            {status === "failed" ? "The message didn't send. You can email me at ryaashakya@gmail.com instead." : ""}
          </p>
        </form>
      </div>
    </section>
  );
};

export default EmailSection;
