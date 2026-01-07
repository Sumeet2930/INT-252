import React, { useState } from "react";

export default function Form() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    newsletter: false,
    bio: ""
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function validate() {
    const errs = {};
    if (!values.name.trim()) errs.name = "Name is required";
    if (!values.email) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = "Invalid email";
    if (values.password.length < 6) errs.password = "Password must be 6+ chars";
    if (!values.gender) errs.gender = "Please select a gender";
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSubmitting(true);
    try {
      // Example: send JSON to server; replace URL with your endpoint
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Network error");
      alert("Form submitted successfully 🎉");
      setValues({ name: "", email: "", password: "", gender: "", newsletter: false, bio: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to submit form");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        Name
        <input name="name" value={values.name} onChange={handleChange} />
        {errors.name && <div style={{color: "red"}}>{errors.name}</div>}
      </label>

      <label>
        Email
        <input name="email" value={values.email} onChange={handleChange} />
        {errors.email && <div style={{color: "red"}}>{errors.email}</div>}
      </label>

      <label>
        Password
        <input name="password" type="password" value={values.password} onChange={handleChange} />
        {errors.password && <div style={{color: "red"}}>{errors.password}</div>}
      </label>

      <fieldset>
        <legend>Gender</legend>
        <label><input type="radio" name="gender" value="male" checked={values.gender==="male"} onChange={handleChange}/> Male</label>
        <label><input type="radio" name="gender" value="female" checked={values.gender==="female"} onChange={handleChange}/> Female</label>
        {errors.gender && <div style={{color: "red"}}>{errors.gender}</div>}
      </fieldset>

      <label>
        <input type="checkbox" name="newsletter" checked={values.newsletter} onChange={handleChange} />
        Subscribe to newsletter
      </label>

      <label>
        Bio
        <textarea name="bio" value={values.bio} onChange={handleChange} />
      </label>

      <button type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
