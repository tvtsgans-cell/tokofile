"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { site } from "@/data/site";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Name</span>
          <input required name="name" placeholder="Your name" />
        </label>
        <label>
          <span>Company</span>
          <input name="company" placeholder="Company / brand" />
        </label>
      </div>

      <div className="form-row">
        <label>
          <span>Email</span>
          <input required type="email" name="email" placeholder="you@company.com" />
        </label>
        <label>
          <span>Project type</span>
          <select name="type" defaultValue="">
            <option value="" disabled>Select project</option>
            <option>Website / Commerce</option>
            <option>Custom Software</option>
            <option>SaaS / Mobile</option>
            <option>Automation / AI</option>
          </select>
        </label>
      </div>

      <label>
        <span>What are we building?</span>
        <textarea required name="brief" rows="6" placeholder="Tell us the problem, goal, users, and expected timeline." />
      </label>

      <button className="button button-dark" type="submit">
        Send project brief <ArrowUpRight size={18} />
      </button>

      {sent && (
        <div className="form-success">
          <Check size={18} />
          Demo form validated. Connect this form to your preferred email/API endpoint before production, or email{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </div>
      )}
    </form>
  );
}
