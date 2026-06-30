import React, { useState } from 'react';
import { Brain, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message.replace('Firebase: ', ''));
    }
    setLoading(false);
  };

  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg, #0f0c29, #302b63, #24243e)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'sans-serif'}}>
      <div style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'24px', padding:'48px', width:'100%', maxWidth:'420px'}}>
        <div style={{textAlign:'center', marginBottom:'32px'}}>
          <Brain color="#a855f7" size={48} style={{margin:'0 auto 12px'}} />
          <h1 style={{color:'white', fontSize:'28px', fontWeight:'bold'}}>InterviewAI</h1>
          <p style={{color:'#9ca3af', fontSize:'14px'}}>{isLogin ? 'Welcome back! Ready to practice?' : 'Start your interview journey'}</p>
        </div>

        <div style={{display:'flex', background:'rgba(255,255,255,0.05)', borderRadius:'999px', padding:'4px', marginBottom:'24px'}}>
          <button onClick={() => { setIsLogin(true); setError(''); }} style={{flex:1, padding:'10px', borderRadius:'999px', border:'none', cursor:'pointer', fontWeight:'bold', background: isLogin ? '#7c3aed' : 'transparent', color: isLogin ? 'white' : '#9ca3af'}}>Login</button>
          <button onClick={() => { setIsLogin(false); setError(''); }} style={{flex:1, padding:'10px', borderRadius:'999px', border:'none', cursor:'pointer', fontWeight:'bold', background: !isLogin ? '#7c3aed' : 'transparent', color: !isLogin ? 'white' : '#9ca3af'}}>Sign Up</button>
        </div>

        {error && (
          <div style={{background:'rgba(239,68,68,0.15)', border:'1px solid rgba(239,68,68,0.3)', borderRadius:'10px', padding:'10px 14px', marginBottom:'16px', color:'#fca5a5', fontSize:'13px'}}>
            {error}
          </div>
        )}

        <div style={{display:'flex', flexDirection:'column', gap:'16px'}}>
          {!isLogin && (
            <div style={{position:'relative'}}>
              <User color="#a855f7" size={18} style={{position:'absolute', left:'14px', top:'14px'}} />
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" style={{width:'100%', padding:'14px 14px 14px 42px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'12px', color:'white', fontSize:'15px', outline:'none', boxSizing:'border-box'}} />
            </div>
          )}
          <div style={{position:'relative'}}>
            <Mail color="#a855f7" size={18} style={{position:'absolute', left:'14px', top:'14px'}} />
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email Address" style={{width:'100%', padding:'14px 14px 14px 42px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'12px', color:'white', fontSize:'15px', outline:'none', boxSizing:'border-box'}} />
          </div>
          <div style={{position:'relative'}}>
            <Lock color="#a855f7" size={18} style={{position:'absolute', left:'14px', top:'14px'}} />
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password (min 6 characters)" style={{width:'100%', padding:'14px 14px 14px 42px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'12px', color:'white', fontSize:'15px', outline:'none', boxSizing:'border-box'}} />
          </div>
          <button onClick={handleSubmit} disabled={loading} style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'16px', background:'linear-gradient(to right, #7c3aed, #db2777)', border:'none', borderRadius:'12px', color:'white', fontSize:'16px', fontWeight:'bold', cursor: loading ? 'not-allowed' : 'pointer', marginTop:'8px', opacity: loading ? 0.6 : 1}}>
            {loading ? 'Please wait...' : (isLogin ? 'Login' : 'Create Account')} <ArrowRight size={18} />
          </button>
        </div>

        <p style={{textAlign:'center', color:'#9ca3af', fontSize:'14px', marginTop:'24px'}}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => { setIsLogin(!isLogin); setError(''); }} style={{color:'#a855f7', cursor:'pointer', fontWeight:'bold'}}>{isLogin ? 'Sign Up' : 'Login'}</span>
        </p>
      </div>
    </div>
  );
}