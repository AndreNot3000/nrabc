"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Will I be singled out or made to stand up in front of everyone?",
    answer:
      "Never! We want you to feel comfortable and at peace. You will never be asked to stand up, wear a badge against your will, or speak into a microphone. You are free to engage as much or as little as you like.",
  },
  {
    question: "What should I wear?",
    answer:
      "There is no dress code! Some people wear traditional African attire, others wear suits or dresses, and many wear casual jeans and shirts. Whatever you feel comfortable wearing, you will fit right in.",
  },
  {
    question: "Where should I park when I arrive?",
    answer:
      "When you drive into the premises, simply put on your hazard flashers or let the parking attendants know you are visiting for the first time. They will guide you to dedicated, secured VIP guest parking right near the sanctuary entrance.",
  },
  {
    question: "How does check-in work for my children?",
    answer:
      "Our Kids Church provides a secure, fun, and loving environment for children from nursery through age 12. During your first check-in, our team will print matching security tags for you and your child to ensure only you can pick them up after service.",
  },
  {
    question: "How long does a typical service last?",
    answer:
      "Our Sunday services typically last around 90 to 105 minutes. We prioritize passionate praise and worship, a life-applicable sermon grounded in scripture, and a brief time of prayer and ministry.",
  },
  {
    question: "Can I meet the pastors after service?",
    answer:
      "Absolutely! Immediately following the benediction, we invite all first-time guests to join our pastors and welcome hosts in the Visitor Lounge for complimentary refreshments and a gift pack.",
  },
];

export function VisitFaq() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="rounded-2xl border border-white/10 bg-[#12141D] overflow-hidden transition-all duration-200"
          >
            <button
              type="button"
              onClick={() => toggleFaq(index)}
              className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold text-white hover:text-gold transition-colors gap-4"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`h-4 w-4 text-gold shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in duration-200">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
