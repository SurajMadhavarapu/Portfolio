import React, { useState, useEffect } from 'react';
import { Sparkles, Mail, Github, Linkedin, ExternalLink, Code, Briefcase, User, Star } from 'lucide-react';

const CandyPortfolio = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [candies, setCandies] = useState([]);
  const [githubProjects, setGithubProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [githubUsername, setGithubUsername] = useState('SurajMadhavarapu');

  useEffect(() => {
    const newCandies = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 10,
      size: 20 + Math.random() * 30,
      emoji: ['🍬', '🍭', '🍫', '🍩', '🧁', '🍪', '🎂', '🍰'][Math.floor(Math.random() * 8)]
    }));
    setCandies(newCandies);
  }, []);

  useEffect(() => {
    const fetchGithubProjects = async () => {
      if (!githubUsername) {
        setLoading(false);
        return;
      }
      
      try {
        const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`);
        const data = await response.json();
        setGithubProjects(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching GitHub projects:', error);
        setLoading(false);
      }
    };

    fetchGithubProjects();
  }, [githubUsername]);

  const skills = [
    { name: 'Python', level: 95, color: '#3776AB', icon: '🐍' },
    { name: 'Machine Learning', level: 90, color: '#FF6B9D', icon: '🤖' },
    { name: 'Deep Learning', level: 85, color: '#FF8C42', icon: '🧠' },
    { name: 'TensorFlow/PyTorch', level: 85, color: '#FF6F61', icon: '⚡' },
    { name: 'Computer Vision', level: 90, color: '#61DAFB', icon: '👁️' },
    { name: 'NLP & LLMs', level: 85, color: '#98D8C8', icon: '💬' },
    { name: 'FastAPI/Streamlit', level: 85, color: '#009688', icon: '🚀' },
    { name: 'Docker & AWS', level: 75, color: '#FF9800', icon: '☁️' }
  ];

  // Live Status
  const liveStatus = {
    currentProject: "Building AI-powered applications with LangChain & Vector Databases",
    mood: "🔥 Coding mode activated!",
    status: "💼 Open to AI/ML opportunities",
    lastUpdated: "Just now"
  };

  const sections = {
    about: { title: 'About Me', icon: <User className="w-5 h-5" />, color: '#FF6B9D' },
    skills: { title: 'Skills', icon: <Code className="w-5 h-5" />, color: '#FFA07A' },
    projects: { title: 'Projects', icon: <Briefcase className="w-5 h-5" />, color: '#98D8C8' },
    contact: { title: 'Contact', icon: <Mail className="w-5 h-5" />, color: '#FFD93D' }
  };

  const featuredProjects = [
    {
      name: "IntelliQuiz",
      description: "Offline chatbot supporting analysis of 30+ PDFs (1,000+ pages) with 85% semantic retrieval accuracy. Sub-500ms query latency with 100% offline processing.",
      tech: ["LangChain", "FAISS", "NLP"],
      highlight: "85% accuracy, <500ms latency"
    },
    {
      name: "Emotion Caller",
      description: "Real-time facial emotion detection at 25-30 FPS with 92-95% accuracy. Automated support trigger with <400ms inference latency.",
      tech: ["Computer Vision", "Deep Learning", "Python"],
      highlight: "92-95% accuracy, 25-30 FPS"
    },
    {
      name: "Recursive AI Executor",
      description: "AI-driven platform translating natural language to executable Python code with 92-95% success rate. 1.5s generation time, <800ms execution.",
      tech: ["FastAPI", "LLMs", "Python"],
      highlight: "92-95% success rate"
    },
    {
      name: "Facial Mood Detection",
      description: "OpenCV-based LBPH emotion classifier for 7 classes with 96.95% accuracy on CK+ dataset. <200ms inference time with CPU-only execution.",
      tech: ["OpenCV", "Computer Vision", "ML"],
      highlight: "96.95% accuracy"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-500 overflow-hidden relative">
      
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {candies.map(candy => (
          <div
            key={candy.id}
            className="absolute text-4xl animate-float"
            style={{
              left: `${candy.left}%`,
              animationDelay: `${candy.delay}s`,
              animationDuration: `${candy.duration}s`,
              fontSize: `${candy.size}px`,
              opacity: 0.6
            }}
          >
            {candy.emoji}
          </div>
        ))}
      </div>

      <div className="relative z-10">
        
        <header className="text-center pt-16 pb-8 px-4">
          <div className="inline-block bg-white/20 backdrop-blur-lg rounded-full p-6 mb-6 shadow-2xl border-4 border-white/40 animate-bounce-slow">
            <Sparkles className="w-16 h-16 text-yellow-300" />
          </div>
          <h1 className="text-6xl font-black text-white mb-4 drop-shadow-lg candy-text">
            Suraj Madhavarapu
          </h1>
          <p className="text-2xl text-white/90 font-semibold">
            🤖 AI Engineer | Machine Learning Enthusiast | Automation Expert
          </p>
          
          <div className="mt-6 inline-block bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-xl border-4 border-yellow-300 animate-pulse-slow">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
              <div className="text-left">
                <p className="text-sm text-gray-600 font-semibold">LIVE NOW</p>
                <p className="text-lg font-bold text-gray-800">{liveStatus.currentProject}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {liveStatus.mood} • {liveStatus.status}
                </p>
              </div>
            </div>
          </div>
        </header>

        <nav className="flex justify-center gap-4 px-4 mb-12 flex-wrap">
          {Object.entries(sections).map(([key, section]) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all transform hover:scale-110 shadow-lg border-4 ${
                activeSection === key
                  ? 'bg-white text-gray-800 border-white scale-110'
                  : 'bg-white/20 text-white border-white/40 hover:bg-white/30'
              }`}
              style={{
                boxShadow: activeSection === key ? `0 0 30px ${section.color}` : 'none'
              }}
            >
              {section.icon}
              <span>{section.title}</span>
            </button>
          ))}
        </nav>

        <div className="max-w-6xl mx-auto px-4 pb-20">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border-8 border-white/60">
            
            {activeSection === 'about' && (
              <div className="animate-fadeIn">
                <h2 className="text-4xl font-black text-gray-800 mb-6 flex items-center gap-3">
                  <span className="text-5xl">🍬</span> About Me
                </h2>
                <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                  <p>
                    Hey there! I'm Suraj, an AI Engineer passionate about building intelligent systems that solve real-world problems. 
                    Currently pursuing B.Tech in AI & Data Science at BV Raju Institute of Technology with a CGPA of 8.11.
                  </p>
                  <p>
                    I specialize in Machine Learning, Deep Learning, Computer Vision, and NLP. I love creating offline AI systems, 
                    working with LLMs, and building scalable applications. My projects range from real-time emotion detection to 
                    AI-powered code generation platforms!
                  </p>
                  <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-6 mt-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">🎯 Quick Facts</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>📍 Location: Hyderabad, Telangana, India</li>
                      <li>🎓 Education: B.Tech in AI & Data Science (CGPA: 8.11)</li>
                      <li>💼 Role: AI Engineer & ML Enthusiast</li>
                      <li>🏆 Leadership: Treasurer at Infiniti-Tech Club, organized 400+ participant hackathon</li>
                      <li>🌟 Passion: Applied AI, LLMs, Automation, Research-Oriented Projects</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'skills' && (
              <div className="animate-fadeIn">
                <h2 className="text-4xl font-black text-gray-800 mb-8 flex items-center gap-3">
                  <span className="text-5xl">🎨</span> Skills & Expertise
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {skills.map((skill, index) => (
                    <div 
                      key={index}
                      className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-3xl">{skill.icon}</span>
                        <h3 className="text-xl font-bold text-gray-800">{skill.name}</h3>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out animate-slideIn"
                          style={{
                            width: `${skill.level}%`,
                            backgroundColor: skill.color
                          }}
                        ></div>
                      </div>
                      <p className="text-right text-sm text-gray-600 mt-2 font-semibold">{skill.level}%</p>
                    </div>
                  ))}
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">🛠️ Tech Stack</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-700">
                    <div>
                      <p className="font-semibold text-purple-600 mb-2">Languages</p>
                      <p className="text-sm">Python (3 yrs), Java (2 yrs), SQL (2 yrs), Bash (1 yr)</p>
                    </div>
                    <div>
                      <p className="font-semibold text-blue-600 mb-2">AI/ML</p>
                      <p className="text-sm">TensorFlow, PyTorch, Scikit-learn, LangChain, FAISS</p>
                    </div>
                    <div>
                      <p className="font-semibold text-green-600 mb-2">Tools</p>
                      <p className="text-sm">Docker, AWS (EC2, S3), Git, FastAPI, Streamlit</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'projects' && (
              <div className="animate-fadeIn">
                <h2 className="text-4xl font-black text-gray-800 mb-8 flex items-center gap-3">
                  <span className="text-5xl">🚀</span> Featured Projects
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {featuredProjects.map((project, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105 hover:-rotate-1"
                    >
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">
                        {project.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tech.map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-3">
                        <p className="text-sm font-bold text-gray-800">✨ {project.highlight}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Github className="w-6 h-6" /> GitHub Repositories
                  </h3>
                  
                  {loading ? (
                    <div className="text-center py-8">
                      <div className="inline-block animate-spin text-6xl">🍭</div>
                      <p className="text-xl text-gray-600 mt-4">Loading repositories...</p>
                    </div>
                  ) : githubProjects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {githubProjects.map((project, index) => (
                        <div
                          key={project.id}
                          className="bg-white rounded-xl p-4 shadow hover:shadow-lg transition-all"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-lg font-bold text-gray-800 flex-1">
                              {project.name}
                            </h4>
                            {project.stargazers_count > 0 && (
                              <div className="flex items-center gap-1 text-yellow-500">
                                <Star className="w-4 h-4 fill-current" />
                                <span className="text-sm font-semibold">{project.stargazers_count}</span>
                              </div>
                            )}
                          </div>
                          <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                            {project.description || 'No description available'}
                          </p>
                          {project.language && (
                            <span className="inline-block px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-semibold mb-2">
                              {project.language}
                            </span>
                          )}
                          <a
                            href={project.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-semibold text-sm transition-colors"
                          >
                            View <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600 text-center py-4">No repositories found</p>
                  )}
                </div>
              </div>
            )}

            {activeSection === 'contact' && (
              <div className="animate-fadeIn">
                <h2 className="text-4xl font-black text-gray-800 mb-8 flex items-center gap-3">
                  <span className="text-5xl">💌</span> Let's Connect!
                </h2>
                <div className="text-center space-y-8">
                  <p className="text-xl text-gray-700">
                    I'm always excited to collaborate on AI/ML projects and discuss new opportunities!
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-6">
                    <a
                      href="mailto:surajmadhavarapu@gmail.com"
                      className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transform hover:scale-110 transition-all"
                    >
                      <Mail className="w-6 h-6" />
                      Email Me
                    </a>
                    
                    <a
                      href="https://github.com/SurajMadhavarapu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transform hover:scale-110 transition-all"
                    >
                      <Github className="w-6 h-6" />
                      GitHub
                    </a>
                    
                    <a
                      href="https://linkedin.com/in/madhavarapusuraj"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transform hover:scale-110 transition-all"
                    >
                      <Linkedin className="w-6 h-6" />
                      LinkedIn
                    </a>
                  </div>

                  <div className="mt-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">📬 Get in Touch!</h3>
                    <p className="text-gray-700 mb-4">
                      Whether it's about AI projects, collaboration opportunities, or just tech talk - 
                      I'd love to hear from you! 🍬
                    </p>
                    <div className="bg-white/80 rounded-xl p-4 inline-block">
                      <p className="text-sm text-gray-600">📧 surajmadhavarapu@gmail.com</p>
                      <p className="text-sm text-gray-600">📍 Hyderabad, Telangana, India</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(100vh) rotate(0deg);
          }
          50% {
            transform: translateY(-20vh) rotate(180deg);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            width: 0%;
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }

        .animate-float {
          animation: float linear infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }

        .animate-slideIn {
          animation: slideIn 1s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }

        .candy-text {
          text-shadow: 4px 4px 0px rgba(255, 107, 157, 0.7),
                       8px 8px 0px rgba(255, 160, 122, 0.5),
                       12px 12px 0px rgba(152, 216, 200, 0.3);
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default CandyPortfolio;
