import React from 'react';
import { Brain, Star, BarChart3, CheckCircle, XCircle, ArrowRight, Home } from 'lucide-react';

export default function ResultsPage() {
  const score = 78;
  const feedback = [
    { question: 'Tell me about yourself', score: 85, feedback: 'Great introduction! Clear and confident.', passed: true },
    { question: 'What is let, const, var?', score: 90, feedback: 'Excellent explanation with examples.', passed: true },
    { question: 'Explain React hooks', score: 70, feedback: 'Good but could use more examples.', passed: true },
    { question: 'What is CSS Flexbox?', score: 65, feedback: 'Needs more detail on use cases.', passed: false },
    { question: 'Error handling in async/await', score: 80, feedback: 'Solid understanding demonstrated.', passed: true },
  ];

  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg, #0f0c29, #302b63, #24243e)', fontFamily:'sans-serif', color:'white'}}>
      
      {/* Header */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 32px', borderBottom:'1px solid rgba(255,255,255,0.1)'}}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <Brain color="#a855f7" size={28} />
          <span style={{fontWeight:'bold', fontSize:'18px'}}>InterviewAI</span>
        </div>
        <span style={{color:'#9ca3af', fontSize:'14px'}}>Frontend Dev Interview</span>
      </div>

      <div style={{maxWidth:'800px', margin:'0 auto', padding:'40px 20px'}}>

        {/* Score Card */}
        <div style={{background:'linear-gradient(135deg, #4c1d95, #7c3aed)', borderRadius:'24px', padding:'48px', textAlign:'center', marginBottom:'32px'}}>
          <div style={{fontSize:'80px', fontWeight:'900', marginBottom:'8px'}}>{score}%</div>
          <div style={{fontSize:'24px', fontWeight:'bold', marginBottom:'8px'}}>
            {score >= 80 ? '🎉 Excellent Performance!' : score >= 60 ? '👍 Good Job!' : '📚 Keep Practicing!'}
          </div>
          <p style={{color:'#c4b5fd', marginBottom:'24px'}}>You answered 5 questions in 8 minutes</p>
          <div style={{display:'flex', justifyContent:'center', gap:'32px'}}>
            {[
              { label:'Questions', value:'5/5' },
              { label:'Passed', value:'4/5' },
              { label:'Avg Score', value:'78%' },
            ].map((stat, i) => (
              <div key={i} style={{textAlign:'center'}}>
                <div style={{fontSize:'24px', fontWeight:'bold'}}>{stat.value}</div>
                <div style={{color:'#c4b5fd', fontSize:'13px'}}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Star Rating */}
        <div style={{display:'flex', justifyContent:'center', gap:'8px', marginBottom:'32px'}}>
          {[1,2,3,4,5].map(i => (
            <Star key={i} size={32} color={i <= Math.round(score/20) ? '#facc15' : '#374151'} fill={i <= Math.round(score/20) ? '#facc15' : 'none'} />
          ))}
        </div>

        {/* Question Feedback */}
        <h3 style={{fontSize:'20px', fontWeight:'bold', marginBottom:'20px'}}>📋 Detailed Feedback</h3>
        <div style={{display:'flex', flexDirection:'column', gap:'16px', marginBottom:'32px'}}>
          {feedback.map((item, i) => (
            <div key={i} style={{background:'rgba(255,255,255,0.05)', border:`1px solid ${item.passed ? 'rgba(52,211,153,0.3)' : 'rgba(239,68,68,0.3)'}`, borderRadius:'16px', padding:'20px'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'8px'}}>
                <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                  {item.passed ? <CheckCircle color="#34d399" size={20} /> : <XCircle color="#ef4444" size={20} />}
                  <span style={{fontWeight:'600'}}>{item.question}</span>
                </div>
                <span style={{color: item.score >= 75 ? '#34d399' : '#f59e0b', fontWeight:'bold', fontSize:'18px'}}>{item.score}%</span>
              </div>
              <p style={{color:'#9ca3af', fontSize:'14px', marginLeft:'30px'}}>{item.feedback}</p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div style={{display:'flex', gap:'16px', justifyContent:'center'}}>
          <button style={{display:'flex', alignItems:'center', gap:'8px', padding:'14px 28px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'999px', color:'white', cursor:'pointer', fontWeight:'bold'}}>
            <Home size={18} /> Go to Dashboard
          </button>
          <button style={{display:'flex', alignItems:'center', gap:'8px', padding:'14px 28px', background:'linear-gradient(to right, #7c3aed, #db2777)', border:'none', borderRadius:'999px', color:'white', cursor:'pointer', fontWeight:'bold'}}>
            Try Again <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}