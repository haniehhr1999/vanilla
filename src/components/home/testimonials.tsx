"use client";

import { motion } from "motion/react";

const testimonials = [
  {
    name: "سارا م.",
    text: "کیک تولد دخترم هم ظاهر قشنگی داشت هم طعم واقعاً خونگی. تا سه روز بعد هنوز ازش تعریف می‌کردن.",
  },
  {
    name: "نیما ر.",
    text: "چیزکیک نیویورکی وانیلا بهترین چیزکیکی بود که تو خونه امتحان کردیم. بسته‌بندی هم مرتب و مرتب رسید.",
  },
  {
    name: "الهام ک.",
    text: "برای سالگرد سفارش دادم؛ هم هماهنگی راحت بود هم کیک دقیقاً همون چیزی شد که تو ذهنم بود.",
  },
];

export function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((item, index) => (
        <motion.blockquote
          key={item.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08, duration: 0.4 }}
          className="rounded-[1.75rem] bg-blush/50 p-6"
        >
          <p className="text-sm leading-8 text-chocolate/80">«{item.text}»</p>
          <footer className="mt-4 text-sm font-medium text-chocolate">
            {item.name}
          </footer>
        </motion.blockquote>
      ))}
    </div>
  );
}
