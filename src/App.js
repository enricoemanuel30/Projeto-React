import { useState } from "react";
import "./App.css";

function App() {
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const choices = ["Pedra", "Papel", "Tesoura"];

  function play(choice) {
    const computer =
      choices[Math.floor(Math.random() * choices.length)];

    setPlayerChoice(choice);
    setComputerChoice(computer);

    if (choice === computer) {
      setResult("Empate!");
      return;
    }

    if (
      (choice === "Pedra" && computer === "Tesoura") ||
      (choice === "Papel" && computer === "Pedra") ||
      (choice === "Tesoura" && computer === "Papel")
    ) {
      setResult("Você ganhou!");
      setPlayerScore((score) => score + 1);
    } else {
      setResult("O computador ganhou!");
      setComputerScore((score) => score + 1);
    }
  }

  function resetGame() {
    setPlayerChoice("");
    setComputerChoice("");
    setResult("");
    setPlayerScore(0);
    setComputerScore(0);
  }

  return (
    <main className="game">
      <h1>Jokenpô</h1>

      <section className="score">
        <div>
          <h2>Você</h2>
          <strong>{playerScore}</strong>
        </div>

        <div>
          <h2>Computador</h2>
          <strong>{computerScore}</strong>
        </div>
      </section>

      <h2>Escolha uma opção</h2>

      <section className="choices">
        <button onClick={() => play("Pedra")}>
          ✊
          <span>Pedra</span>
        </button>

        <button onClick={() => play("Papel")}>
          ✋
          <span>Papel</span>
        </button>

        <button onClick={() => play("Tesoura")}>
          ✌️
          <span>Tesoura</span>
        </button>
      </section>

      {result && (
        <section className="result">
          <p>
            Você escolheu: <strong>{playerChoice}</strong>
          </p>

          <p>
            Computador escolheu: <strong>{computerChoice}</strong>
          </p>

          <h2>{result}</h2>
        </section>
      )}

      <button className="reset" onClick={resetGame}>
        Reiniciar
      </button>
    </main>
  );
}

export default App;