import React, { useState, useRef, useEffect } from 'react';
import { SYSTEM_PROMPT } from './knowledge.js';

const SUGGESTED_QUESTIONS = [
  'Why should I hire you?',
  'What did you do at Sysco LABS?',
  'Tell me about your AI experience.',
  'What projects have you built?',
  'What are your strongest skills?',
  'What makes you unique?',
];

const MOCK_ANSWERS = {
  'Why should I hire you?': "I combine Business Analysis experience, technical skills, and AI expertise. At Sysco LABS, I worked with Agile teams, stakeholders, and enterprise-scale systems while building strong analytical and communication skills. I'm a fast learner who enjoys solving problems and creating impactful products.",
  'What did you do at Sysco LABS?': "I completed a 6-month Business Analyst internship at Sysco LABS Sri Lanka. I worked on requirement gathering, user stories, stakeholder communication, backlog refinement, and Agile delivery using Jira and Confluence. I also contributed to warehouse software modernization initiatives for Sysco in the US.",
  'Tell me about your AI experience.': 'I have completed certifications in IBM AI Fundamentals, MongoDB GenAI Developer, and Deploying & Evaluating GenAI Applications. I actively use AI for software development and problem-solving and hosted a Vibe Coding session called "Concept to Creation in 60 Minutes" to demonstrate AI-assisted development.',
  'What projects have you built?': "I've built projects across web, mobile, and IoT. My main projects are QuickShop, an Android grocery app; Potted Plant SL, a plant-selling website; and Automated Apparel Fabric Differentiation, an IoT-based research project using machine learning and sensor data.",
  'What are your strongest skills?': "My strongest skills are Business Analysis, Stakeholder Management, Agile Methodologies, Jira, Confluence, SQL, Problem Solving, and AI. I enjoy bridging business requirements with technical solutions and working with teams to deliver valuable products.",
  'What makes you unique?': "I combine Business Analysis, software development, and AI into one skill set. I can understand business needs, communicate with stakeholders, and also understand the technical side of building products. I'm curious, proactive, and passionate about using technology to create meaningful impact.",
};

const FALLBACK = "I don't have enough information about that yet.";

export default function AskAishcharya() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi, I'm Ask Aishcharya — ask me anything about her experience, projects, or skills." },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(text) {
    const question = text ?? input;
    if (!question.trim() || loading) return;

    const userMsg = { role: 'user', text: question };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    // Check for mock answer first to handle local dev without API
    if (MOCK_ANSWERS[question]) {
      setTimeout(() => {
        setMessages((m) => [...m, { role: 'assistant', text: MOCK_ANSWERS[question] }]);
        setLoading(false);
      }, 600);
      return;
    }

    try {
      const apiMessages = nextMessages
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .map((m) => ({ role: m.role, content: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages, systemPrompt: SYSTEM_PROMPT }),
      });

      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      setMessages((m) => [...m, { role: 'assistant', text: data.text || FALLBACK }]);
    } catch (err) {
      setMessages((m) => [...m, { role: 'assistant', text: FALLBACK }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close Ask Aishcharya chat' : 'Open Ask Aishcharya chat'}
        className="fixed bottom-6 right-6 z-50 bg-blueprint-amber text-blueprint-ink font-mono text-xs uppercase tracking-wider px-5 py-3 rounded-sm shadow-lg hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blueprint-line"
      >
        {open ? 'Close' : 'Ask Aishcharya'}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[92vw] max-w-sm h-[70vh] max-h-[560px] bg-blueprint-ink border border-blueprint-line/30 flex flex-col shadow-2xl">
          <div className="px-4 py-3 border-b border-blueprint-line/20 bg-blueprint-ink flex justify-between items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blueprint-line">Ask Aishcharya</p>
              <p className="text-[11px] text-blueprint-slate mt-0.5">Answers based only on her resume & profile</p>
            </div>
            <button 
              onClick={() => setOpen(false)}
              className="text-blueprint-line hover:text-blueprint-amber p-1 transition-colors"
              aria-label="Minimize chat"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-4 bg-blueprint-ink/50">
            {messages.map((m, i) => (
              <div key={i} className={`text-sm leading-relaxed ${m.role === 'user' ? 'text-blueprint-paper' : 'text-blueprint-slate'}`}>
                <span className="font-mono text-[9px] uppercase tracking-wider block mb-1 text-blueprint-line/50">
                  {m.role === 'user' ? 'Query' : 'Aishcharya AI'}
                </span>
                <div className={`${m.role === 'assistant' ? 'border-l-2 border-blueprint-amber/30 pl-3' : ''}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-blueprint-amber/60 font-mono text-[10px]">
                <span className="animate-pulse">●</span> Processing request…
              </div>
            )}
          </div>

          <div className="px-4 py-3 border-t border-blueprint-line/20 bg-blueprint-ink">
            <p className="font-mono text-[10px] uppercase tracking-widest text-blueprint-line/40 mb-3 text-center">Suggested Topics</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-left font-mono text-[9px] leading-tight px-2 py-2 border border-blueprint-line/15 text-blueprint-line/80 hover:border-blueprint-amber/40 hover:text-blueprint-amber transition-all rounded-sm bg-blueprint/30"
                >
                  {q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about my background..."
                className="flex-1 bg-blueprint/50 text-blueprint-paper text-sm px-3 py-2 border border-blueprint-line/20 focus:border-blueprint-amber/50 focus:outline-none transition-colors placeholder:text-blueprint-slate/30"
              />
              <button
                type="submit"
                disabled={loading}
                className="font-mono text-[10px] uppercase px-4 py-2 bg-blueprint-line/20 text-blueprint-line hover:bg-blueprint-amber hover:text-blueprint-ink transition-all disabled:opacity-30 border border-blueprint-line/20"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
