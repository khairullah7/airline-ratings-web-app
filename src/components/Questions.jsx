import React, { useState } from 'react';

function Questions({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="questions-section">
      <h2>Frequently Asked Questions</h2>
      <ul>
        {faqs.map((faq, index) => (
          <li key={index} className="questions-item">
            <button onClick={() => toggleFAQ(index)} className="questions-question">
              {faq.question}
            </button>
            {openIndex === index && <p className="questions-answer">{faq.answer}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Questions;
