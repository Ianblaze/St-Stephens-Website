// src/pages/Gallery.jsx
import React, { useState } from "react";

// Import all gallery images
import gallery1 from "../../assets/1.jpg";
import gallery2 from "../../assets/2.jpg";
import gallery3 from "../../assets/3.jpg";
import gallery4 from "../../assets/4.jpg";
import gallery5 from "../../assets/5.jpg";
import gallery6 from "../../assets/6.jpg";
import gallery7 from "../../assets/7.jpg";
import gallery8 from "../../assets/8.jpg";
import gallery9 from "../../assets/9.jpg";
import gallery10 from "../../assets/10.jpg";
import gallery11 from "../../assets/11.jpeg";

const galleryImages = [
  { id: 1, src: gallery1, alt: "Church celebration" },
  { id: 2, src: gallery2, alt: "Church event" },
  { id: 3, src: gallery3, alt: "Community gathering" },
  { id: 4, src: gallery4, alt: "Prayer service" },
  { id: 5, src: gallery5, alt: "Church interior" },
  { id: 6, src: gallery6, alt: "Church architecture" },
  { id: 7, src: gallery7, alt: "Religious ceremony" },
  { id: 8, src: gallery8, alt: "Parish activities" },
  { id: 9, src: gallery9, alt: "Church celebration" },
  { id: 10, src: gallery10, alt: "Community service" },
  { id: 11, src: gallery11, alt: "Faith and fellowship" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const navigateImage = (direction) => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % galleryImages.length;
    } else {
      newIndex = currentIndex - 1 < 0 ? galleryImages.length - 1 : currentIndex - 1;
    }
    
    setSelectedImage(galleryImages[newIndex]);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 pt-20 pb-16">
      <style jsx>{`
        .gradient-title {
          display: inline-block;
          background: linear-gradient(90deg, #fb923c 0%, #facc15 48%, #fb923c 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: drop-shadow(0 0 14px rgba(217,119,6,0.16));
          animation: gradient 3s ease infinite;
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .gallery-item {
          break-inside: avoid;
          margin-bottom: 1rem;
        }

        .filter-btn {
          transition: all 0.3s ease;
        }

        .filter-btn.active {
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
        }

        @media (min-width: 768px) {
          .gallery-grid {
            column-count: 2;
            column-gap: 1rem;
          }
        }

        @media (min-width: 1024px) {
          .gallery-grid {
            column-count: 3;
            column-gap: 1.5rem;
          }
        }

        @media (min-width: 1280px) {
          .gallery-grid {
            column-count: 4;
            column-gap: 1.5rem;
          }
        }
      `}</style>

      {/* Decorative Background Elements */}
      <div className="fixed top-20 right-10 w-96 h-96 bg-gradient-to-bl from-amber-400/10 to-orange-300/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-yellow-400/10 to-amber-300/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-amber-600">
            Gallery
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Capturing moments of faith, fellowship, and celebration at St. Stephen's Church
          </p>
        </div>
      </section>

      {/* Gallery Grid - Masonry Layout */}
      <section className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="gallery-item group cursor-pointer"
              onClick={() => openLightbox(image)}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Zoom Icon */}
                <div className="absolute top-3 right-3 bg-white/90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                    <path d="M11 8v6" />
                    <path d="M8 11h6" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-amber-400 transition-colors z-10"
            aria-label="Close lightbox"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('prev');
            }}
            className="absolute left-4 text-white hover:text-amber-400 transition-colors z-10 bg-black/50 rounded-full p-3 hover:bg-black/70"
            aria-label="Previous image"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('next');
            }}
            className="absolute right-4 text-white hover:text-amber-400 transition-colors z-10 bg-black/50 rounded-full p-3 hover:bg-black/70"
            aria-label="Next image"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-7xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
            {galleryImages.findIndex(img => img.id === selectedImage.id) + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </main>
  );
}