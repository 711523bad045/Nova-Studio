"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactInfoCard from "@/components/ui/ContactInfoCard";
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

  const inputStyles =
    "w-full rounded-xl border border-[#d2d2d7] bg-white p-4 text-[#1d1d1f] outline-none transition placeholder:text-[#86868b] focus:border-indigo-600 dark:border-[#2c2c2e] dark:bg-[#161617] dark:text-[#f5f5f7] dark:focus:border-indigo-400";

  return (
    <section
      id="contact"
      className="bg-[#f5f5f7] py-28 transition-colors duration-300 dark:bg-[#161617]"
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

            <ContactInfoCard
              icon={<MapPin size={24} />}
              title="Office"
              value="Chennai, Tamil Nadu, India"
            />

            <ContactInfoCard
              icon={<Mail size={24} />}
              title="Email"
              value="hello@novastudio.com"
            />

            <ContactInfoCard
              icon={<Phone size={24} />}
              title="Phone"
              value="+91 98765 43210"
            />

          </div>

          {/* Right */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-[#d2d2d7] bg-white p-8 transition-colors duration-300 dark:border-[#2c2c2e] dark:bg-[#1d1d1f]"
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
              className={inputStyles}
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
              className={inputStyles}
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
              className={inputStyles}
            />

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1d1d1f] py-4 font-medium text-white transition-all duration-300 hover:bg-indigo-600 disabled:opacity-60 dark:bg-white dark:text-[#1d1d1f] dark:hover:bg-indigo-400 dark:hover:text-white"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && (
              <p
                className={`text-center text-sm ${
                  success.startsWith("✅")
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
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