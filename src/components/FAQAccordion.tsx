"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOME_FAQS } from "@/data/site-data";

export interface FAQItemData {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items?: FAQItemData[];
}

export function FAQAccordion({ items = HOME_FAQS }: FAQAccordionProps) {
  return (
    <Accordion defaultValue={["faq-0"]} multiple={false}>
      {items.map((item, idx) => (
        <AccordionItem key={item.question} value={`faq-${idx}`}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
