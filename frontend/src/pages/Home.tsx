import { Link } from 'react-router-dom';
import { ShieldCheck, ShieldAlert, Car, Briefcase, Home as HomeIcon, FileText, Scale, Book } from 'lucide-react';

const TopicCard = ({ icon: Icon, title, description, color }: { icon: any, title: string, description: string, color: string }) => (
  <div className="bg-dark-700 p-5 rounded-xl border border-dark-600 hover:border-dark-500 transition-colors cursor-pointer group">
    <div className={`p-3 rounded-lg mb-4 inline-block ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-gold-400 transition-colors">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </div>
);

const Home = () => {
  return (
    <div className="flex flex-col min-h-full">
      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between p-8 lg:p-16 gap-12">
        <div className="flex-1 max-w-2xl">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Understand Indian Laws<br />with the <span className="text-gold-500">Power of AI</span>
          </h1>
          <p className="text-lg text-gray-400 mb-10">
            Get instant, accurate and easy to understand legal information anytime, anywhere.
          </p>
          <div className="flex items-center space-x-4">
            <Link 
              to="/chat" 
              className="bg-gold-500 hover:bg-gold-400 text-dark-900 font-semibold py-3 px-8 rounded-lg shadow-lg transition-colors"
            >
              Start Chatting
            </Link>
            <button className="bg-transparent border border-gray-500 text-white hover:border-white hover:text-white py-3 px-8 rounded-lg transition-colors">
              Explore Topics
            </button>
          </div>
        </div>
        <div className="flex-1 flex justify-center lg:justify-end">
          {/* Using a placeholder for the Lady Justice statue for now */}
          <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl">
             <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent z-10 opacity-60" />
             <img 
               src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop" 
               alt="Scales of Justice" 
               className="w-full h-full object-cover"
             />
          </div>
        </div>
      </section>

      {/* Explore Legal Topics Grid */}
      <section className="p-8 lg:px-16 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Explore Legal Topics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <TopicCard 
            icon={ShieldCheck} 
            title="Consumer Rights" 
            description="Know your rights as a consumer and learn how to file complaints." 
            color="bg-blue-600"
          />
          <TopicCard 
            icon={ShieldAlert} 
            title="Cyber Crime" 
            description="Guidance on reporting online fraud, UPI scams, and digital harassment." 
            color="bg-red-600"
          />
          <TopicCard 
            icon={Car} 
            title="Traffic Rules" 
            description="Understand traffic violations, challans, and your rights during stops." 
            color="bg-yellow-600"
          />
          <TopicCard 
            icon={Briefcase} 
            title="Employment Laws" 
            description="Information on workplace rights, PF, gratuity, and termination rules." 
            color="bg-green-600"
          />
          <TopicCard 
            icon={HomeIcon} 
            title="Property Laws" 
            description="Navigate rental agreements, tenant rights, and property disputes." 
            color="bg-indigo-600"
          />
          <TopicCard 
            icon={FileText} 
            title="Legal Documents" 
            description="Simple explanations of common legal notices and procedures." 
            color="bg-cyan-600"
          />
          <TopicCard 
            icon={Scale} 
            title="Court Information" 
            description="Learn about different courts and their jurisdictions." 
            color="bg-purple-600"
          />
           <TopicCard 
            icon={Book} 
            title="More Topics" 
            description="Explore our full library of Indian legal resources." 
            color="bg-dark-600"
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
