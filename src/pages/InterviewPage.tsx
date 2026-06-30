import React, { useState, useEffect, useRef } from 'react';
import { Brain, Send, ArrowRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAIFeedback, getNextQuestion } from '../services/aiService';

const TOTAL_QUESTIONS = 5;

export default function InterviewPage() {
  const navigate = useNavigate();
  const [currentQ, setCurrentQ] = useState(1);
  const [answer, setAnswer] = useState('');
  const [questionsAsked, setQuestionsAsked] = useState<string[]>([]);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "👋 Welcome! I'm your AI Interviewer. Let me prepare your first question..." },
  ]);
  const [isThinking, setIsThinking] = useState(true);
  const [finished, setFinished] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadFirstQuestion();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadFirstQuestion = async () => {
    const q = await getNextQuestion('Frontend Developer', []);
    setQuestionsAsked([q]);
    setMessages(prev => [...prev, { role: 'ai', text: q }]);
    setIsThinking(false);
  };

  const handleSend = async () => {
    if (!answer.trim() || isThinking) return;

    const currentQuestion = questionsAsked[questionsAsked.length - 1];
    const newMessages = [...messages, { role: 'user', text: answer }];
    setMessages(newMessages);
    setAnswer('');
    setIsThinking(true);

    const feedback = await getAIFeedback(currentQuestion, answer);

    if (currentQ >= TOTAL_QUESTIONS) {
      setMessages([...newMessages,
        { role: 'ai', text: `${feedback.feedback}` },
        { role: 'ai', text: '✅ Great job! You have completed all questions. Your results are being calculated...' }
      ]);
      setFinished(true);
      setIsThinking(false);
    } else {
      const nextQ = await getNextQuestion('Frontend Developer', questionsAsked);
      setQuestionsAsked(prev => [...prev, nextQ]);
      setCurrentQ(prev => prev + 1);
      setMessages([...newMessages,
        { role: 'ai', text: `${feedback.feedback}` },
        { role: 'ai', text: nextQ },
      ]);
      setIsThinking(false);
    }
  };

  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg, #0f0c29, #302b63, #24243e)', fontFamily:'sans-serif', color:'white', display:'flex', flexDirection:'column'}}>

      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 32px', borderBottom:'1px solid rgba(255,255,255,0.1)'}}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <Brain color="#a855f7" size={28} />
          <span style={{fontWeight:'bold', fontSize:'18px'}}>InterviewAI</span>
        </div>
        <div style={{background:'rgba(168,85,247,0.2)', padding:'6px 16px', borderRadius:'999px', color:'#c084fc', fontSize:'14px'}}>
          Question {Math.min(currentQ, TOTAL_QUESTIONS)} of {TOTAL_QUESTIONS}
        </div>
      </div>

      <div style={{height:'4px', background:'rgba(255,255,255,0.1)'}}>
        <div style={{height:'100%', background:'linear-gradient(to right, #7c3aed, #ec4899)', width:`${(currentQ / TOTAL_QUESTIONS) * 100}%`, transition:'width 0.5s'}} />
      </div>

      <div style={{flex:1, overflowY:'auto', padding:'24px 32px', maxWidth:'800px', width:'100%', margin:'0 auto'}}>
        {messages.map((msg, i) => (
          <div key={i} style={{display:'flex', gap:'12px', marginBottom:'20px', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'}}>
            <div style={{width:'36px', height:'36px', borderRadius:'50%', background: msg.role === 'ai' ? 'linear-gradient(135deg, #7c3aed, #ec4899)' : 'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
              {msg.role === 'ai' ? <Brain size={18} /> : <User size={18} />}
            </div>
            <div style={{maxWidth:'70%', background: msg.role === 'ai' ? 'rgba(255,255,255,0.05)' : 'linear-gradient(135deg, #7c3aed, #6d28d9)', padding:'14px 18px', borderRadius: msg.role === 'ai' ? '4px 16px 16px 16px' : '16px 4px 16px 16px', border:'1px solid rgba(255,255,255,0.1)', lineHeight:'1.6'}}>
              {msg.text}
            </div>
          </div>
        ))}

        {isThinking && (
          <div style={{display:'flex', gap:'12px', marginBottom:'20px'}}>
            <div style={{width:'36px', height:'36px', borderRadius:'50%', background:'linear-gradient(135deg, #7c3aed, #ec4899)', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <Brain size={18} />
            </div>
            <div style={{background:'rgba(255,255,255,0.05)', padding:'14px 18px', borderRadius:'4px 16px 16px 16px', border:'1px solid rgba(255,255,255,0.1)'}}>
              🤔 Thinking...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {!finished ? (
        <div style={{padding:'20px 32px', borderTop:'1px solid rgba(255,255,255,0.1)', maxWidth:'800px', width:'100%', margin:'0 auto', boxSizing:'border-box'}}>
          <div style={{display:'flex', gap:'12px', alignItems:'flex-end'}}>
            <textarea
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={3}
              disabled={isThinking}
              style={{flex:1, background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'12px', padding:'14px', color:'white', fontSize:'15px', resize:'none', outline:'none', fontFamily:'sans-serif'}}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }}}
            />
            <button onClick={handleSend} disabled={isThinking} style={{padding:'14px 20px', background:'linear-gradient(to right, #7c3aed, #db2777)', border:'none', borderRadius:'12px', color:'white', cursor: isThinking ? 'not-allowed' : 'pointer', display:'flex', alignItems:'center', gap:'6px', fontWeight:'bold', opacity: isThinking ? 0.5 : 1}}>
              <Send size={18} /> Send
            </button>
          </div>
          <p style={{color:'#6b7280', fontSize:'12px', marginTop:'8px'}}>Press Enter to send • Shift+Enter for new line</p>
        </div>
      ) : (
        <div style={{padding:'20px 32px', textAlign:'center'}}>
          <button onClick={() => navigate('/results')} style={{display:'inline-flex', alignItems:'center', gap:'8px', padding:'14px 32px', background:'linear-gradient(to right, #7c3aed, #db2777)', border:'none', borderRadius:'999px', color:'white', fontWeight:'bold', fontSize:'16px', cursor:'pointer'}}>
            View Results <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}