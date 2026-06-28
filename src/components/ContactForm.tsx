"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

const inputClass =
  "w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-navy-900 placeholder-navy-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none transition";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          // Variable names match the EmailJS template ({{name}}, {{time}}, {{message}}).
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          time: new Date().toLocaleString("de-DE", {
            dateStyle: "long",
            timeStyle: "short",
          }),
        },
        publicKey
      );

      setStatus("sent");
      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch (err) {
      // EmailJS returns the real reason (bad service/template/public key, empty
      // recipient, etc.) in this error — surface it so failures are diagnosable.
      const e = err as { status?: number; text?: string };
      console.error("EmailJS send failed:", e?.status, e?.text, err);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-navy-700 mb-1.5">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className={inputClass}
          placeholder="Ihr vollständiger Name"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-navy-700 mb-1.5">
            Telefon
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="Ihre Telefonnummer"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-1.5">
            E-Mail
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="ihre@email.de"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy-700 mb-1.5">
          Ihre Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
          placeholder="Beschreiben Sie kurz, wie wir Sie unterstützen können …"
        />
      </div>

      {status === "sent" && (
        <p className="rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Vielen Dank für Ihre Nachricht! Wir melden uns zeitnah bei Ihnen.
        </p>
      )}

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder
          kontaktieren Sie uns direkt telefonisch.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-gold-500 px-6 py-3.5 font-semibold text-navy-900 hover:bg-gold-400 transition focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
      </button>

      <p className="text-xs text-navy-400">
        Mit dem Absenden erklären Sie sich einverstanden, dass wir Ihre Angaben
        zur Bearbeitung Ihrer Anfrage verwenden.
      </p>
    </form>
  );
}
