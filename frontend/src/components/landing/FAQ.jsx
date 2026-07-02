import { useState } from "react";

const faqs = [
  {
    question: "Who can use NoticeHub?",
    answer:
      "Students, teachers, and administrators can use the platform based on their assigned roles.",
  },
  {
    question: "Can I download attached PDFs?",
    answer:
      "Yes. Notices may include PDF and image attachments that can be downloaded.",
  },
  {
    question: "Can teachers publish notices?",
    answer:
      "Yes. Teachers can create, edit, and publish notices for their departments.",
  },
  {
    question: "Can I bookmark important notices?",
    answer: "Yes. Students can bookmark notices for quick access later.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState(null);

  const handleClick = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section id="faq" className="bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>

          <p className="mt-4 text-gray-600">
            Everything you need to know about NoticeHub.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow">
              <button
                className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold"
                onClick={() => handleClick(index)}
              >
                {faq.question}

                <span className="text-2xl">{active === index ? "-" : "+"}</span>
              </button>

              {active === index && (
                <div className="px-6 pb-5 text-gray-600">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
