"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { sendDemoRequest } from "@/lib/demo-request";
import { volumes } from "@/lib/volumes";
import { FormCard, FormEnd, FormField, Sent, TrapField, fieldClass, required } from "./fields";
import { useSend } from "./useSend";

const companySizes = ["1–10 employees", "11–50 employees", "51–200 employees", "201–500 employees", "500+ employees"];

/** Demo request form. Requests are saved as enquiries in the admin dashboard (see lib/demo-request.ts). */
export function DemoForm() {
  const { state, onSubmit } = useSend(sendDemoRequest);
  const volume = useRef<HTMLSelectElement>(null);

  /* The pricing page links here with a volume already chosen. */
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("volume");
    if (asked && volume.current && volumes.includes(asked)) volume.current.value = asked;
  }, []);

  if (state === "sent")
    return (
      <FormCard>
        <Sent title="Thank you. We have your request.">Our team will get back to you within one working day to fix a time for your demo.</Sent>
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
          <FormField label="Company name">
            <input {...required} name="company" autoComplete="organization" className={fieldClass} />
          </FormField>
          <FormField label="Phone number">
            <input {...required} type="tel" name="phone" autoComplete="tel" className={fieldClass} />
          </FormField>
          <FormField label="Your job title">
            <input {...required} name="designation" autoComplete="organization-title" className={fieldClass} />
          </FormField>
          <FormField label="Company size">
            <select {...required} name="size" defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select
              </option>
              {companySizes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </FormField>
        </div>
        <FormField label="Which roles are you hiring for?">
          <input {...required} name="roles" className={fieldClass} />
        </FormField>
        <FormField label="How many applicants would you test each month?">
          <select {...required} ref={volume} name="volume" defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select
            </option>
            {volumes.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Anything else we should know?" optional>
          <textarea name="message" rows={3} className={cn(fieldClass, "h-auto resize-y py-3")} />
        </FormField>
        <FormEnd failed={state === "failed"} sending={state === "sending"} label="Book a demo" />
      </form>
    </FormCard>
  );
}
