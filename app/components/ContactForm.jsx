"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const toEmail = "info@eferata.com";

export default function ContactForm() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: "error", message: "The email form is not configured yet. Please try again shortly." });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const templateParams = {
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      to_email: toEmail,
      to_name: "Eferata Import Export",
      reply_to: formData.get("email"),
    };

    setIsSending(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      form.reset();
      setStatus({
        type: "success",
        message: "Your inquiry has been received. Our export team will review your requirements and respond as soon as possible.",
      });
    } catch (error) {
      const details = error?.text || error?.message || (error?.status ? `EmailJS error ${error.status}` : "");
      setStatus({ type: "error", message: details ? `Email delivery failed: ${details}` : "EmailJS rejected the request. Check the template recipient and allowed origins in EmailJS." });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <span>International inquiries</span>
        <h2>Tell us what you need</h2>
        <p>Share your product, quantity, destination, and timeline so our team can prepare a relevant response.</p>
      </div>
      <div className="contact-form-grid">
        <label>Full name<input name="name" type="text" autoComplete="name" required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Inquiry subject<input name="subject" type="text" required /></label>
        <label className="contact-form-message">Message<textarea name="message" rows="6" required /></label>
      </div>
      <button className="btn btn-primary" type="submit" disabled={isSending}>{isSending ? "Sending inquiry..." : "Send inquiry"}</button>
      {status.message && (
        <div className={`form-status ${status.type}`} role="status" aria-live="polite">
          {status.type === "success" && <span className="form-status-icon" aria-hidden="true">&#10003;</span>}
          <p>
            <strong>{status.type === "success" ? "Thank you for contacting Eferata Import Export PLC." : "We couldn't send your inquiry."}</strong>
            {status.message}
          </p>
        </div>
      )}
    </form>
  );
}