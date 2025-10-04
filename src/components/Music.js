
import React from 'react';

const Music = ({ activeSubIndex }) => {
  const subItems = ["All Songs", "Artists", "Albums"];

  return (
    <div id="Music">
      <ul>
        {subItems.map((item, index) => (
          <li key={index} className={index === activeSubIndex ? "active" : ""}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Music;
