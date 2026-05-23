import { useParams, Link } from "react-router-dom";
import images from "../data/images";
import "../styles/details.css";

function ImageDetails() {
  const { id } = useParams();

  const image = images.find((item) => item.id === Number(id));

  return (
    <div className="details-container">
      <div className="details-card">
        <img src={image.image} alt={image.title} />

        <div className="details-content">
          <h1>{image.title}</h1>
          <p>{image.description}</p>

          <Link to="/" className="back-btn">
            Back to Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ImageDetails;