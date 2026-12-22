import { useState } from "react";
import {
  Target,
  Sparkles,
  RotateCcw,
  ArrowRight,
  Trophy,
  Zap,
  Keyboard,
  ShieldCheck,
  CircleHelp,
  ArrowUp,
  ArrowDown,
  CheckCircle2
} from "lucide-react";

function App() {

  const generateNumber = () => Math.floor(Math.random() * 100) + 1;

  const [num, setNum] = useState(() => generateNumber());
  const [guess, setGuess] = useState("");
  const [tries, setTries] = useState(0);
  const [message, setMessage] = useState("Your adventure starts here!");
  const [status, setStatus] = useState("idle");
  const [won, setWon] = useState(false);

  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem("bestScore");
    return saved ? Number(saved) : null;
  });

  function checkGuess(e) {
    e.preventDefault();

    if (guess.trim() === "") {
      setMessage("Please enter a number first!");
      setStatus("error");
      return;
    }

    const guessed = Number(guess);

    if (!Number.isInteger(guessed) || guessed < 1 || guessed > 100) {
      setMessage("Enter a valid number between 1 and 100.");
      setStatus("error");
      return;
    }

    const newTries = tries + 1;
    setTries(newTries);

    if (guessed === num) {
      setMessage(`Congratulations! You found it in ${newTries} attempts!`);
      setStatus("won");
      setWon(true);

      if (bestScore === null || newTries < bestScore) {
        setBestScore(newTries);
        localStorage.setItem("bestScore", newTries);
      }

    } else if (guessed > num) {
      setMessage("Too high! Try going a little lower.");
      setStatus("high");

    } else {
      setMessage("Too low! Try going a little higher.");
      setStatus("low");
    }

    setGuess("");
  }

  function restartGame() {
    setNum(generateNumber());
    setGuess("");
    setTries(0);
    setMessage("Your adventure starts here!");
    setStatus("idle");
    setWon(false);
  }

  const newLocal = status === "low" && <ArrowUp size={20} />;
  return (
    <main className="min-h-screen bg-[#080B14] text-white flex items-center justify-center px-4 py-6 sm:p-5 relative overflow-hidden">

      {/* Background */}
      <div className="absolute top-[-150px] left-[-100px] w-96 h-96 bg-violet-600/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-[-150px] right-[-100px] w-96 h-96 bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-5xl">

        {/* Navigation */}
        <nav className="flex items-center justify-between mb-5">

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-violet-600/20 border border-violet-500/30 rounded-lg flex items-center justify-center">
              <Target size={20} className="text-violet-400" />
            </div>

            <span className="font-bold tracking-wide">
              GUESS<span className="text-violet-400">IT.</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-2 rounded-full">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            {won ? "Completed" : "Game Active"}
          </div>

        </nav>

        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-4">

          {/* Game */}
          <section className="bg-[#111625] border border-white/[0.08] rounded-2xl p-5 sm:p-7">

            <div className="flex items-center justify-between mb-5">

              <div>
                <p className="text-violet-400 text-xs font-bold tracking-widest uppercase">
                  The Challenge
                </p>

                <h1 className="text-2xl sm:text-3xl font-bold mt-2">
                  Find the Mystery Number
                </h1>
              </div>

              <Sparkles size={25} className="text-violet-400 hidden sm:block" />

            </div>

            <p className="text-slate-400 text-sm mb-6">
              I'm thinking of a number. Can you figure it out?
            </p>

            {/* Range */}
            <div className="flex items-center justify-between bg-[#0B1020] border border-white/5 rounded-xl p-4 mb-5">

              <div>
                <p className="text-xs text-slate-500 mb-1">
                  NUMBER RANGE
                </p>

                <p className="text-2xl font-bold">
                  01 <span className="text-violet-400">—</span> 100
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-slate-500 mb-1">
                  Difficulty
                </p>

                <span className="text-sm font-semibold text-emerald-400">
                  Easy
                </span>
              </div>

            </div>

            {/* Input */}
            <form onSubmit={checkGuess}>

              <label className="text-sm font-medium text-slate-300 block mb-2">
                Your Guess
              </label>

              <input
                type="number"
                min="1"
                max="100"
                placeholder="Enter number..."
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                disabled={won}
                autoComplete="off"
                className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-4 text-lg font-semibold outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 transition-all placeholder:text-slate-600 disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={won}
                className="w-full mt-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-violet-600/10"
              >
                Make a Guess
                <ArrowRight size={18} />
              </button>

            </form>

            {/* Feedback */}
            <div
              aria-live="polite"
              className={`mt-5 min-h-14 rounded-xl border p-3 flex items-center gap-3 text-sm ${
                status === "won"
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : status === "error"
                  ? "bg-red-500/10 border-red-500/20 text-red-400"
                  : status === "high"
                  ? "bg-orange-500/10 border-orange-500/20 text-orange-300"
                  : status === "low"
                  ? "bg-blue-500/10 border-blue-500/20 text-blue-300"
                  : "bg-violet-500/[0.07] border-violet-500/15 text-slate-300"
              }`}
            >

              {status === "won" && <Trophy size={20} />}
              {status === "high" && <ArrowDown size={20} />}
              {newLocal}
              {status === "idle" && <CircleHelp size={20} />}

              <p>{message}</p>

            </div>

            <div className="flex items-center justify-center gap-2 mt-5 text-xs text-slate-500">
              <Keyboard size={15} />
              Press <kbd className="bg-white/10 px-2 py-1 rounded">ENTER</kbd> to submit
            </div>

          </section>

          {/* Statistics */}
          <section className="flex flex-col gap-4">

            <div className="bg-[#111625] border border-white/[0.08] rounded-2xl p-5">

              <p className="text-xs text-slate-500 tracking-widest font-bold uppercase mb-4">
                Game Statistics
              </p>

              <div className="grid grid-cols-2 gap-3">

                <div className="bg-[#0B1020] rounded-xl p-4 border border-white/5">
                  <Zap size={18} className="text-amber-400 mb-3" />

                  <p className="text-xs text-slate-500">
                    Attempts
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {tries}
                  </h2>
                </div>

                <div className="bg-[#0B1020] rounded-xl p-4 border border-white/5">
                  <Trophy size={18} className="text-violet-400 mb-3" />

                  <p className="text-xs text-slate-500">
                    Best Score
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {bestScore ?? "--"}
                  </h2>
                </div>

              </div>

            </div>

            {/* Instructions */}
            <div className="bg-[#111625] border border-white/[0.08] rounded-2xl p-5 flex-1">

              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck size={19} className="text-emerald-400" />

                <h3 className="font-semibold text-sm">
                  How to Play
                </h3>
              </div>

              <div className="space-y-4">

                <div className="flex gap-3 items-start">
                  <span className="text-violet-400 font-bold">01</span>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Enter a number between 1 and 100.
                  </p>
                </div>

                <div className="flex gap-3 items-start">
                  <span className="text-violet-400 font-bold">02</span>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Follow the hints to go higher or lower.
                  </p>
                </div>

                <div className="flex gap-3 items-start">
                  <span className="text-violet-400 font-bold">03</span>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Find the secret number using as few attempts as possible.
                  </p>
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-white/5">

                <p className="text-xs text-slate-500 mb-2">
                  YOUR MISSION
                </p>

                <p className="text-sm font-semibold text-emerald-400">
                  🎯 Beat your best score!
                </p>

              </div>

            </div>

            {/* Restart */}
            <button
              onClick={restartGame}
              className="w-full border border-white/10 hover:bg-white/5 rounded-xl py-3 flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white transition-all"
            >
              <RotateCcw size={16} />
              Restart Game
            </button>

          </section>

        </div>

        <footer className="text-center mt-4 text-xs text-slate-600">
          GUESSIT © 2026 · Trust your instincts.
        </footer>

      </div>

    </main>
  );
}

export default App;