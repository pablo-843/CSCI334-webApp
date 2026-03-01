import { useState } from "react";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    passwordConfirmation: "",
  });

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (formData.password !== formData.passwordConfirmation) {
      setMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:5152/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      if (res.ok) {
        setMessage("Account created successfully!");
        setFormData({ name: "", email: "", password: "", passwordConfirmation: "" });
      } else {
        setMessage("Error creating account.");
      }
    } catch (err) {
      setMessage("Could not connect to backend.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Sign up</h1>

      <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
        <div>
          <label>Name</label>
          <br />
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>

        <div>
          <label>Email</label>
          <br />
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </div>

        <div>
          <label>Password</label>
          <br />
          <input type="password" name="password" value={formData.password} onChange={handleChange} />
        </div>

        <div>
          <label>Confirmation</label>
          <br />
          <input
            type="password"
            name="passwordConfirmation"
            value={formData.passwordConfirmation}
            onChange={handleChange}
          />
        </div>

        <br />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create my account"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Signup;
