import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Gallery from "./components/Gallery";
import ImageDetails from "./pages/ImageDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/image/:id" element={<ImageDetails />} />
      </Routes>
    </>
  );
}

export default App;