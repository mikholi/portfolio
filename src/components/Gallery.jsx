import { useState } from "react";
import "./Gallery.css"
import "yet-another-react-lightbox/styles.css"
import Lightbox from "yet-another-react-lightbox";


// Muuttaa glob-objektin taulukoksi numerojärjestyksessä (1, 2, 3 ... 10, 11)
const sortedValues = (globObject) =>
  Object.keys(globObject)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((key) => globObject[key]);


const Gallery = () => {

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const galleryimages = import.meta.glob("../assets/gallerypics/*webp", {
    eager: true,
    import: "default",
  });

  const gallerythumbnails = import.meta.glob("../assets/gallerypics/pikkukuvat/*webp", {
    eager: true,
    import: "default",
  });

  const urls = sortedValues(galleryimages);
  const thumbs = sortedValues(gallerythumbnails);

  const slides = urls.map((url) => ({ src: url }));

  const openAt = (i) => {
    setIndex(i);
    setOpen(true);
  };


  return (
    <div className="gallery-section" id="gallery">
      <div className="gallery-title">Galleria</div>

      <div className="gallery-preview">
        {thumbs.slice(0, 4).map((thumb, i) => (
          <img
            key={thumb}
            src={thumb}
            alt={`Gallerian kuva ${i + 1}`}
            className="gallery-thumb"
            onClick={() => openAt(i)}
          />
        ))}
      </div>

      <button type="button" className="gallery-button" onClick={() => openAt(0)}>
        Aukaise Galleria
      </button>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        index={index}
      />
    </div>
  )
}


export default Gallery
