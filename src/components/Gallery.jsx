import images from "../data/images";
import ImageCard from "./ImageCard";
import "../styles/gallery.css";

function Gallery() {
  return (
    <div className="gallery-container">
      {images.map((item) => (
        <ImageCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default Gallery;