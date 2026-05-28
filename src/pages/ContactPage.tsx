import emailjs from "@emailjs/browser";
import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { AnimatedCard } from "../components/AnimatedCard";
import { SectionHeading } from "../components/SectionHeading";
import { SectionPanel } from "../components/SectionPanel";
import { backgroundImages } from "../data/visuals";

const contactInfo = [
  { label: "Email", value: "mselevatestudios@gmail.com" },
  { label: "Phone", value: "+1 (555) 987-4532" },
  {
    label: "Address",
    value: "University Area, Ahmedabad, Gujarat / Surat, Gujarat, India",
  },
];

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? "",
};

export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    tone: "success" | "error";
    message: string;
  } | null>(null);

  const isEmailConfigured = useMemo(() => {
    return Boolean(
      emailJsConfig.serviceId &&
        emailJsConfig.templateId &&
        emailJsConfig.publicKey,
    );
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isEmailConfigured) {
      setStatus({
        tone: "error",
        message:
          "Email service is not configured yet. Add your EmailJS keys in .env.local and try again.",
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setIsSubmitting(true);
    setStatus(null);

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          name,
          from_name: name,
          email,
          from_email: email,
          reply_to: email,
          subject,
          title: subject,
          message,
          to_email: contactInfo[0].value,
        },
        {
          publicKey: emailJsConfig.publicKey,
        },
      );

      setStatus({
        tone: "success",
        message:
          "Your message has been sent successfully. We will get back to you soon.",
      });
      form.reset();
    } catch {
      setStatus({
        tone: "error",
        message:
          "We could not send your message right now. Please try again in a moment.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      <SectionPanel backgroundImage={backgroundImages.contact} className="!p-0">
        <div className="section-panel__content !p-8 sm:!p-10">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us about your project"
            description="Share your goals and we will get back to you with the right next steps."
            theme="dark"
            align="left"
          />
        </div>
      </SectionPanel>

      <div className="grid gap-8 lg:grid-cols-2">
        <AnimatedCard className="p-8">
          <h2 className="text-xl font-semibold text-white">Send a message</h2>
          <form
            className="mt-6 space-y-4"
            aria-label="Contact form"
            onSubmit={handleSubmit}
          >
            <input type="text" name="name" placeholder="Name" className="form-field" required />
            <input type="email" name="email" placeholder="Email" className="form-field" required />
            <input type="text" name="subject" placeholder="Subject" className="form-field" required />
            <textarea name="message" placeholder="Message" rows={5} className="form-field" required />
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.02] hover:shadow-lg hover:shadow-brand-500/30 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
            {status ? (
              <p
                className={`text-sm ${
                  status.tone === "success" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {status.message}
              </p>
            ) : null}
            {!isEmailConfigured ? (
              <p className="text-sm text-amber-400">
                Add EmailJS keys in `.env.local` to activate the form.
              </p>
            ) : null}
          </form>
        </AnimatedCard>

        <AnimatedCard className="space-y-6 p-8" delay={100}>
          <h2 className="text-2xl font-semibold text-white">Contact information</h2>
          <ul className="space-y-3 text-slate-400">
            {contactInfo.map((item) => (
              <li key={item.label}>
                <span className="font-semibold text-slate-200">{item.label}: </span>
                {item.value}
              </li>
            ))}
          </ul>
          <div className="overflow-hidden rounded-xl border border-white/10">
            <iframe
              title="Company location"
              src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d229.4849975071228!2d72.54416413579413!3d23.032584168081087!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1778581132130!5m2!1sen!2sin"
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex gap-4 text-sm font-semibold text-brand-300">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-cyan-300">
              LinkedIn
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="hover:text-cyan-300">
              Instagram
            </a>
          </div>
        </AnimatedCard>
      </div>
    </div>
  );
}
