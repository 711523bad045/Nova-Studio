"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { MapPin, Mail, Phone, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setSuccess("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess("✅ Message sent successfully!");

        setForm({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setSuccess("❌ Failed to send message.");
      }
    } catch {
      setSuccess("❌ Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <section
      id="contact"
      className="bg-slate-50 py-28"
    >
      <Container>

        <SectionHeading
          badge="Contact Us"
          title="Let's Build Something Amazing Together"
          description="Have a project in mind? We'd love to hear about it."
        />

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Left */}

          <div className="space-y-6">

            <div className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm transition hover:shadow-md">
              <MapPin
                className="text-indigo-600"
                size={28}
              />

              <div>
                <h3 className="font-semibold text-slate-900">
                  Office
                </h3>

                <p className="text-slate-600">
                  Chennai, Tamil Nadu, India
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm transition hover:shadow-md">
              <Mail
                className="text-indigo-600"
                size={28}
              />

              <div>
                <h3 className="font-semibold text-slate-900">
                  Email
                </h3>

                <p className="text-slate-600">
                  hello@novastudio.com
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm transition hover:shadow-md">
              <Phone
                className="text-indigo-600"
                size={28}
              />

              <div>
                <h3 className="font-semibold text-slate-900">
                  Phone
                </h3>

                <p className="text-slate-600">
                  +91 98765 43210
                </p>
              </div>
            </div>

          </div>

          {/* Right */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl bg-white p-8 shadow-sm"
          >

            <input
              type="text"
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-indigo-600"
            />

            <input
              type="email"
              required
              placeholder="Email Address"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-indigo-600"
            />

            <textarea
              rows={6}
              required
              placeholder="Tell us about your project..."
              value={form.message}
              onChange={(e) =>
                setForm({
                  ...form,
                  message: e.target.value,
                })
              }
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-indigo-600"
            />

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && (
              <p
                className={`text-center text-sm ${
                  success.startsWith("✅")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {success}
              </p>
            )}

          </form>

        </div>

      </Container>
    </section>
  );
}