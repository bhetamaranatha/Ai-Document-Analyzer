import React, { useState } from 'react';
import axios from 'axios';
import { Upload, FileText, Activity, Layers, Share2, Brain, ChevronRight, CheckCircle, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MindMap from './MindMap';
import InsightsChart from './InsightsChart';

const Dashboard = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setError(null);
    };

    const handleUpload = async () => {
        if (!file) {
            setError('Please select a file first.');
            return;
        }

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('document', file);

        try {
            const response = await axios.post('http://localhost:5000/api/analyze', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResult(response.data);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Failed to analyze document.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-container">
            <header className="mb-8 flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        AI Doc Analyzer
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>Analyze, Summarize and Visualize your documents</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn-secondary">Export</button>
                    <button className="btn-primary">Share</button>
                </div>
            </header>

            <div className="grid-layout">
                {/* Upload Section */}
                <section className="col-12 glass p-8" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border)', borderRadius: '1rem', padding: '3rem', cursor: 'pointer' }}>
                        <Upload size={48} className="text-primary mb-4" style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                        <h3 style={{ marginBottom: '0.5rem' }}>{file ? file.name : 'Upload your document'}</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>PDF, DOCX, or TXT (Max 10MB)</p>
                        <input
                            type="file"
                            id="fileInput"
                            className="hidden"
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                        />
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn-secondary" onClick={() => document.getElementById('fileInput').click()}>
                                Choose File
                            </button>
                            <button className="btn-primary" onClick={handleUpload} disabled={loading}>
                                {loading ? 'Analyzing...' : 'Analyze Now'}
                            </button>
                        </div>
                    </div>
                </section>

                <AnimatePresence>
                    {result && (
                        <>
                            {/* Summary & Annealing Info */}
                            <motion.section
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="col-8 glass p-6"
                                style={{ padding: '1.5rem' }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <FileText className="text-primary" /> Document Summary
                                    </h2>
                                    {result.isAnnealed && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem' }}>
                                            <RefreshCcw size={14} /> Self-Annealed for better quality
                                        </div>
                                    )}
                                </div>
                                <div className="markdown-content" style={{ lineHeight: '1.6', color: '#e2e8f0' }}>
                                    {result.summary.split('\n').map((line, i) => <p key={i} style={{ marginBottom: '1rem' }}>{line}</p>)}
                                </div>
                            </motion.section>

                            {/* Scores & Quick Info */}
                            <motion.section
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="col-4 flex flex-col gap-6"
                                style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                            >
                                <div className="glass p-6" style={{ padding: '1.5rem' }}>
                                    <h3 style={{ marginBottom: '1rem' }}>AI Confidence Scores</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {Object.entries(result.scores || result.originalScores).map(([key, value]) => (
                                            <div key={key}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                                    <span style={{ textTransform: 'capitalize' }}>{key}</span>
                                                    <span>{value}/10</span>
                                                </div>
                                                <div style={{ width: '100%', height: '6px', background: 'var(--border)', borderRadius: '3px' }}>
                                                    <div style={{ width: `${value * 10}%`, height: '100%', background: 'linear-gradient(to right, #6366f1, #ec4899)', borderRadius: '3px' }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="glass p-6" style={{ padding: '1.5rem' }}>
                                    <h3 style={{ marginBottom: '1rem' }}>Key Insights</h3>
                                    <InsightsChart />
                                </div>
                            </motion.section>

                            {/* Mind Map Section */}
                            <motion.section
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="col-12 glass"
                                style={{ height: '500px', overflow: 'hidden' }}
                            >
                                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Brain className="text-secondary" /> Interactive Knowledge Mind Map
                                    </h2>
                                </div>
                                <div style={{ height: 'calc(100% - 65px)', width: '100%' }}>
                                    <MindMap summary={result.summary} />
                                </div>
                            </motion.section>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Dashboard;
