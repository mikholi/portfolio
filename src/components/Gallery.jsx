import { useState } from "react";
import { RowsPhotoAlbum } from "react-photo-album";
import "./Gallery.css"

import Lightbox from "yet-another-react-lightbox";
// importtaa tähän react lightbox styles.css


const photos = [
    // kuvat tähäm
]



export default function Gallery() {
    const [index, setIndex] = useState(-1);


    return (
    <>
      <RowsPhotoAlbum
        photos={photos}
        onClick={({ index }) => setIndex(index)}
      />

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={photos}
      />
    </>
  );
}