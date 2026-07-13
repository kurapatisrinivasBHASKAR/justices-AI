import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, Home, MessageSquare, Upload, Book, HelpCircle, History, Bookmark, Moon, Sun, User, MessageCircle } from 'lucide-react';

const NavItem = ({ to, icon: Icon, label, isActive }: { to: string, icon: any, label: string, isActive: boolean }) => (
  <Link 
    to={to} 
    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-dark-700 text-gold-400' : 'text-gray-400 hover:bg-dark-700 hover:text-white'}`}
  >
    <Icon className="w-5 h-5" />
    <span className="font-medium">{label}</span>
  </Link>
);

const Sidebar = () => {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [sessions, setSessions] = useState<{id: string, title: string}[]>([]);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Fetch real history
    fetch('http://localhost:8000/api/history')
      .then(res => res.json())
      .then(data => {
        if(data.sessions) {
          setSessions(data.sessions);
        }
      })
      .catch(err => console.error("Failed to fetch history:", err));
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <aside className="w-64 bg-dark-800 border-r border-dark-600 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto no-scrollbar">
      <div className="p-6">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold mb-8">
          <Scale className="text-gold-500 w-8 h-8" />
          <span className="text-white">JUSTICE <span className="text-gold-500">AI</span></span>
        </Link>

        <Link to="/chat" className="w-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-semibold py-3 rounded-lg mb-8 flex items-center justify-center space-x-2 transition-colors">
          <span>+</span>
          <span>New Chat</span>
        </Link>

        <nav className="space-y-1 flex-grow">
          <NavItem to="/" icon={Home} label="Home" isActive={location.pathname === '/'} />
          <NavItem to="/chat" icon={MessageSquare} label="Chat" isActive={location.pathname === '/chat' && !location.search.includes('session=')} />
          <NavItem to="/upload" icon={Upload} label="Upload Document" isActive={location.pathname === '/upload'} />
          <NavItem to="/topics" icon={Book} label="Legal Topics" isActive={location.pathname === '/topics'} />
          <NavItem to="/faq" icon={HelpCircle} label="FAQ" isActive={location.pathname === '/faq'} />
          <NavItem to="/bookmarks" icon={Bookmark} label="Bookmarks" isActive={location.pathname === '/bookmarks'} />
          
          {/* Flat History List */}
          <div className="pt-4 pb-2">
            <div className="px-4 py-2 flex items-center space-x-3 text-gray-500 uppercase tracking-wider text-xs font-bold mb-2">
              <History className="w-4 h-4" />
              <span>History</span>
            </div>
            
            <div className="space-y-1">
              {sessions.length === 0 ? (
                <div className="px-11 py-2 text-xs text-gray-600">No recent chats</div>
              ) : (
                sessions.map((session) => (
                  <Link 
                    key={session.id} 
                    to={`/chat?session=${session.id}`}
                    className={`flex items-center space-x-2 px-4 py-2 text-sm transition-colors rounded-lg ${location.search.includes(session.id) ? 'bg-dark-700 text-white' : 'text-gray-400 hover:text-white hover:bg-dark-700'}`}
                    title={session.title}
                  >
                    <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{session.title}</span>
                  </Link>
                ))
              )}
            </div>
          </div>

        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-dark-600">
        <div className="flex items-center justify-between text-gray-400 mb-6 cursor-pointer" onClick={toggleDarkMode}>
          <div className="flex items-center space-x-2">
            {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            <span className="select-none">{isDarkMode ? 'Dark Mode' : 'Light Mode'}</span>
          </div>
          {/* Toggle Switch */}
          <div className={`w-10 h-5 rounded-full flex items-center p-1 cursor-pointer transition-colors ${isDarkMode ? 'bg-blue-600 justify-end' : 'bg-gray-400 justify-start'}`}>
            <div className="w-3.5 h-3.5 bg-white rounded-full"></div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-dark-700 rounded-full flex items-center justify-center">
            <User className="text-gray-400 w-6 h-6" />
          </div>
          <div>
            <p className="text-white font-medium text-sm">Arjun R.</p>
            <p className="text-gray-500 text-xs">Premium User</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
