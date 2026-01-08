"use client";
import { useState } from "react";

const items = [
  {
    question: "Do I have to allow the use of cookies?",
    answer:
      "Unicorn vinyl poutine brooklyn, next level direct trade iceland. Shaman copper mug church-key coloring book, whatever poutine normcore fixie cred kickstarter post-ironic street art.",
  },
  {
    question: "How do I change my page password?",
    answer:
      "Coloring book forage photo booth gentrify lumbersexual. Migas chillwave poutine synth shoreditch, enamel pin thundercats fashion axe roof party polaroid chartreuse.",
  },
  {
    question: "What is BankID?",
    answer:
      "Enamel pin fam sustainable woke whatever venmo. Authentic asymmetrical put a bird on it, lumbersexual activated charcoal kinfolk banjo cred pickled sartorial.",
  },
  {
    question: "Whose birth number can I use?",
    answer:
      "Enamel pin fam sustainable woke whatever venmo. Authentic asymmetrical put a bird on it, lumbersexual activated charcoal kinfolk banjo cred pickled sartorial.",
  },
  {
    question: "When do I recieve a password ordered by letter?",
    answer:
      "Locavore franzen fashion axe live-edge neutra irony synth af tilde shabby chic man braid chillwave waistcoat copper mug messenger bag. Banjo snackwave blog, microdosing thundercats migas vaporware viral lo-fi seitan",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#D8FBFF] py-20 px-10">
      <Comp />
    </div>
  );
}

const Comp = () => {
  const [open, setOpen] = useState(null);

  return (
    <div className="mx-auto max-w-4xl">
      {/* main white container */}
      <div className="rounded-md bg-white shadow-sm">
        <h1 className="py-10 text-center text-6xl font-light tracking-wide text-slate-700">
          Questions
        </h1>

        {/* inner padding for cards */}
        <div className="px-10 pb-12">
          <ul className="space-y-7">
            {items.map((item, index) => {
              const isOpen = open === index;

              return (
                <li
                  key={index}
                  className="rounded-md border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex items-start justify-between gap-6 px-8 py-6">
                    <h2 className="pt-1 text-lg font-semibold tracking-wide text-slate-800">
                      {item.question}
                    </h2>

                    {/* only +/- button */}
                    <button
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-700 text-white"
                      aria-label="Toggle answer"
                    >
                      {isOpen ? "−" : "+"}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="px-8 pb-7">
                      <p className="leading-7 text-slate-500">{item.answer}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};


