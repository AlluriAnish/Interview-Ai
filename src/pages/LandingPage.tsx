import React from 'react';
import { Brain, Mic, BarChart3, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg, #0f0c29, #302b63, #24243e)', color:'white', fontFamily:'sans-serif'}}>
      <nav style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 40px'}}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <Brain color="#a855f7" size={32} />
          <span style={{fontSize:'24px', fontWeight:'bold', background:'linear-gradient(to right, #a855f7, #ec4899)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>InterviewAI</span>
        </div>
        <div style={{display:'flex', gap:'12px'}}>
          <button onClick={() => navigate('/login')} style={{padding:'8px 20px', background:'transparent', color:'white', border:'1px solid #a855f7', borderRadius:'999px', cursor:'pointer'}}>Login</button>
          <button onClick={() => navigate('/login')} style={{padding:'8px 20px', background:'#7c3aed', color:'white', border:'none', borderRadius:'999px', cursor:'pointer', fontWeight:'bold'}}>Get Started</button>
        </div>
      </nav>
      <div style={{textAlign:'center', padding:'80px 20px'}}>
        <div style={{display:'inline-block', background:'rgba(168,85,247,0.2)', padding:'6px 16px', borderRadius:'999px', color:'#c084fc', marginBottom:'24px'}}>🚀 AI-Powered Interview Practice</div>
        <h1 style={{fontSize:'64px', fontWeight:'900', lineHeight:'1.1', marginBottom:'20px'}}>
          Ace Your Next<br />
          <span style={{background:'linear-gradient(to right, #a855f7, #ec4899, #ef4444)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>Interview</span>
        </h1>
        <p style={{color:'#9ca3af', fontSize:'20px', maxWidth:'600px', margin:'0 auto 40px'}}>Practice with AI, get instant feedback, and land your dream job.</p>
        <div style={{display:'flex', gap:'16px', justifyContent:'center'}}>
          <button onClick={() => navigate('/login')} style={{display:'flex', alignItems:'center', gap:'8px', padding:'16px 32px', background:'linear-gradient(to right, #7c3aed, #db2777)', border:'none', borderRadius:'999px', color:'white', fontSize:'18px', fontWeight:'bold', cursor:'pointer'}}>
            Start Practicing <ArrowRight size={20} />
          </button>
          <button style={{padding:'16px 32px', border:'1px solid #7c3aed', borderRadius:'999px', background:'transparent', color:'white', fontSize:'18px', fontWeight:'bold', cursor:'pointer'}}>Watch Demo</button>
        </div>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'24px', maxWidth:'1000px', margin:'0 auto', padding:'40px 20px'}}>
        {[
          { icon: <Brain size={36} color="#a855f7" />, title: 'AI Questions', desc: 'Real interview questions tailored to your role.' },
          { icon: <Mic size={36} color="#ec4899" />, title: 'Voice & Text', desc: 'Answer via voice or text like a real interview.' },
          { icon: <BarChart3 size={36} color="#60a5fa" />, title: 'Instant Feedback', desc: 'Get detailed scores on every answer instantly.' },
        ].map((f, i) => (
          <div key={i} style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'16px', padding:'32px'}}>
            <div style={{marginBottom:'16px'}}>{f.icon}</div>
            <h3 style={{fontSize:'20px', fontWeight:'bold', marginBottom:'8px'}}>{f.title}</h3>
            <p style={{color:'#9ca3af'}}>{f.desc}</p>
          </div>
        ))}
      </div>
      <div style={{maxWidth:'1000px', margin:'0 auto', padding:'40px 20px', textAlign:'center'}}>
        <h2 style={{fontSize:'32px', fontWeight:'bold', marginBottom:'40px'}}>Choose Your Interview Type</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'16px'}}>
          {['Frontend Dev', 'Backend Dev', 'Data Science', 'HR Round'].map((type, i) => (
            <div key={i} onClick={() => navigate('/login')} style={{background:'linear-gradient(135deg, #4c1d95, #5b21b6)', borderRadius:'12px', padding:'24px', cursor:'pointer'}}>
              <Star color="#facc15" size={28} style={{margin:'0 auto 12px'}} />
              <p style={{fontWeight:'600'}}>{type}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{textAlign:'center', padding:'40px', color:'#6b7280', fontSize:'14px'}}>© 2025 InterviewAI. Built with React + Claude AI.</div>
    </div>
  );
}