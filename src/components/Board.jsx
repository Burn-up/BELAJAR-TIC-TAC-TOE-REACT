import Square from "./Square";

export default function Board({ squares,onPlay }){
    function handleClick(i){
        if (squares[i] || onPlay.winner) return;

        const nextSquares = squares.slice();
        nextSquares[i] = onPlay.currentPlayer;

        onPlay.update(nextSquares);
    }

    function renderSquare(i) {
        return (
            <Square 
                value={squares[i]}
                onClick={() => handleClick(i)}
            />
        );
    }

    return (
        <div className="board">
            {[0,1,2].map(row => (
                <div key={row} className="board-row">
                    {[0,1,2].map(col => {
                        const index = row * 3 + col;
                        return <div key={index}>{renderSquare(index)}</div>
                    })}
                </div>
            ))}
        </div>
    );
}