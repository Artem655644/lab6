import React from "react";

type Props = {
  breeds: string[];
};

const BreedsList: React.FC<Props> = ({ breeds }) => {
  return (
    <div className="tag-list">
      {breeds.map((breed) => (
        <span key={breed} className="tag">
          {breed}
        </span>
      ))}
    </div>
  );
};

export default BreedsList;