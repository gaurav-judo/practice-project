import { useState } from "react";

const choices = [
  { id: 1, name: "STONE", emoji: "🪨" },
  { id: 2, name: "PAPER", emoji: "📄" },
  { id: 3, name: "SCISSORS", emoji: "✂️" },
];

function getComputerChoice() {
  return Math.floor(Math.random() * 3) + 1;
}

function App() {
  const [humanScore, setHumanScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("READY TO BATTLE?");
  const [gameOver, setGameOver] = useState(false);
  const [round, setRound] = useState(0);

  const playGame = (user) => {
    if (gameOver) return;

    const computer = getComputerChoice();

    let newHuman = humanScore;
    let newComputer = computerScore;
    let message;

    setUserChoice(user);
    setComputerChoice(computer);
    setRound((prev) => prev + 1);

    if (user === computer) {
      message = "IT'S A DRAW!";
    } else if (
      (user === 1 && computer === 3) ||
      (user === 2 && computer === 1) ||
      (user === 3 && computer === 2)
    ) {
      newHuman++;
      message = "YOU WON THIS ROUND!";
    } else {
      newComputer++;
      message = "COMPUTER WON THIS ROUND!";
    }

    setHumanScore(newHuman);
    setComputerScore(newComputer);

    if (newHuman === 5) {
      message = "🏆 YOU ARE THE CHAMPION!";
      setGameOver(true);
    } else if (newComputer === 5) {
      message = "💀 COMPUTER WINS!";
      setGameOver(true);
    }

    setResult(message);
  };

  const resetGame = () => {
    setHumanScore(0);
    setComputerScore(0);
    setUserChoice(null);
    setComputerChoice(null);
    setResult("READY TO BATTLE?");
    setGameOver(false);
    setRound(0);
  };

  const getChoice = (id) =>
    choices.find((choice) => choice.id === id);

  return (
    <div className="min-h-screen w-full bg-[#080b16] text-white flex items-center justify-center p-3 sm:p-6 overflow-hidden">

      {/* Background Effects */}
      <div className="fixed top-[-150px] left-[-100px] w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-150px] right-[-100px] w-96 h-96 bg-purple-600/15 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative w-full max-w-5xl">

        {/* Header */}
        <header className="text-center mb-6">

          <div className="inline-flex items-center gap-2 border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-400 text-[10px] sm:text-xs tracking-[3px] font-bold">
              PLAYER VS COMPUTER
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight">
            ROCK <span className="text-cyan-400">PAPER</span>
            <br className="sm:hidden" /> SCISSORS
          </h1>

          <p className="text-gray-500 text-xs sm:text-sm mt-3 tracking-widest">
            THINK FAST. PLAY SMART. WIN BIG.
          </p>

        </header>

        {/* Main Game Card */}
        <section className="border border-white/10 bg-white/[0.035] backdrop-blur-xl rounded-3xl p-4 sm:p-7 shadow-2xl">

          {/* Scoreboard */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 mb-6">

            <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-transparent p-4 sm:p-5">
              <div className="flex justify-between items-center">
                <span className="text-cyan-400 text-[10px] sm:text-xs tracking-widest font-bold">
                  PLAYER 01
                </span>
                <span className="text-xl">👤</span>
              </div>

              <div className="flex items-end gap-2 mt-2">
                <h2 className="text-4xl sm:text-5xl font-black text-cyan-400">
                  {humanScore}
                </h2>
                <span className="text-gray-500 text-xs mb-2">/ 05</span>
              </div>

              <div className="flex gap-1 mt-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    className={`h-1.5 flex-1 rounded-full ${
                      n <= humanScore
                        ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                        : "bg-white/10"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-purple-400/20 bg-gradient-to-br from-purple-500/10 to-transparent p-4 sm:p-5">
              <div className="flex justify-between items-center">
                <span className="text-purple-400 text-[10px] sm:text-xs tracking-widest font-bold">
                  COMPUTER
                </span>
                <span className="text-xl">🤖</span>
              </div>

              <div className="flex items-end gap-2 mt-2">
                <h2 className="text-4xl sm:text-5xl font-black text-purple-400">
                  {computerScore}
                </h2>
                <span className="text-gray-500 text-xs mb-2">/ 05</span>
              </div>

              <div className="flex gap-1 mt-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    className={`h-1.5 flex-1 rounded-full ${
                      n <= computerScore
                        ? "bg-purple-400 shadow-[0_0_8px_#c084fc]"
                        : "bg-white/10"
                    }`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Battle Arena */}
          <div className="rounded-2xl border border-white/10 bg-[#0b1020] p-4 sm:p-7">

            <div className="flex justify-between items-center mb-5">
              <span className="text-[10px] sm:text-xs text-gray-500 tracking-[2px] font-bold">
                BATTLE ARENA
              </span>

              <span className="text-[10px] sm:text-xs text-gray-500">
                ROUND {round + 1}
              </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-8">

              {/* Player */}
              <div className="text-center">
                <div className="w-20 h-20 sm:w-32 sm:h-32 mx-auto rounded-2xl border border-cyan-400/30 bg-cyan-400/5 flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.08)]">
                  <span className="text-4xl sm:text-6xl">
                    {userChoice ? getChoice(userChoice).emoji : "?"}
                  </span>
                </div>

                <p className="text-cyan-400 text-[10px] sm:text-xs tracking-widest font-bold mt-3">
                  YOU
                </p>
              </div>

              {/* VS */}
              <div className="flex flex-col items-center">
                <span className="text-xl sm:text-3xl font-black italic text-gray-600">
                  VS
                </span>
                <div className="h-10 w-px bg-gradient-to-b from-cyan-400/50 to-purple-400/50 mt-2" />
              </div>

              {/* Computer */}
              <div className="text-center">
                <div className="w-20 h-20 sm:w-32 sm:h-32 mx-auto rounded-2xl border border-purple-400/30 bg-purple-400/5 flex items-center justify-center shadow-[0_0_25px_rgba(192,132,252,0.08)]">
                  <span className="text-4xl sm:text-6xl">
                    {computerChoice ? getChoice(computerChoice).emoji : "?"}
                  </span>
                </div>

                <p className="text-purple-400 text-[10px] sm:text-xs tracking-widest font-bold mt-3">
                  COMPUTER
                </p>
              </div>

            </div>

            {/* Result */}
            <div className="text-center mt-6 border-t border-white/5 pt-5">

              <p className="text-[9px] text-gray-500 tracking-[3px] mb-2">
                BATTLE RESULT
              </p>

              <h2 className={`text-sm sm:text-xl font-black tracking-wide ${
                gameOver
                  ? "text-yellow-400"
                  : result.includes("YOU WON")
                    ? "text-cyan-400"
                    : result.includes("COMPUTER WON")
                      ? "text-purple-400"
                      : "text-white"
              }`}>
                {result}
              </h2>

            </div>

          </div>

          {/* Choose Your Move */}
          <div className="mt-6">

            <div className="flex justify-between items-center mb-3">
              <p className="text-xs font-bold tracking-widest text-gray-400">
                CHOOSE YOUR MOVE
              </p>

              <p className="text-[10px] text-gray-600">
                FIRST TO 5 WINS
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">

              {choices.map((choice) => (
                <button
                  key={choice.id}
                  onClick={() => playGame(choice.id)}
                  disabled={gameOver}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] hover:border-cyan-400/60 hover:bg-cyan-400/10 py-3 sm:py-4 transition-all duration-300 hover:-translate-y-1 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  <span className="block text-3xl sm:text-4xl group-hover:scale-110 transition-transform duration-300">
                    {choice.emoji}
                  </span>

                  <span className="block text-[9px] sm:text-xs font-bold tracking-widest text-gray-400 group-hover:text-cyan-400 mt-2">
                    {choice.name}
                  </span>
                </button>
              ))}

            </div>

          </div>

          {/* Reset */}
          <button
            onClick={resetGame}
            className="w-full mt-4 rounded-xl py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-[#080b16] font-black text-xs tracking-[2px] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:brightness-110 active:scale-[0.98] transition-all"
          >
            ↻ &nbsp; {gameOver ? "PLAY AGAIN" : "RESTART GAME"}
          </button>

        </section>

        {/* Footer */}
        <footer className="text-center mt-5">
          <p className="text-[9px] tracking-[3px] text-gray-600">
            MADE FOR CHAMPIONS · GAME ON ⚡
          </p>
        </footer>

      </main>
    </div>
  );
}

export default App;
