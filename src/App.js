import React, { useState, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import './App.css';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const PDFFlipBook = () => {
  const [pdfFile] = useState('/sample_50_pages.pdf');
  const [numPages, setNumPages] = useState(null);
  const flipBookRef = useRef();

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const onFlip = (e) => {
    console.log('Current page:', e.data + 1);
  };

  // Generate pages for the flipbook with proper book structure
  const renderPages = () => {
    if (!numPages) return [];
    
    const pages = [];
    
    // Front Cover
    pages.push(
      <div key="front-cover" className="page cover-page">
        <div className="book-cover">
          <div className="cover-content">
            <h1 className="book-title">Sample Document</h1>
            <div className="cover-decoration">📚</div>
            <h2 className="book-subtitle">Interactive Flipbook</h2>
            <div className="cover-pages">{numPages} Pages</div>
          </div>
        </div>
      </div>
    );
    
    // PDF Content Pages (2 pages per spread after cover)
    for (let i = 1; i <= numPages; i++) {
      pages.push(
        <div key={`page-${i}`} className="page content-page">
          <div className="page-content">
            <div className="page-header">
              <span className="page-number">Page {i}</span>
            </div>
            <div className="pdf-container">
              <Page
                pageNumber={i}
                width={350}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            </div>
          </div>
        </div>
      );
    }
    
    // Back Cover
    pages.push(
      <div key="back-cover" className="page cover-page back-cover">
        <div className="book-cover">
          <div className="cover-content">
            <h2 className="back-title">End of Document</h2>
            <div className="back-decoration">✨</div>
            <p className="back-text">Thank you for reading</p>
          </div>
        </div>
      </div>
    );
    
    return pages;
  };

  return (
    <div className="app">
      <Document
        file={pdfFile}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={(error) => console.error('Error loading PDF:', error)}
        loading={<div className="loading">Loading PDF...</div>}
      >
        {numPages && (
          <div className="flipbook-wrapper">
            <HTMLFlipBook
              ref={flipBookRef}
              width={400}
              height={600}
              size="fixed"
              minWidth={300}
              maxWidth={800}
              minHeight={400}
              maxHeight={1000}
              onFlip={onFlip}
              flippingTime={1000}
              usePortrait={false}
              startZIndex={0}
              autoSize={false}
              maxShadowOpacity={0.8}
              showCover={true}
              mobileScrollSupport={true}
              className="flipbook"
              startPage={0}
              drawShadow={true}
              disableFlipByClick={false}
            >
              {renderPages()}
            </HTMLFlipBook>
          </div>
        )}
      </Document>
    </div>
  );
};

export default PDFFlipBook;
