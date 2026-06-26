"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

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
      to_email: "it4tradethiopia@gmail.com",
      to_name: "IT4 Trade Ethiopia",
      reply_to: formData.get("email"),
    };

    setIsSending(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      form.reset();
      setStatus({ type: "success", message: "Thank you. Your inquiry has been sent successfully." });
    } catch (error) {
      const details = error?.text || error?.message || (error?.status ? `EmailJS error ${error.status}` : "");
      setStatus({ type: "error", message: details ? `Email delivery failed: ${details}` : "EmailJS rejected the request. Check the template recipient and allowed origins in EmailJS." });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-grid">
        <label>Full name<input name="name" type="text" autoComplete="name" required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Inquiry subject<input name="subject" type="text" required /></label>
        <label className="contact-form-message">Message<textarea name="message" rows="6" required /></label>
      </div>
      <button className="btn btn-primary" type="submit" disabled={isSending}>{isSending ? "Sending inquiry..." : "Send inquiry"}</button>
      {status.message && <p className={`form-status ${status.type}`} role="status">{status.message}</p>}
    </form>
  );
}