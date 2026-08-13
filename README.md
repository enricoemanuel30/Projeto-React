🎮 Jokenpô — React

Um jogo de Jokenpô (Pedra, Papel e Tesoura) desenvolvido em React, no qual o jogador enfrenta o computador em partidas aleatórias.

O projeto foi desenvolvido com o objetivo de praticar conceitos fundamentais do React, como componentes, estados, eventos e renderização condicional.

🕹️ Sobre o projeto

O jogador pode escolher entre três opções:

✊ Pedra
✋ Papel
✌️ Tesoura

Após a escolha do jogador, o computador seleciona uma opção aleatoriamente.

O resultado da rodada é determinado pelas regras tradicionais do Jokenpô:

Jogador	Computador	Resultado
✊ Pedra	✌️ Tesoura	Jogador vence
✋ Papel	✊ Pedra	Jogador vence
✌️ Tesoura	✋ Papel	Jogador vence
Mesma opção	Mesma opção	Empate
Outras combinações	—	Computador vence

O placar é atualizado automaticamente a cada rodada.

⚛️ Conceitos de React utilizados
useState

O projeto utiliza o Hook useState para controlar os dados da partida:

const [playerChoice, setPlayerChoice] = useState("");
const [computerChoice, setComputerChoice] = useState("");
const [result, setResult] = useState("");
const [playerScore, setPlayerScore] = useState(0);
const [computerScore, setComputerScore] = useState(0);

Esses estados armazenam:

Escolha do jogador
Escolha do computador
Resultado da rodada
Pontuação do jogador
Pontuação do computador
Eventos

Os botões utilizam o evento onClick para iniciar uma rodada:

<button onClick={() => play("Pedra")}>

Quando o botão é pressionado, a função play() é executada com a escolha correspondente.

Escolha aleatória do computador

A escolha do computador é determinada utilizando Math.random():

const computer =
  choices[Math.floor(Math.random() * choices.length)];

Dessa forma, o computador pode selecionar aleatoriamente Pedra, Papel ou Tesoura.

Renderização condicional

O resultado da partida só aparece depois que uma rodada é realizada:

{result && (
  <section className="result">
    ...
  </section>
)}

Enquanto nenhuma partida foi realizada, essa seção não é exibida.

🏆 Sistema de pontuação

O jogo mantém uma pontuação independente para o jogador e para o computador.

Quando o jogador vence:

setPlayerScore((score) => score + 1);

Quando o computador vence:

setComputerScore((score) => score + 1);

Em caso de empate, nenhuma pontuação é alterada.

🔄 Reiniciar partida

O botão Reiniciar executa a função resetGame(), que retorna todos os estados para seus valores iniciais:

function resetGame() {
  setPlayerChoice("");
  setComputerChoice("");
  setResult("");
  setPlayerScore(0);
  setComputerScore(0);
}

Dessa forma, é possível começar uma nova partida com o placar zerado.

🎨 Interface

A interface foi desenvolvida utilizando CSS, com:

Layout centralizado
Placar do jogador e computador
Botões para as três escolhas
Efeitos de hover
Área para exibição do resultado
Botão para reiniciar a partida
Design com tema escuro
🛠️ Tecnologias utilizadas
React
JavaScript
HTML
CSS
Node.js
npm
📦 Como executar o projeto

Clone o repositório:

git clone https://github.com/enricoemanuel30/Projeto-React.git

Entre na pasta:

cd Projeto-React

Instale as dependências:

npm install

Execute o projeto:

npm start

Depois, acesse:

http://localhost:3000
📁 Estrutura principal
Projeto-React/
│
├── public/
│
├── src/
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── package.json
├── package-lock.json
└── README.md
👨‍💻 Autor

Enrico Emanuel

Projeto desenvolvido para praticar desenvolvimento de aplicações utilizando React e conceitos fundamentais de JavaScript.

🌐 Deploy

O projeto está disponível online através da Vercel:

[JokenPô](https://vercel.com/enricoemanuel30s-projects/projeto-react/9fsHkp4gwRqzudv68hofk3x9XDiT)
