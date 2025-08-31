import React, { useState } from 'react'
import Board from './components/Board'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"

const App = () => {
  const [xIsNext , setXIsNext] = useState(true);
  const [squares, setSquare] = useState(Array(9).fill(null));

  const handleBtn = (i) => {
    if (squares[i] || calculateWinner(squares)) { // block move if already filled or game over
      return;
    }
    const nextSquare = squares.slice();
    nextSquare[i] = xIsNext ? "X" : "O";
    setSquare(nextSquare);
    setXIsNext(!xIsNext);
  }

  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    
    let winner = null;
    lines.forEach(([a, b, c]) => {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        winner = squares[a];
      }
    });
    return winner;
  }

  const winner = calculateWinner(squares);

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="row">
        <div className="col-12 text-center mb-3">
          {winner ? (
            <h2>Winner: {winner}</h2>
          ) : (
            <h2>Next Player: {xIsNext ? "X" : "O"}</h2>
          )}
        </div>

        <div className="col-12">
          <div className="d-flex">
            <Board value={squares[0]} handleBtn={() => handleBtn(0)} />
            <Board value={squares[1]} handleBtn={() => handleBtn(1)} />
            <Board value={squares[2]} handleBtn={() => handleBtn(2)} />
          </div>
          <div className="d-flex">
            <Board value={squares[3]} handleBtn={() => handleBtn(3)} />
            <Board value={squares[4]} handleBtn={() => handleBtn(4)} />
            <Board value={squares[5]} handleBtn={() => handleBtn(5)} />
          </div>
          <div className="d-flex">
            <Board value={squares[6]} handleBtn={() => handleBtn(6)} />
            <Board value={squares[7]} handleBtn={() => handleBtn(7)} />
            <Board value={squares[8]} handleBtn={() => handleBtn(8)} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
