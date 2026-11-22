import { useState } from "react";
import { RowsPhotoAlbum } from "react-photo-album";
import "./Gallery.css"

import Lightbox from "yet-another-react-lightbox";


const Gallery = () => {

  const [open, setOpen] =useState(false);

  const galleryimages = import.meta.glob("../assets/gallerypics/*webp", {
    eager: true,
    import: "default",
  });

  const gallerythumbnails = import.meta.glob("../assets/gallerypics/pikkukuvat/*webp", {
    eager: true,
    import: "default",
  });


  return (
    <div className="gallery-section">
      <div className="gallery-title">Galleria</div>
    </div>
  )
}


export default Gallery