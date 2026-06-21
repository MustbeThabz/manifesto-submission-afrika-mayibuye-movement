"use client";

import { FormEvent, useState } from "react";

const provinces = [
  "Eastern Cape",
  "Free State",
  "Gauteng",
  "KwaZulu-Natal",
  "Limpopo",
  "Mpumalanga",
  "Northern Cape",
  "North West",
  "Western Cape",
];

export default function ManifestoSubmissionPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = event.currentTarget;

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        consent: payload.consent === "on",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setStatus("error");
      setMessage(data.error || "Submission failed. Please try again.");
      return;
    }

    setStatus("success");
    setMessage(data.message || "Thank you. Your manifesto submission has been received successfully.");
    form.reset();
  }

  return (
    <main className="page">
      <section className="container">
        <div className="header">
          <div className="brand-lockup">
            <img
              alt="Afrika Mayibuye Movement logo"
              className="movement-logo"
              src="/afrika-mayibuye-logo-clean.png"
            />
            <div>
              <span className="badge">#MamelaSubmission</span>
              <h1>AFRIKA MAYIBUYE MOVEMENT</h1>
              <h2>Manifesto Submission Program</h2>
              <p>
                Submit the issues affecting your community and the intervention you believe is needed.
              </p>
            </div>
          </div>
        </div>

        <form className="card" onSubmit={handleSubmit}>
          <div className="grid">
            <div className="field">
              <label htmlFor="fullNames">Full Names *</label>
              <input id="fullNames" name="fullNames" required />
            </div>

            <div className="field">
              <label htmlFor="idNumber">ID Number *</label>
              <input id="idNumber" name="idNumber" required minLength={6} />
            </div>

            <div className="field">
              <label htmlFor="mobileNumber">Mobile Number</label>
              <input id="mobileNumber" name="mobileNumber" type="tel" />
            </div>

            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" />
            </div>

            <div className="field">
              <label htmlFor="province">Province *</label>
              <select id="province" name="province" required defaultValue="">
                <option value="" disabled>Select province</option>
                {provinces.map((province) => (
                  <option key={province} value={province}>{province}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="municipality">Municipality *</label>
              <input id="municipality" name="municipality" placeholder="Example: City of Tshwane" required />
            </div>

            <div className="field">
              <label htmlFor="wardNumber">Ward Number *</label>
              <input id="wardNumber" name="wardNumber" required />
            </div>

            <div className="field">
              <label htmlFor="communityArea">Community / Village / Town</label>
              <input id="communityArea" name="communityArea" />
            </div>

            <div className="field full">
              <label htmlFor="communityIssue">What is the issue faced by the community? *</label>
              <textarea
                id="communityIssue"
                name="communityIssue"
                placeholder="Please specify the issue and the area clearly"
                required
              />
            </div>

            <div className="field full">
              <label htmlFor="proposedSolution">How can the issue be resolved? *</label>
              <textarea
                id="proposedSolution"
                name="proposedSolution"
                placeholder="Specify the exact intervention required"
                required
              />
            </div>
          </div>

          <label className="checkbox">
            <input name="consent" type="checkbox" required />
            <span>I confirm that the information provided is true and accurate.</span>
          </label>

          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Submitting..." : "Submit Manifesto Entry"}
          </button>

          {message && (
            <div className={`message ${status === "success" ? "success" : "error"}`}>
              {message}
            </div>
          )}
        </form>
      </section>
    </main>
  );
}
