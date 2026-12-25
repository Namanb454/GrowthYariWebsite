"use client";

import { cn } from "@/lib/cn";
import { sendContactMessage } from "@/lib/demo-request";
import { FormCard, FormEnd, FormField, Sent, TrapField, fieldClass, required } from "./fields";
import { useSend } from "./useSend";

const topics = ["The product", "Pricing", "Working together", "Help with my account", "Something else"];

/** Contact form. Messages are saved as enquiries in the admin dashboard (see lib/demo-request.ts). */
export function ContactForm() {
  const { state, onSubmit } = useSend(sendContactMessage);
  if (state === "sent")
    return (
      <FormCard>
        <Sent title="Thank you. We have your message.">Our team will reply to your email.</Sent>
      </FormCard>
    );
  return (
    <FormCard>
      {/* Without JavaScript the browser would put the answers in the page address; "post" keeps them out. */}
      <form method="post" onSubmit={onSubmit} className="space-y-5">
        <TrapField />
        <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
          <FormField label="Full name">
            <input {...required} name="name" autoComplete="name" className={fieldClass} />
          </FormField>
          <FormField label="Work email">
            <input {...required} type="email" name="email" autoComplete="email" className={fieldClass} />
          </FormField>
          <FormField label="Company name" optional>
            <input name="company" autoComplete="organization" className={fieldClass} />
          </FormField>
          <FormField label="Phone number" optional>
            <input type="tel" name="phone" autoComplete="tel" className={fieldClass} />
          </FormField>
        </div>
        <FormField label="What is it about?">
          <select {...required} name="topic" defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select
            </option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Your message">
          <textarea {...required} name="message" rows={5} className={cn(fieldClass, "h-auto resize-y py-3")} />
        </FormField>
        <FormEnd failed={state === "failed"} sending={state === "sending"} label="Send message" />
      </form>
    </FormCard>
  );
}
