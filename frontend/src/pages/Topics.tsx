import React from 'react';
import { Book, Scale, Shield, Briefcase, Users, FileText, Landmark, HeartHandshake } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const topics = [
  {
    id: 1,
    title: "Constitutional Law",
    description: "Understand fundamental rights, duties, and the framework of the Indian Constitution.",
    icon: Landmark,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    prompt: "Tell me about fundamental rights under the Indian Constitution."
  },
  {
    id: 2,
    title: "Criminal Law (IPC/BNS)",
    description: "Learn about offences, punishments, and criminal procedures in India.",
    icon: Shield,
    color: "text-red-400",
    bg: "bg-red-400/10",
    prompt: "What is Section 420 (cheating) under Indian Criminal Law?"
  },
  {
    id: 3,
    title: "Corporate Law",
    description: "Regulations for businesses, company registration, and corporate compliance.",
    icon: Briefcase,
    color: "text-gold-400",
    bg: "bg-gold-400/10",
    prompt: "What are the steps to register a Private Limited Company in India?"
  },
  {
    id: 4,
    title: "Family Law",
    description: "Laws regarding marriage, divorce, inheritance, and succession.",
    icon: Users,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    prompt: "Explain the Hindu Succession Act."
  },
  {
    id: 5,
    title: "Property Law",
    description: "Transfer of property, real estate regulations, and tenancy laws.",
    icon: HomeIcon,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    prompt: "What is the Transfer of Property Act?"
  },
  {
    id: 6,
    title: "Consumer Protection",
    description: "Rights of consumers, filing complaints, and consumer courts.",
    icon: HeartHandshake,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    prompt: "How do I file a case in the Consumer Court?"
  }
];

// We don't have HomeIcon imported directly, let's just use Scale for property for now or import it.
// Actually, let's use another lucide icon for Property Law.
import { Home as HomeIcon } from 'lucide-react';

const Topics = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8 lg:p-12 max-w-6xl mx-auto w-full">
      <div className="flex items-center space-x-3 mb-4 text-white">
        <Book className="w-8 h-8 text-gold-500" />
        <h1 className="text-3xl font-bold">Legal Topics</h1>
      </div>
      <p className="text-gray-400 mb-12 max-w-2xl">
        Explore our comprehensive library of Indian legal resources. Select a topic below to start a guided conversation with Justice AI.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <div 
            key={topic.id} 
            className="bg-dark-800 border border-dark-600 rounded-2xl p-6 hover:border-gold-500/50 transition-all group flex flex-col h-full"
          >
            <div className={`w-12 h-12 rounded-xl ${topic.bg} flex items-center justify-center mb-6`}>
              <topic.icon className={`w-6 h-6 ${topic.color}`} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gold-400 transition-colors">
              {topic.title}
            </h3>
            <p className="text-gray-400 text-sm mb-6 flex-grow">
              {topic.description}
            </p>
            <button 
              onClick={() => navigate(`/chat?prompt=${encodeURIComponent(topic.prompt)}`)}
              className="w-full py-2.5 px-4 bg-dark-700 hover:bg-gold-500 hover:text-dark-900 text-gray-300 font-medium rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <span>Discuss Topic</span>
              <span className="text-lg">→</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Topics;
