import { useState, useEffect } from 'react'
import { ChevronRight, MapPin, Phone, Mail, Calendar, Users, BookOpen, Award, Sparkles, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function CollegeInfoPage() {
  const navigate = useNavigate()
  const [activeCircular, setActiveCircular] = useState(0)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const collegeInfo = {
    name: 'Dream University',
    tagline: 'Excellent Education With Us',
    founded: '2010',
    students: '5,400+',
    faculty: '250+',
    programs: '45+',
    location: 'New Delhi, India',
    phone: '+91-11-4567-8900',
    email: 'info@dreamuniversity.edu.in',
    description: 'Dream University is a premier educational institution dedicated to providing world-class education and fostering innovation, creativity, and excellence among its students. With state-of-the-art facilities and experienced faculty, we strive to develop leaders and professionals who contribute positively to society.'
  }

  const circulars = [
    {
      id: 1,
      title: 'Semester Exam Schedule Announced',
      date: '2026-02-10',
      description: 'The semester examinations for all undergraduate and postgraduate programs have been scheduled. Detailed timetables are available on the student portal.',
      category: 'Academic'
    },
    {
      id: 2,
      title: 'Annual Sports Festival 2026',
      date: '2026-02-15',
      description: 'Dream University is hosting its annual sports festival with multiple events and competitions. All students are encouraged to participate.',
      category: 'Sports'
    },
    {
      id: 3,
      title: 'Internship Program Registration Open',
      date: '2026-02-08',
      description: 'Registration for summer internship program is now open. Industry partnerships include leading tech companies and multinational corporations.',
      category: 'Internship'
    },
    {
      id: 4,
      title: 'Campus Placement Drive',
      date: '2026-02-20',
      description: 'Top companies will be visiting campus for recruitment. Final year students are requested to register on the placement portal.',
      category: 'Placement'
    },
    {
      id: 5,
      title: 'Workshop: AI and Machine Learning',
      date: '2026-02-25',
      description: 'Join us for a comprehensive workshop on AI and ML fundamentals conducted by industry experts.',
      category: 'Workshop'
    }
  ]

  const galleryPhotos = [
    {
      id: 1,
      title: 'Main Campus Building',
      url: 'https://images.pexels.com/photos/2318904/pexels-photo-2318904.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'Campus'
    },
    {
      id: 2,
      title: 'Modern Library Complex',
      url: 'https://images.pexels.com/photos/3475523/pexels-photo-3475523.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'Facilities'
    },
    {
      id: 3,
      title: 'Advanced Science Lab',
      url: 'https://images.pexels.com/photos/3944457/pexels-photo-3944457.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'Facilities'
    },
    {
      id: 4,
      title: 'Premium Sports Ground',
      url: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'Sports'
    },
    {
      id: 5,
      title: 'Grand Auditorium Hall',
      url: 'https://images.pexels.com/photos/2651316/pexels-photo-2651316.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'Facilities'
    },
    {
      id: 6,
      title: 'Student Activity Center',
      url: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'Campus'
    },
    {
      id: 7,
      title: 'High-Tech Computer Lab',
      url: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'Facilities'
    },
    {
      id: 8,
      title: 'Premium Campus Cafe',
      url: 'https://images.pexels.com/photos/3407857/pexels-photo-3407857.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'Campus'
    },
  ]

  const stats = [
    { icon: Users, label: 'Students', value: collegeInfo.students, color: 'from-blue-500 to-blue-600' },
    { icon: BookOpen, label: 'Faculty', value: collegeInfo.faculty, color: 'from-purple-500 to-purple-600' },
    { icon: Award, label: 'Programs', value: collegeInfo.programs, color: 'from-green-500 to-green-600' },
    { icon: Calendar, label: 'Founded', value: collegeInfo.founded, color: 'from-orange-500 to-orange-600' },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden">
      {/* Background - Subtle Gradient */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-100/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-200/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation Bar - Minimal */}
      <nav className="relative z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-xl font-bold text-green-900">
              Dream University
            </div>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="px-4 py-2 bg-gradient-to-r from-green-50 to-green-900 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300"
          >
            Login
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Hero Section - Minimal Premium */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <div>
            <p className="text-sm text-green-900 font-light uppercase tracking-widest mb-6">Excellence in Education</p>
            <h1 className="text-6xl md:text-7xl font-bold text-green-900 leading-tight mb-6">
              {collegeInfo.name}
            </h1>
            <p className="text-lg text-gray-700 font-light max-w-2xl mx-auto leading-relaxed">
              {collegeInfo.tagline}
            </p>
          </div>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            {collegeInfo.description}
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-6">
            <button
              onClick={() => navigate('/login')}
              className="px-8 py-3 bg-gradient-to-r from-green-50 to-green-900 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
            >
              Login
            </button>
            <button
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
              className="px-8 py-3 border-2 border-green-900 text-green-900 rounded-lg font-medium hover:bg-green-50 hover:border-green-800 transition-all duration-300 flex items-center gap-2 group"
            >
              Learn More
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section - Minimal */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 hover:border-gray-300 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-green-900 opacity-0 group-hover:opacity-3 transition-opacity"></div>
                <div className="relative z-10">
                  <p className="text-gray-500 text-xs font-light uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* College Info Section - Minimal */}
      <section className="relative z-10 py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-green-900">
            Contact Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: MapPin, label: 'Location', value: collegeInfo.location, color: 'from-green-50 to-green-900' },
              { icon: Phone, label: 'Phone', value: collegeInfo.phone, color: 'from-green-50 to-green-900' },
              { icon: Mail, label: 'Email', value: collegeInfo.email, color: 'from-green-50 to-green-900' },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 hover:border-gray-300 transition-all shadow-sm hover:shadow-md">
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-3 transition-opacity`}></div>
                  <div className="relative z-10">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm uppercase tracking-wide">{item.label}</h3>
                      <p className="text-gray-600 text-sm">{item.value}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Announcements Section - Minimal */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-900">
            Latest Announcements
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{circulars[activeCircular].title}</h3>
                    <span className="px-2 py-1 rounded text-xs font-medium text-green-700 bg-green-100">
                      {circulars[activeCircular].category}
                    </span>
                  </div>
                  <p className="text-gray-600 text-xs mb-4">
                    {new Date(circulars[activeCircular].date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">{circulars[activeCircular].description}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {circulars.map((circular, idx) => (
                <button
                  key={circular.id}
                  onClick={() => setActiveCircular(idx)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    activeCircular === idx
                      ? 'bg-gradient-to-r from-green-100 to-green-200 border-green-400'
                      : 'bg-white border-gray-200 hover:border-green-300'
                  }`}
                >
                  <p className="font-medium text-gray-900 text-xs line-clamp-2">{circular.title}</p>
                  <p className={`text-xs mt-1 ${activeCircular === idx ? 'text-green-700 font-medium' : 'text-gray-500'}`}>
                    {new Date(circular.date).toLocaleDateString()}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section - Moving Carousel */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-900">
            Campus Gallery
          </h2>
          
          {/* Moving Carousel Container */}
          <div className="relative overflow-hidden rounded-xl bg-gray-100">
            <div className="flex animate-scroll gap-4 py-6 px-4">
              {/* Original images */}
              {galleryPhotos.map((photo, idx) => (
                <div
                  key={`original-${idx}`}
                  className="group relative overflow-hidden rounded-xl flex-shrink-0 w-64 h-48 border border-gray-200 cursor-pointer hover:shadow-2xl transition-all duration-300"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex flex-col justify-end p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-semibold text-sm">{photo.title}</p>
                    <p className="text-xs text-gray-300">{photo.category}</p>
                  </div>
                </div>
              ))}
              
              {/* Duplicate images for seamless loop */}
              {galleryPhotos.map((photo, idx) => (
                <div
                  key={`duplicate-${idx}`}
                  className="group relative overflow-hidden rounded-xl flex-shrink-0 w-64 h-48 border border-gray-200 cursor-pointer hover:shadow-2xl transition-all duration-300"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex flex-col justify-end p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-semibold text-sm">{photo.title}</p>
                    <p className="text-xs text-gray-300">{photo.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-256px * 8 - 16px * 8));
            }
          }
          
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
          
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
      </section>

      {/* CTA Section - Minimal Premium */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-50 to-green-900 border border-green-300/30 p-12 text-center">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4 text-white">Ready to Transform Your Future?</h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto font-light">
                Join thousands of students building their careers at Dream University
              </p>
              <button
                onClick={() => navigate('/login')}
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-green-900 font-medium rounded-lg hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 border-2 border-white"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200 bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-gray-900 font-semibold mb-4 text-sm uppercase tracking-wide">About</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-green-700 transition">About Us</a></li>
                <li><a href="#" className="hover:text-green-700 transition">Departments</a></li>
                <li><a href="#" className="hover:text-green-700 transition">Faculty</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold mb-4 text-sm uppercase tracking-wide">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-green-700 transition">Library</a></li>
                <li><a href="#" className="hover:text-green-700 transition">Support</a></li>
                <li><a href="#" className="hover:text-green-700 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold mb-4 text-sm uppercase tracking-wide">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-green-700 transition">Email</a></li>
                <li><a href="#" className="hover:text-green-700 transition">Phone</a></li>
                <li><a href="#" className="hover:text-green-700 transition">Address</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-xs text-gray-600">
            <p>&copy; 2026 Dream University. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
