import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: "Is Justice AI a substitute for a real lawyer?",
    answer: "No. Justice AI is an educational tool designed to help you understand Indian laws, legal procedures, and rights. It provides general information based on legal texts but does not constitute professional legal advice. Always consult a qualified advocate for real legal matters."
  },
  {
    id: 2,
    question: "Is my data and chat history private?",
    answer: "Yes! Justice AI runs entirely offline on your local machine. Your chat history, uploaded documents, and saved bookmarks are stored securely in a local SQLite database and ChromaDB instance. No data is sent to external servers."
  },
  {
    id: 3,
    question: "What happens when I upload a document?",
    answer: "When you upload a PDF or TXT file, Justice AI reads the content, processes it locally, and generates a structured summary highlighting the key legal points and applicable sections. The document is then saved in your local history so you can review it anytime."
  },
  {
    id: 4,
    question: "Can I use Justice AI without an internet connection?",
    answer: "Absolutely. Since the AI models and the database are hosted locally on your device, you can use the entire application without any internet connection."
  },
  {
    id: 5,
    question: "What is a First Information Report (FIR)?",
    answer: "An FIR is a written document prepared by the police when they receive information about the commission of a cognizable offence. It is the first step towards a police investigation."
  },
  {
    id: 6,
    question: "How do I save an explanation?",
    answer: "While chatting with the AI, you can click the 'Bookmark' icon below any of the AI's responses. This will save the explanation to your Bookmarks page for easy access later."
  }
];

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="p-8 lg:p-12 max-w-4xl mx-auto w-full">
      <div className="flex items-center space-x-3 mb-4 text-white">
        <HelpCircle className="w-8 h-8 text-gold-500" />
        <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
      </div>
      <p className="text-gray-400 mb-12">
        Find answers to common questions about Justice AI, privacy, and basic legal concepts.
      </p>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <div 
            key={faq.id} 
            className="bg-dark-800 border border-dark-600 rounded-xl overflow-hidden transition-colors hover:border-dark-500"
          >
            <button
              onClick={() => toggleFaq(faq.id)}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
            >
              <span className="text-lg font-medium text-white pr-8">{faq.question}</span>
              <div className="flex-shrink-0 text-gray-400 bg-dark-700 rounded-full p-1">
                {openId === faq.id ? (
                  <ChevronUp className="w-5 h-5 text-gold-500" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </div>
            </button>
            
            <div 
              className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openId === faq.id ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <p className="text-gray-400 leading-relaxed pt-2 border-t border-dark-600/50">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
