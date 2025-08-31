import React from "react";

const Board = ({value , handleBtn}) => {

  return (
    <div>
      <button
              className="btn btn-outline-info m-1 flex-fill"
              style={{ width: "60px", height: "60px" }}
              onClick={() => handleBtn()}
            >
              {value}
            </button>
    </div>
  );
};

export default Board;
