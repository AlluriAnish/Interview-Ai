import axios from 'axios';

const API_KEY = process.env.REACT_APP_GROQ_API_KEY;
const API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export async function getAIFeedback(question: string, answer: string) {
  try {
    const response = await axios.post(
      API_URL,
      {
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: 'You are an expert interview coach. Give short, helpful feedback (max 2 sentences) on the candidate answer, and a score out of 100. Respond ONLY in JSON format: {"feedback": "...", "score": 85}',
          },
          {
            role: 'user',
            content: `Question: ${question}\nAnswer: ${answer}`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const text = response.data.choices[0].message.content;
    const clean = text.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch (error) {
    console.error('AI Error:', error);
    return { feedback: 'Good attempt! Keep practicing.', score: 70 };
  }
}

export async function getNextQuestion(role: string, previousQuestions: string[]) {
  try {
    const response = await axios.post(
      API_URL,
      {
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: `You are an interviewer for a ${role} position. Ask ONE relevant technical interview question. Don't repeat: ${previousQuestions.join(', ')}. Respond with ONLY the question, nothing else.`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('AI Error:', error);
    return 'Tell me about a challenging project you worked on.';
  }
}