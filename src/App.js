import React, { useState } from 'react';
import './App.css';

function App() {
  const [contentMethod, setContentMethod] = useState('upload');
  const [styleMethod, setStyleMethod] = useState('upload');
  const [contentFile, setContentFile] = useState(null);
  const [styleFile, setStyleFile] = useState(null);
  const [contentUrl, setContentUrl] = useState('');
  const [styleUrl, setStyleUrl] = useState('');
  const [contentPreview, setContentPreview] = useState(null);
  const [stylePreview, setStylePreview] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle file selection and preview
  const handleContentFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setContentFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setContentPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStyleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setStyleFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setStylePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

<<<<<<< HEAD
  // Convert file to base64
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

=======
>>>>>>> 43601afac178fbb9fa79b9029f972bd58d4e31bb
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setResultImage(null);

<<<<<<< HEAD
    try {
      let contentImageBase64 = null;
      let styleImageBase64 = null;

      // Convert files to base64 if needed
      if (contentMethod === 'upload' && contentFile) {
        contentImageBase64 = await fileToBase64(contentFile);
      }

      if (styleMethod === 'upload' && styleFile) {
        styleImageBase64 = await fileToBase64(styleFile);
      }

      // Prepare request data
      const requestData = {
        contentImage: contentImageBase64,
        styleImage: styleImageBase64,
        contentUrl: contentMethod === 'url' ? contentUrl : null,
        styleUrl: styleMethod === 'url' ? styleUrl : null
      };

      const response = await fetch('/api/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
=======
    const formData = new FormData();

    // Add content data
    if (contentMethod === 'upload' && contentFile) {
      formData.append('content', contentFile);
    } else if (contentMethod === 'url' && contentUrl) {
      formData.append('contentUrl', contentUrl);
    }

    // Add style data
    if (styleMethod === 'upload' && styleFile) {
      formData.append('style', styleFile);
    } else if (styleMethod === 'url' && styleUrl) {
      formData.append('styleUrl', styleUrl);
    }

    // Add method types
    formData.append('contentType', contentMethod);
    formData.append('styleType', styleMethod);

    try {
      const response = await fetch('http://localhost:5000/api/process', {
        method: 'POST',
        body: formData,
>>>>>>> 43601afac178fbb9fa79b9029f972bd58d4e31bb
      });

      const data = await response.json();

      if (data.success) {
        setResultImage(data.resultImage);
      } else {
        setError(data.error || 'Failed to process images');
      }
    } catch (err) {
<<<<<<< HEAD
      setError('Network error. Please try again.');
=======
      setError('Network error. Please make sure the server is running.');
>>>>>>> 43601afac178fbb9fa79b9029f972bd58d4e31bb
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Neural Style Transfer</h1>
        <p>Transform your images with artistic styles</p>
      </header>

      <main className="main-content">
        <form onSubmit={handleSubmit} className="processing-form">
          {/* Content Image Section */}
          <section className="image-section">
            <h2>Content Image</h2>
            <div className="method-selector">
              <label>
                <input
                  type="radio"
                  name="contentMethod"
                  value="upload"
                  checked={contentMethod === 'upload'}
                  onChange={() => setContentMethod('upload')}
                />
                Upload Image
              </label>
              <label>
                <input
                  type="radio"
                  name="contentMethod"
                  value="url"
                  checked={contentMethod === 'url'}
                  onChange={() => setContentMethod('url')}
                />
                Image URL
              </label>
            </div>

            {contentMethod === 'upload' ? (
              <div className="file-upload">
                <input
                  type="file"
                  id="content-file"
                  accept="image/*"
                  onChange={handleContentFileChange}
                />
                <label htmlFor="content-file" className="file-label">
                  Choose Content Image
                </label>
              </div>
            ) : (
              <div className="url-input">
                <input
                  type="url"
                  placeholder="Enter content image URL"
                  value={contentUrl}
                  onChange={(e) => setContentUrl(e.target.value)}
                />
              </div>
            )}

            {contentPreview && (
              <div className="image-preview">
                <img src={contentPreview} alt="Content preview" />
              </div>
            )}
          </section>

          {/* Style Image Section */}
          <section className="image-section">
            <h2>Style Image</h2>
            <div className="method-selector">
              <label>
                <input
                  type="radio"
                  name="styleMethod"
                  value="upload"
                  checked={styleMethod === 'upload'}
                  onChange={() => setStyleMethod('upload')}
                />
                Upload Image
              </label>
              <label>
                <input
                  type="radio"
                  name="styleMethod"
                  value="url"
                  checked={styleMethod === 'url'}
                  onChange={() => setStyleMethod('url')}
                />
                Image URL
              </label>
            </div>

            {styleMethod === 'upload' ? (
              <div className="file-upload">
                <input
                  type="file"
                  id="style-file"
                  accept="image/*"
                  onChange={handleStyleFileChange}
                />
                <label htmlFor="style-file" className="file-label">
                  Choose Style Image
                </label>
              </div>
            ) : (
              <div className="url-input">
                <input
                  type="url"
                  placeholder="Enter style image URL"
                  value={styleUrl}
                  onChange={(e) => setStyleUrl(e.target.value)}
                />
              </div>
            )}

            {stylePreview && (
              <div className="image-preview">
                <img src={stylePreview} alt="Style preview" />
              </div>
            )}
          </section>

          <button type="submit" disabled={isLoading} className="process-button">
            {isLoading ? 'Processing...' : 'Process Images'}
          </button>

          {error && <div className="error-message">{error}</div>}
        </form>

        {/* Results Section */}
        {resultImage && (
          <section className="results-section">
            <h2>Result</h2>
            <div className="result-image">
              <img src={resultImage} alt="Styled result" />
            </div>
            <a
              href={resultImage}
              download="styled_output.jpg"
              className="download-button"
            >
              Download Result
            </a>
          </section>
        )}

        {isLoading && (
          <div className="loading-overlay">
            <div className="spinner"></div>
            <p>Processing images... This may take a minute.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;