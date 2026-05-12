import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "../CSS/Gallery.css";

// ✅ Updated Data (Title + Description)
const IMAGES = {
  achievements: [
    {
      id: 1,
      title: "🏆 Solved 270+ Problems",
      desc: "Built strong problem-solving skills for coding interviews",
      photos: ["/gallery/Leetcode.png"],
    },
    {
      id: 2,
      title: "🚀 Qualified TCS CodeVita Season 13",
      desc: "Participated in one of India's largest coding competitions",
      photos: ["/gallery/WhatsApp Image 2026-03-19 at 12.21.27.jpeg"],
    },
    {
      id: 3,
      title: "🎮 Google Arcade Program",
      desc: "Completed hands-on cloud challenges and earned rewards",
      photos: ["/gallery/WhatsApp Image 2026-03-21 at 13.24.54.jpeg"],
    },
    {
      id: 4,
      title: "🎤 Extempore Speaking Challenge",
      desc: "Demonstrated confidence, communication, and quick thinking",
      photos: ["/gallery/WhatsApp Image 2026-03-21 at 13.24.19.jpeg"],
    },
  ],
};

// ✨ Animations
const pageVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2,
      duration: 0.8,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Gallery() {
  const [zoom, setZoom] = useState({ img: null, post: null, index: 0 });

  const openZoom = (post, index) => {
    setZoom({ img: post.photos[index], post, index });
  };

  const closeZoom = () => {
    setZoom({ img: null, post: null, index: 0 });
  };

  const nextImage = () => {
    if (!zoom.post) return;
    const nextIndex = (zoom.index + 1) % zoom.post.photos.length;
    setZoom({ ...zoom, img: zoom.post.photos[nextIndex], index: nextIndex });
  };

  const prevImage = () => {
    if (!zoom.post) return;
    const prevIndex =
      (zoom.index - 1 + zoom.post.photos.length) %
      zoom.post.photos.length;
    setZoom({ ...zoom, img: zoom.post.photos[prevIndex], index: prevIndex });
  };

  return (
    <motion.section
      className="gallery-container"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 🌟 Title */}
      <motion.h2 className="gallery-title" variants={childVariants}>
        🏆 Achievements
      </motion.h2>

      {/* 🖼️ Cards */}
      <motion.div className="post-feed">
        {IMAGES.achievements.map((post) => (
          <motion.div
            key={post.id}
            className="post-card"
            whileHover={{ y: -8 }}
          >
            {/* Image */}
            <div
              className="photo-item"
              onClick={() => openZoom(post, 0)}
            >
              <img src={post.photos[0]} alt="achievement" />
            </div>

            {/* Text */}
            <div className="text-content">
              <p className="title">{post.title}</p>
              <p className="desc">{post.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 🔍 Zoom */}
      <AnimatePresence>
        {zoom.img && (
          <motion.div
            className="zoom-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <img src={zoom.img} className="zoom-img" alt="zoom" />

            {zoom.post?.photos.length > 1 && (
              <>
                <button className="nav-btn left" onClick={prevImage}>
                  <ChevronLeft size={30} />
                </button>
                <button className="nav-btn right" onClick={nextImage}>
                  <ChevronRight size={30} />
                </button>
              </>
            )}

            <button className="close-btn" onClick={closeZoom}>
              <X size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}