import { useState } from 'react'
import Board from "./components/Board"
import './App.css'

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext,setXIsNext] = useState(true);

  const currentPlayer = xIsNext ? "X" : "O";

  function handlePlay(nextSquares){
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function calculateWinner(squares){
    const lines = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ];

    for (let [a,b,c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]){
        return squares[a]
      }
    }

    return null;

  }

  const winner = calculateWinner(squares);

  return (
    <div className="app">
      <h1>Tic Tac Toe 1.0</h1>

      <div className="status">
        {winner ? `winner :  ${winner}` : `Next player : ${currentPlayer}`}
      </div>

      <Board squares={squares} onPlay={{currentPlayer,update: handlePlay}}/>
      <div className="reset">
        <button onClick={() => {
       setSquares(Array(9).fill(null));
      setXIsNext(true);
       }}>
        Reset
        </button>
        
      </div>
    </div>
  )
}

export default App
