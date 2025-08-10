
    const defaultQueenImage =
      "https://upload.wikimedia.org/wikipedia/commons/4/47/Chess_qdt45.svg";

    function createBoard(n) {
      const board = document.getElementById("chessboard");
      board.innerHTML = "";
      board.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
      board.style.gridTemplateRows = `repeat(${n}, 1fr)`;

      
      let containerWidth = Math.min(window.innerWidth * 0.9, 60 * n);
      let cellSize = containerWidth / n;

      
      for (let i = 0; i < n * n; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.style.width = cell.style.height = cellSize + "px";
        let row = Math.floor(i / n);
        let col = i % n;
        if ((row + col) % 2 === 0) {
          cell.classList.add("white");
        } else {
          cell.classList.add("black");
        }
        board.appendChild(cell);
      }
    }

    function isSafe(board, row, col) {
      for (let i = 0; i < row; i++) {
        if (
          board[i] === col ||
          board[i] - i === col - row ||
          board[i] + i === col + row
        ) {
          return false;
        }
      }
      return true;
    }

    function nQueenSolver(n) {
      let board = new Array(n).fill(-1);
      let row = 0,
        col = 0;

      while (row >= 0 && row < n) {
        let placed = false;
        for (; col < n; col++) {
          if (isSafe(board, row, col)) {
            board[row] = col;
            placed = true;
            row++;
            col = 0;
            break;
          }
        }
        if (!placed) {
          board[row] = -1;
          row--;
          col = board[row] + 1;
        }
      }
      return board;
    }

    function renderQueens(board, queenImageUrl) {
      const cells = document.querySelectorAll(".cell");
      board.forEach((col, row) => {
        if (col >= 0) {
          let index = row * board.length + col;
          const queenImg = document.createElement("img");
          queenImg.src = queenImageUrl || defaultQueenImage;
          queenImg.alt = "Queen";
          queenImg.classList.add("queen-image");
          cells[index].appendChild(queenImg);
        }
      });
    }

    function solveNQueens() {
      let n = parseInt(document.getElementById("nValue").value);
      if (n < 4) {
        alert("N must be at least 4 for a valid solution.");
        return;
      }
      const queenImageUrl = document.getElementById("queenImageUrl").value.trim();

      createBoard(n);
      let result = nQueenSolver(n);
      renderQueens(result, queenImageUrl);
    }

    window.addEventListener("resize", () => {
      const n = parseInt(document.getElementById("nValue").value);
      if (n >= 4) {
        createBoard(n);
        const queenImageUrl = document.getElementById("queenImageUrl").value.trim();
        const result = nQueenSolver(n);
        renderQueens(result, queenImageUrl);
      }
    });