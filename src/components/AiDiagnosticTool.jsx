import React, { useState, useRef, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './AiDiagnosticTool.css';

const AiDiagnosticTool = () => {
  const { user } = useContext(AuthContext);
  const [file, setFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [scanState, setScanState] = useState('idle'); // 'idle', 'scanning', 'result', 'error'
  const [resultData, setResultData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (selectedFile) => {
    if (!user) {
      alert('Please log in to use the AI Diagnostic Tool.');
      return;
    }

    // Only accept images
    if (!selectedFile.type.match('image.*')) {
      alert('Please select an image file');
      return;
    }
    
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
      startScan(selectedFile);
    };
    reader.readAsDataURL(selectedFile);
  };

  const startScan = async (selectedFile) => {
    setScanState('scanning');
    
    // Create form data for multer
    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
      const res = await axios.post('http://localhost:5000/api/scan/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setResultData(res.data.data);
      setScanState('result');
    } catch (err) {
      setErrorMessage(err.response?.data?.error || 'Failed to analyze image. Please try again.');
      setScanState('error');
    }
  };

  const resetScanner = () => {
    setFile(null);
    setImagePreview(null);
    setResultData(null);
    setErrorMessage('');
    setScanState('idle');
  };

  return (
    <section id="scanner" className="diagnostic-section">
      <div className="section-header">
        <h2 className="section-title">AI Crop Diagnostics</h2>
        <p className="section-subtitle">
          Upload an image of your crop's leaf, and our AI model will analyze it instantly to detect signs of early disease.
        </p>
      </div>

      <div className="scanner-container">
        {scanState === 'idle' && (
          <div 
            className={`upload-zone ${isDragging ? 'drag-active' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
          >
            <div className="upload-icon">📸</div>
            <h3>Drag & Drop your leaf image here</h3>
            <p className="text-muted" style={{ marginTop: '8px', marginBottom: '20px' }}>
              or click to browse from your device
            </p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              style={{ display: 'none' }} 
            />
            <button className="btn-secondary">Choose File</button>
          </div>
        )}

        {scanState === 'scanning' && imagePreview && (
          <div className="scanning-state">
            <img src={imagePreview} alt="Crop to scan" className="scanned-image" />
            <div className="scan-line"></div>
            <div className="scan-overlay"></div>
            <div className="glass-panel" style={{ 
              position: 'absolute', 
              top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              padding: '16px 32px', textAlign: 'center', zIndex: 10
            }}>
              <h3 style={{ color: 'var(--agri-green)' }}>Analyzing...</h3>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>Running neural network</p>
            </div>
          </div>
        )}

        {scanState === 'error' && (
          <div className="results-dashboard glass-panel result-card" style={{ textAlign: 'center' }}>
            <h2 style={{ color: 'var(--warning-red)', marginBottom: '16px' }}>Scan Failed</h2>
            <p style={{ color: 'var(--text-muted)' }}>{errorMessage}</p>
            <button className="btn-primary" onClick={resetScanner} style={{ marginTop: '20px', alignSelf: 'center' }}>Try Again</button>
          </div>
        )}

        {scanState === 'result' && resultData && (
          <div className="results-dashboard glass-panel result-card">
            <div className="result-header">
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>Detected Issue:</p>
                <h2 className="disease-name" style={{ color: resultData.diseaseDetected === 'Healthy Crop' ? 'var(--agri-green)' : 'var(--warning-red)' }}>
                  {resultData.diseaseDetected}
                </h2>
              </div>
              <div className="confidence-score">
                <span style={{ color: 'var(--text-muted)' }}>Confidence:</span>
                <div className="score-circle">
                  {resultData.confidenceScore}%
                </div>
              </div>
            </div>

            <div className="treatment-section">
              <h3>Recommended Treatment</h3>
              <ul className="treatment-list">
                {resultData.treatments.map((treatment, index) => (
                  <li key={index}>{treatment}</li>
                ))}
              </ul>
            </div>

            <div className="action-buttons">
              <button className="btn-primary" onClick={resetScanner}>Scan Another Plant</button>
              <button className="btn-secondary">Download Report</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AiDiagnosticTool;
