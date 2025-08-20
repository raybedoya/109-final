import { useState } from "react";
import "./Gallery.css";

function Gallery() {
  const [images, setImages] = useState([
    {
      url: "public/panda ig.png",
      caption: "Daytona Panda",
    },
    {
      url: "public/datejust collect.png",
      caption: "Datejust Green Dial",
    },
    {
      url: "public/santos blue cover.jpg",
      caption: "Santos Blue Dial",
    },
  ]);

  const [newUrl, setNewUrl] = useState("");
  const [newCaption, setNewCaption] = useState("");

  const handleAddImage = (e) => {
    e.preventDefault();
    if (!newUrl) return;
    setImages([...images, { url: newUrl, caption: newCaption }]);
    setNewUrl("");
    setNewCaption("");
  };

  return (
    <div className="gallery-page">
      <h1>Watch Gallery</h1>

      {/* Form to add new image */}
      <form className="add-form" onSubmit={handleAddImage}>
        <input
          type="text"
          placeholder="Image URL"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Caption (optional)"
          value={newCaption}
          onChange={(e) => setNewCaption(e.target.value)}
        />
        <button type="submit">Add Image</button>
      </form>

      {/* Gallery grid */}
      <div className="gallery-grid">
        {images.map((img, index) => (
          <div key={index} className="gallery-item">
            <img src={img.url} alt={img.caption || "Watch"} />
            {img.caption && <p>{img.caption}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
