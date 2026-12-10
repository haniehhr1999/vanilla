"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = encodeURIComponent(
      `سلام وانیلا، من ${name || "یک مشتری"} هستم.\n\n${message}`
    );
    window.open(`${siteConfig.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm text-chocolate/80">
          نام شما
        </label>
        <input
          id="name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-11 w-full rounded-2xl border border-chocolate/15 bg-vanilla px-4 text-sm text-chocolate outline-none transition focus:border-caramel focus:ring-2 focus:ring-caramel/40"
          placeholder="مثلاً سارا"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-chocolate/80">
          جزئیات سفارش
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-2xl border border-chocolate/15 bg-vanilla px-4 py-3 text-sm leading-7 text-chocolate outline-none transition focus:border-caramel focus:ring-2 focus:ring-caramel/40"
          placeholder="تاریخ تحویل، تعداد نفرات، طعم مورد علاقه و بودجه تقریبی را بنویسید..."
        />
      </div>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        ارسال در واتساپ
      </Button>
      <p className="text-xs leading-6 text-chocolate/55">
        فرم بدون بک‌اند کار می‌کند و پیام را مستقیم در واتساپ باز می‌کند. بعداً
        می‌توان آن را به CRM یا ایمیل متصل کرد.
      </p>
    </form>
  );
}
