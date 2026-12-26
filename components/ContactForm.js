"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { site } from "@/data/site";

export default function ContactForm() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(fields.get("type") + " · " + fields.get("name"));
    const body = encodeURIComponent([
      fields.get("brief"), fields.get("name"), fields.get("company"), fields.get("email")
    ].filter(Boolean).join("\n"));
    setPrepared(true);
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Nama</span>
          <input required name="name" placeholder="Nama Anda" />
        </label>
        <label>
          <span>Perusahaan</span>
          <input name="company" placeholder="Perusahaan atau brand" />
        </label>
      </div>

      <div className="form-row">
        <label>
          <span>Email</span>
          <input required type="email" name="email" placeholder="nama@perusahaan.com" />
        </label>
        <label>
          <span>Jenis proyek</span>
          <select required name="type" defaultValue="">
            <option value="" disabled>Pilih jenis proyek</option>
            <option>Website / Commerce</option>
            <option>Custom Software</option>
            <option>SaaS / Mobile</option>
            <option>Automation / AI</option>
          </select>
        </label>
      </div>

      <label>
        <span>Gambaran proyek</span>
        <textarea required name="brief" rows="6" placeholder="Jelaskan kendala, tujuan, pengguna, dan target waktu pengerjaan." />
      </label>

      <button className="button button-dark" type="submit">
        Buka draf email <ArrowUpRight size={18} />
      </button>

      {prepared && (
        <div className="form-success">
          <Check size={18} />
          Kirim draf dari aplikasi email Anda. Jika aplikasi tidak terbuka, kirim brief ke{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </div>
      )}
    </form>
  );
}
