import { useNavigate } from "react-router-dom";
import "../styles/imagecard.css";

function ImageCard({ item }) {
  const navigate = useNavigate();

  return (
    <div
      className="image-card"
      onClick={() => navigate(`/image/${item.id}`)}
    >
      <img src={item.image} alt={item.title} />

      <div className="overlay">
        <h3>{item.title}</h3>
      </div>
    </div>
  );
}

export default ImageCard;