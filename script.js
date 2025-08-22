// Pega todos os elementos importantes do HTML
const boardEl = document.getElementById('board');        // Tabuleiro do jogo
const statusEl = document.getElementById('status');      // Área de status
const turnMarkEl = document.getElementById('turnMark');  // Marcador de vez
const resetBtn = document.getElementById('reset');       // Botão de reiniciar
const swapStartEl = document.getElementById('swapStart'); // Checkbox de alternar início

// Estado do jogo
let board = Array(9).fill(null);  // Array que representa o tabuleiro (9 posições vazias)
let current = 'X';                // Quem começa jogando (X ou O)
let gameOver = false;             // Controla se o jogo terminou
let xStarts = true;               // Controla se X começa jogando

// Todas as combinações possíveis de vitória no jogo da velha
const WINS = [
  [0,1,2], [3,4,5], [6,7,8],  // Linhas horizontais
  [0,3,6], [1,4,7], [2,5,8],  // Linhas verticais
  [0,4,8], [2,4,6]            // Diagonais
];

// Atualiza a visualização do tabuleiro na tela
function render() {
  const cells = boardEl.querySelectorAll('.cell');
  
  // Para cada célula do tabuleiro...
  cells.forEach((cell, i) => {
    const val = board[i];  // Pega o valor (X, O ou vazio)
    cell.textContent = val || '';  // Mostra X, O ou deixa vazio
    
    // Adiciona as classes CSS corretas para estilizar X e O
    cell.classList.toggle('x', val === 'X');
    cell.classList.toggle('o', val === 'O');
    cell.classList.remove('win');  // Remove destaque de vitória
  });

  // Se o jogo não terminou, mostra de quem é a vez
  if (!gameOver) {
    turnMarkEl.textContent = current;
    turnMarkEl.className = 'chip ' + (current === 'X' ? 'x' : 'o');
  }
}

// Verifica se alguém ganhou o jogo
function checkWin() {
  // Para cada combinação possível de vitória...
  for (const [a,b,c] of WINS) {
    // Se as três posições têm o mesmo valor (X ou O) e não estão vazias
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a,b,c];  // Retorna as posições da combinação vencedora
    }
  }
  return null;  // Ninguém ganhou ainda
}

// Verifica se o jogo terminou em empate
function isDraw() {
  // Empate acontece quando todas as posições estão preenchidas E ninguém ganhou
  return board.every(Boolean) && !checkWin();
}

// Função chamada quando o jogador clica em uma célula
function handleCellClick(e) {
  const i = Number(e.currentTarget.dataset.index);  // Pega qual célula foi clicada
  
  // Se o jogo acabou OU a célula já está preenchida, não faz nada
  if (gameOver || board[i]) return;

  board[i] = current;  // Marca a jogada do jogador atual
  render(); // ⚡ Atualiza a tela imediatamente (para a jogada aparecer)

  const line = checkWin();  // Verifica se essa jogada resultou em vitória
  
  // Se alguém ganhou...
  if (line) {
    gameOver = true;  // Marca o jogo como terminado
    highlightWin(line);  // Destaca as células vencedoras
    
    // Atualiza a mensagem de status
    statusEl.querySelector('.legend span').textContent = 'Vitória de:';
    turnMarkEl.textContent = current;
    turnMarkEl.className = 'chip ' + (current === 'X' ? 'x' : 'o');
    return;  // Termina a função aqui
  }

  // Se deu empate (velha)...
  if (isDraw()) {
    gameOver = true;  // Marca o jogo como terminado
    
    // Atualiza a mensagem de status para empate
    statusEl.querySelector('.legend span').textContent = 'Deu velha 😅';
    turnMarkEl.textContent = '';
    turnMarkEl.className = 'chip';
    return;  // Termina a função aqui
  }

  // Se ninguém ganhou e não deu empate, passa a vez para o outro jogador
  current = current === 'X' ? 'O' : 'X';
  
  // Atualiza a mensagem de status para mostrar de quem é a vez
  statusEl.querySelector('.legend span').textContent = 'Vez de:';
  render();  // Atualiza a tela
}

// Destaca as células que formaram a combinação vencedora
function highlightWin(line) {
  const cells = boardEl.querySelectorAll('.cell');
  // Para cada posição na linha vencedora...
  line.forEach(i => cells[i].classList.add('win'));  // Adiciona classe de destaque
}

// Reinicia o jogo para um novo round
function resetGame() {
  board = Array(9).fill(null);  // Limpa o tabuleiro
  gameOver = false;             // Reseta o estado do jogo
  
  // Alterna quem começa se a opção estiver marcada
  if (swapStartEl.checked) xStarts = !xStarts;
  
  current = xStarts ? 'X' : 'O';  // Define quem começa
  
  // Reseta a mensagem de status
  statusEl.querySelector('.legend span').textContent = 'Vez de:';
  render();  // Atualiza a tela
}

// Configura todos os eventos (cliques e teclas)
function bindEvents() {
  const cells = boardEl.querySelectorAll('.cell');
  // Para cada célula, adiciona o evento de clique
  cells.forEach(cell => cell.addEventListener('click', handleCellClick));
  
  // Configura o botão de reiniciar
  resetBtn.addEventListener('click', resetGame);

  // 🔥 Atalho de teclado: tecla R reinicia o jogo
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() === 'r') {
      resetGame();
    }
  });
}

// Inicia o jogo!
bindEvents();  // Configura todos os eventos
render();      // Renderiza o tabuleiro inicial