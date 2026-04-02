import React from "react";

type Props = {
  images: string[];
};

const DogImages: React.FC<Props> = ({ images }) => {
  return (
    <div className="image-grid">
      {images.map((src, index) => (
        <img key={`${src}-${index}`} src={src} alt={`Собака ${index + 1}`} />
      ))}
    </div>
  );
};

export default DogImages;