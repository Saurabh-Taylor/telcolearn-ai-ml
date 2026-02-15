'use client';

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    // Scroll listener for scroll-to-top button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);

    // Add smooth scroll with offset for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href') || '');
        if (target) {
          const offset = 80;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-950 text-slate-200">
      {/* HERO */}
      <header className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=2070&q=80"
          alt="AI Telecom Background"
          fill
          className="object-cover opacity-30"
          priority
          quality={80}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950"></div>

        <div className="relative z-10 max-w-5xl space-y-8">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-6 py-2 rounded-full border border-white/10 glass animate-float">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
            <span className="text-purple-300 font-semibold text-sm uppercase tracking-wide">
              AI-Driven Networks • Feb 2026 • Limited Seats
            </span>
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white animate-fade-in">
            Hands-On{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 gradient-shimmer">
              AI/ML in 5G Networks
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto animate-fade-in animation-delay-200">
            AI for RAN • Core • SON • Optimization • GenAI in Telecom<br />
            Built for <span className="text-purple-300 font-semibold">working telecom engineers</span>
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center pt-6 animate-fade-in animation-delay-300">
            <a
              href="#pricing"
              className="group px-8 py-4 text-lg font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">Secure Your Seat</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>

            <span className="text-orange-300 font-semibold flex items-center justify-center animate-pulse">
              ⚠ Only 20 Seats Available
            </span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-24 space-y-32">
        {/* OVERVIEW */}
        <section ref={addToRefs} className="grid md:grid-cols-2 gap-16 opacity-0">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Who This Program Is For</h2>
            <ul className="space-y-4">
              {[
                "✔ 4G/5G Core & RAN engineers",
                "✔ Network optimization engineers",
                "✔ Telecom analytics professionals",
                "✔ Open RAN / MEC / Private 5G teams"
              ].map((item, idx) => (
                <li
                  key={idx}
                  className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl card-hover hover:border-purple-500/50 transition-all"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">What Makes This Different</h2>
            <ul className="space-y-4">
              {[
                "Telecom-first AI training",
                "Real 5G network scenarios",
                "Deployable AI models",
                "SON & autonomous networks focus"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3 card-hover p-2 rounded-lg hover:bg-slate-900/40 transition-all">
                  <span className="text-purple-400">✔</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* LEARNING OUTCOMES */}
        <section ref={addToRefs} className="bg-slate-900 border border-slate-800 rounded-3xl p-12 shadow-2xl card-hover opacity-0 hover:border-purple-500/30 transition-all">
          <h2 className="text-3xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">What You Will Be Able To Do</h2>
          <ul className="grid md:grid-cols-2 gap-4 text-slate-300">
            {[
              "✔ Predict congestion & faults",
              "✔ Build anomaly detection models",
              "✔ Forecast traffic using AI",
              "✔ Deploy telecom AI pipelines",
              "✔ Implement AI-driven SON",
              "✔ Work with telecom datasets"
            ].map((item, idx) => (
              <li key={idx} className="hover:text-purple-300 transition-colors duration-200 hover:translate-x-2 transform">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* WEEK PLAN */}
        <section ref={addToRefs} className="opacity-0">
          <h2 className="text-3xl font-bold text-white mb-10 text-center bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">8-Week Hands-On Journey</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                week: "Week 1", 
                topic: "5G Fundamentals & KPIs", 
                gradient: "from-blue-600 to-cyan-500",
                icon: (
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                )
              },
              { 
                week: "Week 2", 
                topic: "Signaling & Open RAN", 
                gradient: "from-purple-600 to-pink-500",
                icon: (
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                )
              },
              { 
                week: "Week 3", 
                topic: "Python & Data Processing", 
                gradient: "from-green-600 to-teal-500",
                icon: (
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                )
              },
              { 
                week: "Week 4", 
                topic: "Machine Learning Models", 
                gradient: "from-orange-600 to-red-500",
                icon: (
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                )
              },
              { 
                week: "Week 5", 
                topic: "Deep Learning & Anomaly Detection", 
                gradient: "from-indigo-600 to-purple-500",
                icon: (
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                )
              },
              { 
                week: "Week 6", 
                topic: "Optimization & NLP", 
                gradient: "from-yellow-600 to-orange-500",
                icon: (
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )
              },
              { 
                week: "Week 7", 
                topic: "SON & Deployment", 
                gradient: "from-pink-600 to-rose-500",
                icon: (
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                )
              },
              { 
                week: "Week 8", 
                topic: "Generative AI & 6G", 
                gradient: "from-cyan-600 to-blue-500",
                icon: (
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                )
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative bg-slate-900 rounded-xl border border-slate-800 card-hover animate-slide-up aspect-square overflow-hidden group"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
                
                {/* Decorative circles */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${item.gradient} opacity-10 rounded-full blur-2xl`}></div>
                <div className={`absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br ${item.gradient} opacity-10 rounded-full blur-2xl`}></div>
                
                {/* Content */}
                <div className="relative p-6 h-full flex flex-col items-center justify-center text-center">
                  <div className={`text-white/80 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <div className="font-bold text-white text-lg mb-2">{item.week}</div>
                  <div className="text-slate-400 text-sm leading-snug">{item.topic}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section ref={addToRefs} id="pricing" className="opacity-0">
          <div className="bg-gradient-to-br from-slate-900 to-slate-900 border border-slate-800 rounded-3xl p-12 card-hover hover:border-purple-500/30 transition-all">
            <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-2">Program Fee</h3>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl font-extrabold text-white">₹45,000</span>
              <span className="text-slate-400">8-week hands-on program</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-slate-300 mb-8">
              {[
                "✔ 16 Live Sessions",
                "✔ Final AI Project",
                "✔ Telecom datasets",
                "✔ Recordings available"
              ].map((item, idx) => (
                <span key={idx} className="hover:text-purple-300 transition-colors hover:translate-x-1 transform duration-200">
                  {item}
                </span>
              ))}
            </div>

            <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-6 flex justify-between items-center hover:bg-orange-500/15 transition-all mb-8">
              <span className="text-orange-300 font-semibold">⚠ Only 20 Seats Available</span>
              <span className="text-sm text-orange-400">Small batch mentoring</span>
            </div>

            {/* Compact Contact Button */}
            <a
              href="https://telcolearn.com/contact.html"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 px-8 py-4 rounded-xl text-lg font-bold text-white shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="relative z-10">Contact Us Now</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Future-Ready Telecom Skills</h2>
        <p className="text-slate-400 mb-8">AI-Driven Autonomous Networks Are The Future</p>

        <a
          href="https://telcolearn.com/contact.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-slate-950 font-bold py-3 px-8 rounded-full hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
        >
          Contact Organizer
        </a>

        <div className="mt-12 text-slate-600 text-sm">
          © 2026 TelcoLearn Services. All rights reserved.
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-purple-600 hover:bg-purple-500 text-white p-4 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 z-50 hover:scale-110 group"
          aria-label="Scroll to top"
        >
          <svg className="w-6 h-6 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </div>
  );
}
