"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_lbrm3nj";
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_263uub8";
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "2A15WOFu-gX5V2oDy";
const toEmail = process.env.NEXT_PUBLIC_CONTACT_TO_EMAIL || "info@eferata.com";

function validateField(name, value) {
  const trimmedValue = value.trim();

  if (!trimmedValue) return "This field is required.";
  if (name === "name" && (trimmedValue.length < 2 || trimmedValue.length > 80)) return "Name must be between 2 and 80 characters.";
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) return "Enter a valid email address.";
  if (name === "phone" && !/^\d{7,15}$/.test(trimmedValue)) return "Use numbers only, between 7 and 15 digits.";
  if (name === "subject" && (trimmedValue.length < 3 || trimmedValue.length > 120)) return "Subject must be between 3 and 120 characters.";
  if (name === "message" && (trimmedValue.length < 10 || trimmedValue.length > 3000)) return "Message must be between 10 and 3,000 characters.";
  return "";
}

export default function ContactForm() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  function handleFieldBlur(event) {
    const { name, value } = event.currentTarget;
    setFieldErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  }

  function handleFieldInput(event) {
    const { name, value } = event.currentTarget;
    setFieldErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  }

  function handlePhoneInput(event) {
    const attemptedValue = event.currentTarget.value;
    const digitsOnly = attemptedValue.replace(/\D/g, "");
    event.currentTarget.value = digitsOnly;

    setFieldErrors((current) => ({
      ...current,
      phone: attemptedValue !== digitsOnly
        ? "Phone / WhatsApp accepts numbers only."
        : validateField("phone", digitsOnly),
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: "error", message: "The email form is not configured yet. Please try again shortly." });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const subject = formData.get("subject")?.toString().trim();
    const inquiryMessage = formData.get("message")?.toString().trim();
    const fields = { name, email, phone, subject, message: inquiryMessage };
    const validationErrors = Object.fromEntries(
      Object.entries(fields).map(([fieldName, value]) => [fieldName, validateField(fieldName, value || "")]),
    );
    const firstInvalidField = Object.keys(validationErrors).find((fieldName) => validationErrors[fieldName]);

    if (firstInvalidField) {
      setFieldErrors(validationErrors);
      form.elements[firstInvalidField]?.focus();
      setStatus({ type: "error", message: "Please correct the highlighted fields before sending your inquiry." });
      return;
    }

    setFieldErrors({});

    const fullMessage = [
      `Full name: ${name}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      inquiryMessage,
    ].join("\n");

    const templateParams = {
      from_name: name,
      from_email: email,
      name,
      email,
      phone,
      subject,
      title: subject,
      inquiry_message: inquiryMessage,
      message: fullMessage,
      to_email: toEmail,
      to_name: "Eferata Import Export",
      reply_to: email,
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
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-heading">
        <span>International inquiries</span>
        <h2>Tell us what you need</h2>
        <p>Share your product, quantity, destination, and timeline so our team can prepare a relevant response.</p>
      </div>
      <div className="contact-form-grid">
        <label className={fieldErrors.name ? "field-invalid" : ""}>Full name<input name="name" type="text" autoComplete="name" maxLength="80" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "name-error" : undefined} onBlur={handleFieldBlur} onInput={handleFieldInput} />{fieldErrors.name && <small id="name-error" className="field-error">{fieldErrors.name}</small>}</label>
        <label className={fieldErrors.email ? "field-invalid" : ""}>Email address<input name="email" type="email" autoComplete="email" maxLength="254" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "email-error" : undefined} onBlur={handleFieldBlur} onInput={handleFieldInput} />{fieldErrors.email && <small id="email-error" className="field-error">{fieldErrors.email}</small>}</label>
        <label className={fieldErrors.phone ? "field-invalid" : ""}>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" inputMode="numeric" maxLength="15" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? "phone-error" : undefined} onBlur={handleFieldBlur} onInput={handlePhoneInput} />{fieldErrors.phone && <small id="phone-error" className="field-error">{fieldErrors.phone}</small>}</label>
        <label className={fieldErrors.subject ? "field-invalid" : ""}>Inquiry subject<input name="subject" type="text" maxLength="120" aria-invalid={Boolean(fieldErrors.subject)} aria-describedby={fieldErrors.subject ? "subject-error" : undefined} onBlur={handleFieldBlur} onInput={handleFieldInput} />{fieldErrors.subject && <small id="subject-error" className="field-error">{fieldErrors.subject}</small>}</label>
        <label className={`contact-form-message ${fieldErrors.message ? "field-invalid" : ""}`}>Message<textarea name="message" rows="6" maxLength="3000" aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? "message-error" : undefined} onBlur={handleFieldBlur} onInput={handleFieldInput} />{fieldErrors.message && <small id="message-error" className="field-error">{fieldErrors.message}</small>}</label>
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