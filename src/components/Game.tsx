"use client";

import { useId, useState, type FormEvent } from "react";

function randomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

export default function Game() {
  const inputId = useId();
  const [target, setTarget] = useState(randomNumber);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState("Masukkan angka antara 1 dan 100.");
  const [won, setWon] = useState(false);

  function submitGuess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(guess);

    if (!Number.isInteger(value) || value < 1 || value > 100) {
      setFeedback("Masukkan bilangan bulat dari 1 sampai 100.");
      return;
    }

    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);

    if (value === target) {
      setWon(true);
      setFeedback(`Tepat! Angkanya ${target}.`);
    } else if (value < target) {
      setFeedback("Terlalu rendah.");
    } else {
      setFeedback("Terlalu tinggi.");
    }

    setGuess("");
  }

  function playAgain() {
    setTarget(randomNumber());
    setGuess("");
    setAttempts(0);
    setWon(false);
    setFeedback("Masukkan angka antara 1 dan 100.");
  }

  return (
    <section aria-labelledby="game-title" className="game-panel">
      <h2 className="output-heading" id="game-title">
        Tebak Angka (1 - 100)
      </h2>
      <p aria-live="polite" className="game-feedback" role="status">
        {feedback}
      </p>
      <p className="game-attempts">Percobaan: {attempts}</p>
      {!won ? (
        <form className="game-form" onSubmit={submitGuess}>
          <label htmlFor={inputId}>Masukkan angka</label>
          <div className="game-controls">
            <input
              autoComplete="off"
              id={inputId}
              inputMode="numeric"
              max={100}
              min={1}
              onChange={(event) => setGuess(event.target.value)}
              type="number"
              value={guess}
            />
            <button className="action-button" type="submit">
              Tebak
            </button>
          </div>
        </form>
      ) : (
        <button className="action-button replay-button" onClick={playAgain} type="button">
          Main lagi
        </button>
      )}
    </section>
  );
}
