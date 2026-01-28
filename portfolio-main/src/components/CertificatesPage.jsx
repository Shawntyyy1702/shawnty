import React, { useState } from 'react';
import './CertificatesPage.css';

function CertificatesPage() {
  const images = [
    '/cert1.jpg',
    '/cert2.jpg',
    '/cert3.jpg',
    '/cert4.jpg',
    '/cert5.jpg',
    '/cert6.jpg',
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (src) => {
    setSelectedImage(src);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="certificates-bg">
      <h2 className="certificates-title">My Certificates</h2>

      <div className="certificates-grid">
        {images.map((src, index) => (
          <div key={index} className="certificate-wrapper">
            <img
              src={src}
              alt={`Certificate ${index + 1}`}
              className="certificate-image"
            />
            <button className="view-btn" onClick={() => openModal(src)}>
              View Full
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="Full Certificate" />
            <button className="modal-close" onClick={closeModal}>
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CertificatesPage;
