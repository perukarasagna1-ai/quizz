import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain, Mail, MapPin, Phone, Send, CheckCircle2,
  Shield, FileText, Users, Sparkles, ArrowRight
} from 'lucide-react';

export const AboutPage = () => (
  <div className="pt-24 pb-20 min-h-screen">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass-card p-8 sm:p-12 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-sm font-semibold mb-4">
          <Sparkles className="w-4 h-4" /> About QuizMaster
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Making Learning Interactive, Measurable & Fun
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
          QuizMaster is a modern online quiz and skill-assessment platform built for students, developers, and lifelong learners. From core programming languages and computer science to general knowledge and AI, we help you test your understanding and track real progress over time.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Brain, title: 'Curated Question Banks', desc: 'Carefully crafted multiple-choice questions across 10 core subjects with detailed answer explanations.' },
            { icon: Users, title: 'Community & Leaderboards', desc: 'Compete fairly on global leaderboards, maintain daily learning streaks, and earn achievement badges.' },
            { icon: Shield, title: 'Real-Time Analytics', desc: 'Track your quiz history, average scores, and growth trends from your personalized dashboard.' },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/10">
              <item.icon className="w-8 h-8 text-violet-500 mb-3" />
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/categories" className="btn-primary inline-flex items-center gap-2">
            Explore Categories <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Get in Touch
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Have a question, feedback, or suggestion for a new quiz category? Send us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {[
              { icon: Mail, label: 'Email', value: 'support@quizmaster.edu' },
              { icon: Phone, label: 'Support Hours', value: 'Mon – Fri, 9:00 AM – 6:00 PM' },
              { icon: MapPin, label: 'Headquarters', value: 'Remote / Global EdTech Team' },
            ].map((item, i) => (
              <div key={i} className="glass-card p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">{item.label}</p>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 glass-card p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Message Received!
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Thank you for reaching out. Our team will review your message shortly.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Your Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      placeholder="Jane Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="input-field"
                    placeholder="How can we help?"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="input-field"
                    placeholder="Write your message here..."
                    required
                  />
                </div>
                <button type="submit" className="btn-primary inline-flex items-center gap-2">
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const PrivacyPage = () => (
  <div className="pt-24 pb-20 min-h-screen">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass-card p-8 sm:p-12 space-y-6">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-violet-500" />
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Privacy Policy</h1>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">Last updated: {new Date().getFullYear()}</p>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Information We Collect</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            When you create a QuizMaster account, we store your name, email address, securely hashed password, quiz attempts, scores, bookmarks, and earned achievements so your dashboard and leaderboard stats stay accurate.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. How We Use Your Data</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Your data is used solely to authenticate your session, personalize your learning dashboard, calculate streaks and badges, and display rankings on the platform leaderboard. We never sell personal data to third parties.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">3. Security</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Passwords are hashed using bcrypt and API requests are protected using signed JSON Web Tokens (JWT) and role-based access controls.
          </p>
        </section>
      </div>
    </div>
  </div>
);

export const TermsPage = () => (
  <div className="pt-24 pb-20 min-h-screen">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass-card p-8 sm:p-12 space-y-6">
        <div className="flex items-center gap-3">
          <FileText className="w-8 h-8 text-violet-500" />
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Terms of Service</h1>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">Last updated: {new Date().getFullYear()}</p>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Acceptable Use</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            QuizMaster is designed for educational practice and fair competition. Users must not attempt to bypass quiz timers, submit automated attempts, or tamper with platform APIs.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. Accounts & Content</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            You are responsible for maintaining the confidentiality of your account credentials. Administrators may manage quiz content, categories, and user accounts to maintain platform quality.
          </p>
        </section>
      </div>
    </div>
  </div>
);
