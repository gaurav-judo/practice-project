import { useState } from "react";

const flipCoin = () => {
  return Math.random() < 0.5 ? "HEADS" : "TAILS";
};

function App() {
  const [score, setScore] = useState(0);
  const [guess, setGuess] = useState(null);
  const [result, setResult] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [flipping, setFlipping] = useState(false);
  const [round, setRound] = useState(0);

  const playGame = (choice) => {
    if (gameOver || flipping) return;

    setGuess(choice);
    setFlipping(true);

    setTimeout(() => {
      const coin = flipCoin();

      setResult(coin);
      setRound((prev) => prev + 1);

      if (choice === coin) {
        setScore((prev) => prev + 1);
      } else {
        setGameOver(true);
      }

      setFlipping(false);
    }, 700);
  };

  const resetGame = () => {
    setScore(0);
    setGuess(null);
    setResult(null);
    setGameOver(false);
    setFlipping(false);
    setRound(0);
  };

  return (
    <div className="min-h-screen bg-[#090d19] text-white flex items-center justify-center p-4">

      {/* Background */}
      <div className="fixed -top-32 -left-32 w-96 h-96 bg-yellow-400/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="fixed -bottom-32 -right-32 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative w-full max-w-4xl">

        {/* Header */}
        <header className="text-center mb-7">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-400/20 bg-yellow-400/5 mb-4">

            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />

            <span className="text-yellow-400 text-xs tracking-[3px] font-bold">
              THE COIN FLIP CHALLENGE
            </span>

          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight">

            HEADS <span className="text-yellow-400">OR</span>

            <br className="sm:hidden" />

            TAILS?

          </h1>

          <p className="text-gray-500 mt-3 text-sm tracking-wider">
            TRUST YOUR INSTINCTS. TEST YOUR LUCK.
          </p>

        </header>

        {/* Main Card */}
        <section className="bg-white/[0.035] border border-white/10 rounded-3xl p-5 sm:p-8 shadow-2xl backdrop-blur-xl">

          {/* Scoreboard */}
          <div className="grid grid-cols-3 gap-3 mb-7">

            <div className="col-span-2 bg-[#151d30] border border-yellow-400/20 rounded-2xl p-4">

              <p className="text-gray-400 text-xs tracking-widest font-bold">
                YOUR WINNING STREAK
              </p>

              <div className="flex items-end gap-2 mt-2">

                <h2 className="text-5xl font-black text-yellow-400">
                  {score}
                </h2>

                <span className="text-gray-500 text-sm mb-2">
                  correct guesses
                </span>

              </div>

            </div>

            <div className="bg-[#151d30] border border-white/10 rounded-2xl p-4 flex flex-col justify-center">

              <p className="text-gray-500 text-[10px] tracking-widest font-bold">
                ROUND
              </p>

              <h2 className="text-3xl font-black mt-2">
                {round}
              </h2>

            </div>

          </div>

          {/* Coin Area */}
          <div className="bg-[#101729] border border-white/10 rounded-2xl p-6 sm:p-8 text-center">

            <p className="text-gray-500 text-xs tracking-[3px] font-bold">
              THE COIN
            </p>

            <div className="flex justify-center items-center my-6">

              <div
                className={`w-36 h-36 sm:w-44 sm:h-44 rounded-full border-[7px] border-yellow-500/50 bg-gradient-to-br from-yellow-300 via-yellow-500 to-amber-700 flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.2)] ${
                  flipping ? "animate-spin" : ""
                }`}
              >

                <div className="w-[85%] h-[85%] rounded-full border-2 border-yellow-200/50 flex items-center justify-center bg-gradient-to-br from-yellow-400 to-amber-600">

                  <span className="text-5xl sm:text-6xl font-black text-[#553500]">
                    {flipping
                      ? "?"
                      : result
                        ? result === "HEADS"
                          ? "H"
                          : "T"
                        : "?"}
                  </span>

                </div>

              </div>

            </div>

            <h2 className="text-xl sm:text-2xl font-black tracking-wider text-yellow-400">

              {flipping
                ? "FLIPPING..."
                : result
                  ? result
                  : "READY TO FLIP?"}

            </h2>

            <p className="text-gray-500 text-sm mt-2">

              {flipping
                ? "Let's see what luck has decided..."
                : gameOver
                  ? "Oops! Your winning streak has ended."
                  : result
                    ? guess === result
                      ? "Perfect guess! Keep your streak alive."
                      : "Better luck next time!"
                    : "Choose heads or tails to begin."}

            </p>

          </div>

          {/* Selection */}
          <div className="mt-7">

            <p className="text-center text-xs tracking-[3px] text-gray-400 font-bold mb-4">
              MAKE YOUR PREDICTION
            </p>

            <div className="grid grid-cols-2 gap-4">

              <button
                onClick={() => playGame("HEADS")}
                disabled={gameOver || flipping}
                className="group bg-yellow-400/10 border border-yellow-400/30 hover:bg-yellow-400 hover:text-[#15100a] hover:border-yellow-400 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >

                <span className="block text-4xl mb-2">
                  👑
                </span>

                <span className="font-black tracking-widest">
                  HEADS
                </span>

              </button>

              <button
                onClick={() => playGame("TAILS")}
                disabled={gameOver || flipping}
                className="group bg-orange-400/10 border border-orange-400/30 hover:bg-orange-400 hover:text-[#15100a] hover:border-orange-400 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >

                <span className="block text-4xl mb-2">
                  🦅
                </span>

                <span className="font-black tracking-widest">
                  TAILS
                </span>

              </button>

            </div>

          </div>

          {/* Game Over */}
          {gameOver && (

            <div className="mt-5 text-center bg-red-500/10 border border-red-500/20 rounded-xl p-4">

              <h3 className="text-red-400 font-black text-lg">
                GAME OVER!
              </h3>

              <p className="text-gray-400 text-sm mt-1">
                Final winning streak: {score}
              </p>

            </div>

          )}

          {/* Restart */}
          <button
            onClick={resetGame}
            disabled={flipping}
            className="w-full mt-5 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-[#171006] font-black tracking-widest text-sm hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50"
          >

            ↻ &nbsp; {gameOver ? "PLAY AGAIN" : "RESET GAME"}

          </button>

        </section>

        {/* Footer */}
        <footer className="text-center mt-5">

          <p className="text-gray-600 text-[10px] tracking-[3px]">
            ONE COIN. TWO SIDES. ENDLESS POSSIBILITIES.
          </p>

        </footer>

      </main>

    </div>
  );
}

export default App;
