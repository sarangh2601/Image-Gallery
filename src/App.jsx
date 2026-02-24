import { useState } from "react";
import "./App.css";
import imgs from "./assets/image1.jpg";

function App() {
  const [showAll, setShowAll] = useState(false);

  const images = Array(10).fill(imgs);
  const visibleImages = showAll ? images : images.slice(0, 6);

  // Function to open image in small new window
  const openImageInNewTab = (img) => {
    window.open(
      img,
      "_blank",
      "width=600,height=600,top=100,left=300"
    );
  };

  return (
    <div className="container">

      {/* Header */}
      <div className="gallery-header">
        <h1 className="gallery-title">Image Gallery</h1>
        <p className="gallery-subtitle">
          Images are visual elements used to make web pages attractive and easy to understand. They help explain content, improve design, and increase user engagement.
        </p>
      </div>

      {/* Gallery */}
      <div className="gallery">
        {visibleImages.map((img, index) => (
          <div className="card" key={index}>
            <img
              src={img}
              alt={`Image ${index + 1}`}
              onClick={() => openImageInNewTab(img)}
              style={{ cursor: "pointer" }}
            />
          </div>
        ))}
      </div>

      {/* See More Button */}
      <button
        className="btn"
        onClick={() => setShowAll(!showAll)}
      >
        {showAll ? "See Less" : "See More"}
      </button>

    </div>
  );
}

export default App;