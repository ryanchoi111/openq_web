"use client";

import { useState } from "react";

const questions = [
  {
    question: "Who is OpenQ built for?",
    answer:
      "OpenQ is built for real estate agents in NYC, leasing teams, and property managers handling rental inquiries and showings.",
  },
  {
    question: "Which inquiry sources does OpenQ support?",
    answer:
      "OpenQ currently organizes rental tour requests from sources such as Zillow and StreetEasy through your connected Gmail inbox.",
  },
  {
    question: "Can prospects book tours themselves?",
    answer:
      "Yes. Each agent can share a public booking link that shows available tour times and collects the details needed before a showing.",
  },
  {
    question: "When will OpenQ be available?",
    answer:
      "We are onboarding early users in stages. Join the waitlist and we will update you on availability and new features.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {questions.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`faq-item${isOpen ? " open" : ""}`} key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span>{item.question}</span>
              <span className="faq-plus" aria-hidden="true" />
            </button>
            <div className="faq-answer" hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
