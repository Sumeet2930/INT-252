import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", newsletter: false });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function validate(values) {
    const errs = {};
    if (!values.name || !values.name.trim()) errs.name = "Name is required";
    if (!values.email || !values.email.trim()) errs.email = "Email is required";
    else {
      const re = /^(([^<>()[\\]\\.,;:\s@\"]+(\.[^<>()[\\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\\]\\.,;:\s@\"]+\.)+[^<>()[\\]\\.,;:\s@\"]{2,})$/i;
      if (!re.test(values.email)) errs.email = "Enter a valid email";
    }
    if (!values.message || !values.message.trim()) errs.message = "Message is required";
    else if (values.message.trim().length < 10) errs.message = "Message should be at least 10 characters";
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setResult(null);
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      // Simulate a network request. Replace with your API call if available.
      await new Promise((r) => setTimeout(r, 700));

      // Example: use fetch or axios to send `form` to your backend
      // await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })

      setResult({ status: 'success', message: 'Message sent successfully.' });
      setForm({ name: '', email: '', message: '', newsletter: false });
      setErrors({});
    } catch (err) {
      console.error(err);
      setResult({ status: 'error', message: 'Failed to send message.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ maxWidth: 560 }}>
      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <div style={{ color: '#c00' }}>{errors.name}</div>}
      </div>

      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <div style={{ color: '#c00' }}>{errors.email}</div>}
      </div>

      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} rows={4} />
        {errors.message && <div style={{ color: '#c00' }}>{errors.message}</div>}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>
          <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} />{' '}
          Subscribe to newsletter
        </label>
      </div>

      <div>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Sending...' : 'Send Message'}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: 12, color: result.status === 'success' ? 'green' : '#c00' }}>
          {result.message}
        </div>
      )}
    </form>
  );
}
