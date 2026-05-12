import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const PROJECTS = [
  {
    title: '🩺🤖 AI Doctor with Vision and Voice',
    desc: 'Built a multimodal AI doctor assistant that analyzes image, voice, and text inputs to predict symptoms with ~90% accuracy.',
    ss: '/AI DOCTOR.jpg',
    tech: ['Python', 'Hugging Face Transformers', 'Gradio', 'OpenCV','SpeechRecognition', 'Whisper'],
    live: 'https://huggingface.co/spaces/manshi57/ai-doctor-voicebot',
    code: 'https://github.com/manshi057/AI-Doctor-with-vision-and-voice'
  },

  {
  title: '🧠NLP-Based AI vs Human Text Classification',
  desc: 'Built an NLP model to classify AI-generated vs human text using TF-IDF and SVM with 91.8% accuracy.',
  ss: '/AI vs Human.jpg',
  tech: ['Python', 'Scikit-learn', 'TF-IDF', 'SVM', 'Flask', 'NLTK', 'NumPy', 'Pandas'],
  live: '#',
  code: 'https://github.com/manshi057/AI-vs-Human-Text-Detector/blob/main/app.py'
  },
  {
    title: '💰 Expense Tracker Chatbot',
    desc: 'Built a web-based expense tracker with an AI chatbot for logging, managing, and analyzing expenses using JavaScript and localStorage.',
    ss: '/Paisa.jpg',
    tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    live: 'https://manshi057.github.io/expense-tracker-chatbot/',
    code: 'https://github.com/manshi057/expense-tracker-chatbot'
  },
  {
  title: '🛍️📊 Mall Customer Segmentation using K-Means Clustering',
  desc: 'Segmented mall customers into distinct groups using K-Means clustering for better marketing insights.',
  ss: '/Cluster.jpg',
  tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  live: '#',
  code: 'https://github.com/manshi057/Customer-Segmentation-using-K-means-Clustering'
  },

  {
    title: '📄 Chat with MultiPDF',
    desc: 'Built a document-based QA chatbot that retrieves and answers queries from multiple PDFs using semantic search and transformer models.',
    ss: '/Docuchat.png',
    tech: ['Python', 'Streamlit', 'LangChain', 'Hugging Face Transformers', 'FAISS', 'PyPDF', 'NumPy'],
    live: 'https://chatwithmultiplepdf-e7luc3b5fkgm57bgqn5rcc.streamlit.app/',
    code: 'https://github.com/manshi057/ChatWithMultiplePDF'
  },

  {
    title: '🍽️ Zomato / Swiggy Review Sentiment & Aspect Extraction System',
    desc: 'Developed an NLP-based sentiment analysis system for Zomato and Swiggy reviews with aspect extraction for delivery, food quality, packaging, and pricing.',
    ss: '/FoodSentiment.png',
    tech: ['Python', 'NLP', 'Scikit-learn', 'TF-IDF', 'Logistic Regression', 'NLTK', 'Streamlit', 'Pandas'],
    live: 'https://food-sentiment-analysis-manshi-bachhan.streamlit.app/',
    code: 'https://github.com/manshi057/Food-Sentiment-Analysis'
},

{
    title: '💼 Employee Payroll Management System',
    desc: 'Developed a role-based Employee Payroll Management System with Admin/User authentication, employee CRUD operations, salary calculation, and MySQL database integration using Java Swing and JDBC.',
    ss: '/PayrollSystem.png',
    tech: ['Java', 'Java Swing', 'JDBC', 'MySQL', 'OOP', 'SQL'],
    live: '',
    code: 'https://github.com/manshi057/EmployeePayrollSystem'
},

{
    title: '🛡️ AI Scam Detector (Text + Voice)',
    desc: 'Developed a multimodal scam detection system that analyzes text messages and voice recordings using NLP, Speech Recognition, and Machine Learning to identify potential fraud and risk levels.',
    ss: '/ScamDetector.png',
    tech: ['Python', 'Streamlit', 'Scikit-learn', 'NLTK', 'Whisper', 'TF-IDF', 'Logistic Regression', 'Speech Recognition'],
    live: 'https://scam-detector-text-voice-manshi.streamlit.app/',
    code: 'https://github.com/manshi057/AI-Scam-Detector-Text-Voice-'
},

  {
    title: '🧬 Breast Cancer Prediction',
    desc: 'Developed a machine learning model to classify breast tumors as benign or malignant with high accuracy.',
    ss: '/breastpred.png',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    live: '#',
    code: 'https://github.com/manshi057/BreastCancer'
  }
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 16, padding: 30 }}>
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>
        <p className="text-gray-400 mb-10">
          A collection of my major works — blending research, AI innovation.
        </p>

        <div className="projects-grid" style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              style={{
                background: 'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                border: '1px solid rgba(0,255,255,0.1)',
                borderRadius: 16,
                padding: 16,
                overflow: 'hidden',
                boxShadow: '0 0 20px rgba(0,255,255,0.08)'
              }}
            >
              <motion.div className="ss" whileHover={{ scale: 1.05 }} style={{ borderRadius: 12, overflow: 'hidden' }}>
                <img
                  src={p.ss}
                  alt={p.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: 12
                  }}
                />
              </motion.div>

              <div style={{ marginTop: 12 }}>
                <h3 style={{ fontSize: 18, color: '#0ea5e9', marginBottom: 6 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#bbb', marginBottom: 8, lineHeight: 1.6 }}>{p.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(0,255,255,0.05)',
                        border: '1px solid rgba(0,255,255,0.1)',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontSize: 12,
                        color: '#aaf'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <motion.a
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    whileHover={{ scale: 1.08 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'rgba(255,255,255,0.05)',
                      color: '#0ea5e9',
                      padding: '6px 12px',
                      borderRadius: 8,
                      fontSize: 13,
                      border: '1px solid rgba(0,255,255,0.1)',
                      textDecoration: 'none'
                    }}
                  >
                    <Github size={14} /> Code
                  </motion.a>
                  <motion.a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    whileHover={{ scale: 1.08 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'linear-gradient(90deg, #06b6d4, #0891b2)',
                      color: '#fff',
                      padding: '6px 12px',
                      borderRadius: 8,
                      fontSize: 13,
                      textDecoration: 'none'
                    }}
                  >
                    <ExternalLink size={14} /> Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
