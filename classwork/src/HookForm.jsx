import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";

const schema = yup.object({
  name: yup.string().required("Name required"),
  email: yup.string().email("Invalid email").required("Email required"),
  password: yup.string().min(6, "Min 6 chars").required("Password required"),
  gender: yup.string().required("Select gender"),
  file: yup.mixed().notRequired(),
}).required();

export default function HookForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      // If a file is included, use FormData
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("gender", data.gender);
      if (data.file && data.file[0]) formData.append("file", data.file[0]);

      await axios.post("/api/submit-multipart", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Submitted! ✅");
      reset();
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  // Example data to demonstrate mapping an array to JSX
  const sampleItems = [
    { id: "a1", label: "Apples" },
    { id: "b2", label: "Bananas" },
    { id: "c3", label: "Cherries" },
  ];

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label>Name</label>
        <input {...register("name")} />
        <p style={{color: "red"}}>{errors.name?.message}</p>
      </div>

      <div>
        <label>Email</label>
        <input {...register("email")} />
        <p style={{color: "red"}}>{errors.email?.message}</p>
      </div>

      <div>
        <label>Password</label>
        <input type="password" {...register("password")} />
        <p style={{color: "red"}}>{errors.password?.message}</p>
      </div>

      <div>
        <label>Gender</label>
        <select {...register("gender")}>
          <option value="">Select...</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <p style={{color: "red"}}>{errors.gender?.message}</p>
      </div>

      <div>
        <label>Profile picture (optional)</label>
        <input type="file" {...register("file")} />
      </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send"}
        </button>
      </form>

      <section style={{ marginTop: 20 }}>
        <h3>Sample mapped list</h3>
        <ul>
          {sampleItems.map((item) => (
            // Use a stable, unique `key` for each rendered item
            <li key={item.id}>{item.label}</li>
          ))}
        </ul>
        {/*
          Notes:
          - Always provide a unique `key` prop to help React identify items.
          - Prefer stable IDs (like `item.id`) over the array index,
            especially for lists that can be reordered or mutated.
        */}
      </section>
    </>
  );
}
