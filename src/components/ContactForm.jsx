import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import './ContactForm.css';

function ContactForm() {
  const [state, handleSubmit] = useForm("mbdvkpqr");

  if (state.succeeded) {
    return (
      <div className="contact-div" id="contact">
        <h2 className="contact-title">OTA YHTEYTTÄ</h2>
        <p className="contact-success">Kiitos viestistäsi! Palaan asiaan pian.</p>
      </div>
    );
  }

  return (
    <div className="contact-div" id="contact">
      <h2 className="contact-title">OTA YHTEYTTÄ</h2>
      <p className="contact-subtitle">Jos Teillä olisi tarjota sopivaa ammattiharjoittelupaikkaa, ota yhteyttä allaolevalla lomakkeella! </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="email">
          Sähköpostiosoite
          <input
            id="email"
            type="email"
            name="email"
            placeholder="sinun@email.fi"
          />
          <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
            className="contact-error"
          />
        </label>

        <label htmlFor="message">
          Viesti
          <textarea
            id="message"
            name="message"
            placeholder="Kirjoita viestisi tähän..."
          />
          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
            className="contact-error"
          />
        </label>

        <button className="contact-submit" type="submit" disabled={state.submitting}>
          LÄHETÄ
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
