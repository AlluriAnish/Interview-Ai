import React from 'react';
import { Brain, BarChart3, Clock, Star, ArrowRight, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg, #0f0c29, #302b63, #24243e)', fontFamily:'sans-serif', color:'white'}}>
      <nav style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 40px', borderBottom:'1px solid rgba(255,255,255,0.1)'}}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <Brain color="#a855f7" size={28} />
          <span style={{fontSize:'20px', fontWeight:'bold', background:'linear-gradient(to right, #a855f7, #ec4899)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>InterviewAI</span>
        </div>
        <div style={{display:'flex', alignItems:'center', gap:'16px'}}>
          <div style={{display:'flex', alignItems:'center', gap:'8px', color:'#9ca3af'}}>
            <User size={18} /><span>Hello, Anish 👋</span>
          </div>
          <button onClick={() => navigate('/')} style={{display:'flex', alignItems:'center', gap:'6px', padding:'8px 16px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'999px', color:'#9ca3af', cursor:'pointer'}}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>
      <div style={{maxWidth:'1100px', margin:'0 auto', padding:'40px 20px'}}>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'20px', marginBottom:'40px'}}>
          {[
            { icon: <BarChart3 color="#a855f7" size={28} />, label:'Interviews Done', value:'12' },
            { icon: <Star color="#facc15" size={28} />, label:'Avg Score', value:'78%' },
            { icon: <Clock color="#60a5fa" size={28} />, label:'Hours Practiced', value:'8.5' },
          ].map((stat, i) => (
            <div key={i} style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'16px', padding:'28px', display:'flex', alignItems:'center', gap:'16px'}}>
              {stat.icon}
              <div>
                <p style={{color:'#9ca3af', fontSize:'13px', marginBottom:'4px'}}>{stat.label}</p>
                <p style={{fontSize:'28px', fontWeight:'bold'}}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:'linear-gradient(135deg, #4c1d95, #7c3aed)', borderRadius:'20px', padding:'40px', marginBottom:'40px', textAlign:'center'}}>
          <h2 style={{fontSize:'28px', fontWeight:'bold', marginBottom:'12px'}}>Ready for your next interview?</h2>
          <p style={{color:'#c4b5fd', marginBottom:'24px'}}>Choose a category and start practicing with AI right now!</p>
          <button onClick={() => navigate('/interview')} style={{display:'inline-flex', alignItems:'center', gap:'8px', padding:'14px 32px', background:'white', color:'#7c3aed', borderRadius:'999px', border:'none', fontWeight:'bold', fontSize:'16px', cursor:'pointer'}}>
            Start Interview <ArrowRight size={18} />
          </button>
        </div>
        <h3 style={{fontSize:'20px', fontWeight:'bold', marginBottom:'20px'}}>Choose Interview Type</h3>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'16px', marginBottom:'40px'}}>
          {[
            { title:'Frontend Dev', icon:'💻', color:'#7c3aed' },
            { title:'Backend Dev', icon:'⚙️', color:'#db2777' },
            { title:'Data Science', icon:'📊', color:'#2563eb' },
            { title:'HR Round', icon:'🤝', color:'#059669' },
          ].map((type, i) => (
            <div key={i} onClick={() => navigate('/interview')} style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'16px', padding:'24px', textAlign:'center', cursor:'pointer'}}>
              <div style={{fontSize:'36px', marginBottom:'12px'}}>{type.icon}</div>
              <p style={{fontWeight:'600'}}>{type.title}</p>
            </div>
          ))}
        </div>
        <h3 style={{fontSize:'20px', fontWeight:'bold', marginBottom:'20px'}}>Recent Sessions</h3>
        <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
          {[
            { type:'Frontend Dev', score:85, date:'Today', status:'Completed' },
            { type:'HR Round', score:72, date:'Yesterday', status:'Completed' },
            { type:'Data Science', score:90, date:'2 days ago', status:'Completed' },
          ].map((session, i) => (
            <div key={i} style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'14px', padding:'20px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <p style={{fontWeight:'600', marginBottom:'4px'}}>{session.type}</p>
                <p style={{color:'#9ca3af', fontSize:'13px'}}>{session.date}</p>
              </div>
              <div style={{display:'flex', alignItems:'center', gap:'16px'}}>
                <div style={{textAlign:'center'}}>
                  <p style={{color:'#a855f7', fontWeight:'bold', fontSize:'20px'}}>{session.score}%</p>
                  <p style={{color:'#9ca3af', fontSize:'12px'}}>Score</p>
                </div>
                <span style={{padding:'6px 14px', background:'rgba(16,185,129,0.2)', color:'#34d399', borderRadius:'999px', fontSize:'13px'}}>{session.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}