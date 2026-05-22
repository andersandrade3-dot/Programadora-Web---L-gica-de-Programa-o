// Portugol Quest - Main Game Script

// Game State
let state = {
  playerName: "",
  score: 0,
  lives: 5,
  completedModules: [],
  currentModuleId: 1,
  currentPhase: "map", // "welcome", "map", "theory", "challenge", "victory"
  currentSlideIndex: 0,
  currentChallengeIndex: 0,
  // Slide state
  theorySlides: [],
  // Challenge states
  currentChallenge: null,
  selectedQuizOption: null,
  orderedBlocks: [],
  blankSlotsAnswers: {} // index -> option text
};

// DOM Cache
const dom = {
  screenWelcome: document.getElementById("screen-welcome"),
  screenMap: document.getElementById("screen-map"),
  screenTheory: document.getElementById("screen-theory"),
  screenChallenge: document.getElementById("screen-challenge"),
  screenVictory: document.getElementById("screen-victory"),
  
  hud: document.getElementById("game-hud"),
  playerNameInput: document.getElementById("player-name"),
  playerDisplayName: document.getElementById("player-display-name"),
  playerLives: document.getElementById("player-lives"),
  playerScore: document.getElementById("player-score"),
  hudProgressFill: document.getElementById("hud-progress-fill"),
  
  btnStartGame: document.getElementById("btn-start-game"),
  btnToggleSound: document.getElementById("btn-toggle-sound"),
  btnResetGame: document.getElementById("btn-reset-game"),
  
  mapWelcomeTitle: document.getElementById("map-welcome-title"),
  modulesContainer: document.getElementById("modules-container"),
  
  // Theory DOM
  theoryBadge: document.getElementById("theory-badge"),
  theoryTitle: document.getElementById("theory-title"),
  theoryContent: document.getElementById("theory-content"),
  theoryCodeBlock: document.getElementById("theory-code-block"),
  theoryDots: document.getElementById("theory-dots"),
  btnTheoryPrev: document.getElementById("btn-theory-prev"),
  btnTheoryNext: document.getElementById("btn-theory-next"),
  
  // Challenge DOM
  challengeModuleTitle: document.getElementById("challenge-module-title"),
  challengeTypeBadge: document.getElementById("challenge-type-badge"),
  challengeQuestionText: document.getElementById("challenge-question-text"),
  challengeWorkspace: document.getElementById("challenge-workspace"),
  challengeTipTrigger: document.getElementById("challenge-tip-trigger"),
  challengeHintBox: document.getElementById("challenge-hint-box"),
  btnCheckAnswer: document.getElementById("btn-check-answer"),
  
  // Feedback DOM
  feedbackOverlay: document.getElementById("feedback-overlay"),
  feedbackIcon: document.getElementById("feedback-icon"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackDesc: document.getElementById("feedback-desc"),
  btnFeedbackNext: document.getElementById("btn-feedback-next"),
  
  // Game Over DOM
  modalGameOver: document.getElementById("modal-gameover"),
  btnGameOverRestart: document.getElementById("btn-gameover-restart"),
  
  // Victory DOM
  victoryScore: document.getElementById("victory-score"),
  victoryHeartsUsed: document.getElementById("victory-hearts-used"),
  certPlayerName: document.getElementById("cert-player-name"),
  btnPrintCertificate: document.getElementById("btn-print-certificate"),
  btnVictoryRestart: document.getElementById("btn-victory-restart"),
  
  confettiCanvas: document.getElementById("confetti-canvas")
};

// Initialize Application
window.addEventListener("DOMContentLoaded", () => {
  loadGameState();
  setupEventListeners();
  initConfetti();
  
  if (state.playerName) {
    // Player already registered, go to map
    state.currentPhase = "map";
    updateHUD();
    renderMap();
    showScreen("screen-map");
    dom.btnResetGame.style.display = "block";
  } else {
    // Go to welcome
    state.currentPhase = "welcome";
    showScreen("screen-welcome");
  }
});

// Setup Global Event Listeners
function setupEventListeners() {
  // Start Game
  dom.btnStartGame.addEventListener("click", () => {
    SoundEffects.playClick();
    const name = dom.playerNameInput.value.trim();
    if (!name) {
      alert("Por favor, digite seu nome para iniciar!");
      dom.playerNameInput.focus();
      return;
    }
    state.playerName = name;
    state.currentPhase = "map";
    state.score = 0;
    state.lives = 5;
    state.completedModules = [];
    saveGameState();
    
    updateHUD();
    renderMap();
    showScreen("screen-map");
    dom.btnResetGame.style.display = "block";
  });
  
  // Sound toggle
  dom.btnToggleSound.addEventListener("click", () => {
    const isMuted = SoundEffects.toggleMute();
    dom.btnToggleSound.innerText = isMuted ? "🔇" : "🔊";
  });
  
  // Reset Game button
  dom.btnResetGame.addEventListener("click", () => {
    if (confirm("Deseja mesmo reiniciar todo o seu progresso no jogo?")) {
      SoundEffects.playClick();
      localStorage.removeItem("portugol_quest_state");
      state = {
        playerName: "",
        score: 0,
        lives: 5,
        completedModules: [],
        currentModuleId: 1,
        currentPhase: "welcome",
        currentSlideIndex: 0,
        currentChallengeIndex: 0,
        theorySlides: [],
        currentChallenge: null,
        selectedQuizOption: null,
        orderedBlocks: [],
        blankSlotsAnswers: {}
      };
      dom.playerNameInput.value = "";
      dom.btnResetGame.style.display = "none";
      updateHUD();
      showScreen("screen-welcome");
    }
  });

  // Theory Navigation
  dom.btnTheoryPrev.addEventListener("click", () => {
    SoundEffects.playClick();
    if (state.currentSlideIndex > 0) {
      state.currentSlideIndex--;
      renderTheorySlide();
    }
  });
  
  dom.btnTheoryNext.addEventListener("click", () => {
    SoundEffects.playClick();
    if (state.currentSlideIndex < state.theorySlides.length - 1) {
      state.currentSlideIndex++;
      renderTheorySlide();
    } else {
      // Finished theory, enter challenges
      initChallengePhase();
    }
  });
  
  // Challenge Tip Box
  dom.challengeTipTrigger.addEventListener("click", () => {
    SoundEffects.playClick();
    dom.challengeHintBox.classList.toggle("active");
  });
  
  // Verify/Check Answer
  dom.btnCheckAnswer.addEventListener("click", () => {
    checkAnswer();
  });
  
  // Feedback Next button
  dom.btnFeedbackNext.addEventListener("click", () => {
    SoundEffects.playClick();
    dom.feedbackOverlay.classList.remove("active");
    
    // Check if the answer was correct or incorrect
    const isCorrect = dom.feedbackOverlay.classList.contains("correct-ans");
    
    if (isCorrect) {
      advanceChallenge();
    } else {
      // If incorrect, allow trying the same challenge again (without losing another life)
      resetCurrentChallengeUI();
    }
  });
  
  // Game Over restart
  dom.btnGameOverRestart.addEventListener("click", () => {
    SoundEffects.playClick();
    dom.modalGameOver.classList.remove("active");
    state.lives = 5;
    state.score = Math.max(0, state.score - 50); // Small penalty for game over
    saveGameState();
    updateHUD();
    
    // Send back to map
    state.currentPhase = "map";
    renderMap();
    showScreen("screen-map");
  });
  
  // Print Certificate
  dom.btnPrintCertificate.addEventListener("click", () => {
    SoundEffects.playClick();
    window.print();
  });
  
  // Victory Restart
  dom.btnVictoryRestart.addEventListener("click", () => {
    SoundEffects.playClick();
    state.score = 0;
    state.lives = 5;
    state.completedModules = [];
    state.currentPhase = "map";
    saveGameState();
    updateHUD();
    renderMap();
    showScreen("screen-map");
  });
}

// State Management
function saveGameState() {
  const dataToSave = {
    playerName: state.playerName,
    score: state.score,
    lives: state.lives,
    completedModules: state.completedModules
  };
  localStorage.setItem("portugol_quest_state", JSON.stringify(dataToSave));
}

function loadGameState() {
  const saved = localStorage.getItem("portugol_quest_state");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state.playerName = parsed.playerName || "";
      state.score = parsed.score || 0;
      state.lives = parsed.lives !== undefined ? parsed.lives : 5;
      state.completedModules = parsed.completedModules || [];
    } catch (e) {
      console.error("Error parsing game state", e);
    }
  }
}

// Navigation Helper
function showScreen(screenId) {
  // Hide all screens
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  
  // Show target screen
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  // HUD Display
  if (screenId === "screen-welcome" || screenId === "screen-victory") {
    dom.hud.style.display = "none";
  } else {
    dom.hud.style.display = "flex";
  }
}

// Update HUD
function updateHUD() {
  dom.playerDisplayName.innerText = state.playerName;
  dom.playerLives.innerText = state.lives;
  dom.playerScore.innerText = state.score;
  
  // Progress Bar calculation
  // 3 modules, let's say: each module completed is 33.3% progress
  const progressPercent = Math.min(100, Math.round((state.completedModules.length / GAME_DATA.length) * 100));
  dom.hudProgressFill.style.width = `${progressPercent}%`;
}

// Render Map Screen
function renderMap() {
  dom.mapWelcomeTitle.innerHTML = `Olá, <span>${state.playerName}</span>! 👋`;
  dom.modulesContainer.innerHTML = "";
  
  GAME_DATA.forEach((module, index) => {
    const card = document.createElement("div");
    card.className = "glass-card module-card";
    
    // Check lock status
    // A module is unlocked if it's the first one, or if the previous one is completed
    const isLocked = index > 0 && !state.completedModules.includes(GAME_DATA[index - 1].id);
    const isCompleted = state.completedModules.includes(module.id);
    
    if (isLocked) {
      card.classList.add("locked");
    }
    
    // Header
    let statusBadge = "";
    if (isCompleted) {
      statusBadge = `<span class="module-status status-completed">Concluído ✔️</span>`;
    } else if (isLocked) {
      statusBadge = `<span class="module-status status-locked">Bloqueado 🔒</span>`;
    } else {
      statusBadge = `<span class="module-status status-available">Disponível ⚡</span>`;
    }
    
    card.innerHTML = `
      <div class="module-header">
        <div class="module-icon">${module.icon}</div>
        ${statusBadge}
      </div>
      <div class="module-body">
        <h3>${module.title}</h3>
        <p>${module.description}</p>
      </div>
      <div class="module-footer">
        <div class="module-badge-reward">
          Recompensa: <span>${module.challenges.length * 10} ⭐</span>
        </div>
        ${!isLocked ? `<button class="btn btn-primary btn-sm-play">Jogar ▶️</button>` : ''}
      </div>
    `;
    
    // Click action
    if (!isLocked) {
      card.addEventListener("click", () => {
        SoundEffects.playClick();
        startModule(module.id);
      });
    } else {
      card.addEventListener("click", (e) => {
        SoundEffects.playIncorrect();
        alert("Ops! Conclua o módulo anterior para desbloquear esta fase!");
      });
    }
    
    dom.modulesContainer.appendChild(card);
  });
}

// Start Module
function startModule(moduleId) {
  const module = GAME_DATA.find(m => m.id === moduleId);
  if (!module) return;
  
  state.currentModuleId = moduleId;
  state.currentPhase = "theory";
  state.currentSlideIndex = 0;
  state.theorySlides = module.theory;
  
  renderTheorySlide();
  showScreen("screen-theory");
}

// Render Theory Slide
function renderTheorySlide() {
  const slide = state.theorySlides[state.currentSlideIndex];
  if (!slide) return;
  
  dom.theoryBadge.innerText = slide.badge || "Conceito";
  dom.theoryTitle.innerText = slide.title;
  dom.theoryContent.innerHTML = slide.content;
  
  // Highlight Portugol code
  if (slide.code) {
    dom.theoryCodeBlock.innerHTML = highlightPortugolCode(slide.code);
    dom.theoryCodeBlock.parentElement.style.display = "block";
  } else {
    dom.theoryCodeBlock.parentElement.style.display = "none";
  }
  
  // Navigation buttons state
  dom.btnTheoryPrev.disabled = state.currentSlideIndex === 0;
  if (state.currentSlideIndex === state.theorySlides.length - 1) {
    dom.btnTheoryNext.innerHTML = "Começar Desafio ⚔️";
    dom.btnTheoryNext.classList.add("btn-success");
  } else {
    dom.btnTheoryNext.innerHTML = "Próximo";
    dom.btnTheoryNext.classList.remove("btn-success");
  }
  
  // Dots indicator
  dom.theoryDots.innerHTML = "";
  state.theorySlides.forEach((_, idx) => {
    const dot = document.createElement("div");
    dot.className = `dot ${idx === state.currentSlideIndex ? 'active' : ''}`;
    dom.theoryDots.appendChild(dot);
  });
}

// Syntactic highlighting for Portugol Code block
function highlightPortugolCode(code) {
  if (!code) return "";
  
  // Escape HTML characters first
  let escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
    
  const strings = [];
  const comments = [];
  
  // Convert numbers to unique alphabetical letters to avoid placeholder suffix matching
  const numToAlpha = (num) => {
    let alpha = "";
    let temp = num;
    while (temp >= 0) {
      alpha = String.fromCharCode((temp % 26) + 65) + alpha;
      temp = Math.floor(temp / 26) - 1;
    }
    return alpha;
  };
  
  // 1. Extract and protect strings
  escaped = escaped.replace(/("[^"]*")|('[^']')/g, (match) => {
    strings.push(match);
    return `__STR_PLACEHOLDER_${numToAlpha(strings.length - 1)}__`;
  });
  
  // 2. Extract and protect comments
  escaped = escaped.replace(/(\/\/.*)/g, (match) => {
    comments.push(match);
    return `__COM_PLACEHOLDER_${numToAlpha(comments.length - 1)}__`;
  });
  
  // 3. Highlight keywords
  const keywords = ["programa", "funcao", "inicio", "se", "senao", "escolha", "caso", "retorne", "constante"];
  keywords.forEach(kw => {
    const regex = new RegExp(`\\b${kw}\\b`, 'g');
    escaped = escaped.replace(regex, `<span class="token-keyword">${kw}</span>`);
  });
  
  // 4. Highlight types
  const types = ["inteiro", "real", "caracter", "cadeia", "logico"];
  types.forEach(t => {
    const regex = new RegExp(`\\b${t}\\b`, 'g');
    escaped = escaped.replace(regex, `<span class="token-type">${t}</span>`);
  });
  
  // 5. Highlight numbers
  escaped = escaped.replace(/\b\d+(\.\d+)?\b/g, '<span class="token-number">$&</span>');
  
  // 6. Restore comments and strings (wrapped in tags)
  comments.forEach((com, idx) => {
    const placeholder = `__COM_PLACEHOLDER_${numToAlpha(idx)}__`;
    escaped = escaped.replace(placeholder, `<span class="token-comment">${com}</span>`);
  });
  
  strings.forEach((str, idx) => {
    const placeholder = `__STR_PLACEHOLDER_${numToAlpha(idx)}__`;
    escaped = escaped.replace(placeholder, `<span class="token-string">${str}</span>`);
  });
  
  return escaped;
}

// Initialize Challenge Phase
function initChallengePhase() {
  state.currentPhase = "challenge";
  state.currentChallengeIndex = 0;
  loadChallenge();
  showScreen("screen-challenge");
}

// Load Challenge
function loadChallenge() {
  const module = GAME_DATA.find(m => m.id === state.currentModuleId);
  if (!module) return;
  
  const challenge = module.challenges[state.currentChallengeIndex];
  state.currentChallenge = challenge;
  
  // Reset challenge variables
  state.selectedQuizOption = null;
  state.orderedBlocks = [];
  state.blankSlotsAnswers = {};
  
  // Update header text
  dom.challengeModuleTitle.innerText = `${module.title} - Desafio ${state.currentChallengeIndex + 1}/${module.challenges.length}`;
  dom.challengeQuestionText.innerText = challenge.question;
  dom.challengeHintBox.classList.remove("active");
  dom.challengeHintBox.innerText = challenge.hint || "Sem dicas adicionais para este desafio.";
  
  // Setup type badge
  let typeLabel = "Desafio";
  if (challenge.type === "quiz") typeLabel = "Múltipla Escolha 📝";
  else if (challenge.type === "drag-drop-blocks") typeLabel = "Ordene o Código 🧩";
  else if (challenge.type === "fill-in-the-blanks") typeLabel = "Preencha as Lacunas ✏️";
  dom.challengeTypeBadge.innerText = typeLabel;
  
  // Render workspace
  renderChallengeWorkspace();
}

// Render Workspace
function renderChallengeWorkspace() {
  dom.challengeWorkspace.innerHTML = "";
  const ch = state.currentChallenge;
  
  if (ch.type === "quiz") {
    const stack = document.createElement("div");
    stack.className = "options-stack";
    
    ch.quizOptions.forEach((option, idx) => {
      const card = document.createElement("div");
      card.className = "option-card";
      card.setAttribute("data-index", idx);
      
      const badgeLetter = String.fromCharCode(65 + idx); // A, B, C...
      card.innerHTML = `
        <div class="option-badge">${badgeLetter}</div>
        <div class="option-text">${option}</div>
      `;
      
      card.addEventListener("click", () => {
        SoundEffects.playClick();
        // Remove selection from others
        stack.querySelectorAll(".option-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        state.selectedQuizOption = idx;
      });
      
      stack.appendChild(card);
    });
    
    dom.challengeWorkspace.appendChild(stack);
    
  } else if (ch.type === "drag-drop-blocks") {
    // Click-to-move implementation (extremely robust, no touch glitch)
    const hint = document.createElement("div");
    hint.className = "block-hint-text";
    hint.innerText = "Clique nas instruções abaixo para inseri-las no seu código na ordem correta:";
    dom.challengeWorkspace.appendChild(hint);
    
    const layout = document.createElement("div");
    layout.style.display = "grid";
    layout.style.gridTemplateColumns = "1fr";
    layout.style.gap = "20px";
    if (window.innerWidth > 768) {
      layout.style.gridTemplateColumns = "1fr 1fr";
    }
    
    // Selected/Sorted code side
    const targetColumn = document.createElement("div");
    targetColumn.innerHTML = `<h4 style="margin-bottom: 8px; color: var(--accent);">Seu Código:</h4>`;
    const targetContainer = document.createElement("div");
    targetContainer.className = "blocks-container";
    targetContainer.id = "blocks-target";
    targetColumn.appendChild(targetContainer);
    
    // Available blocks side
    const sourceColumn = document.createElement("div");
    sourceColumn.innerHTML = `<h4 style="margin-bottom: 8px; color: var(--text-muted);">Blocos Disponíveis:</h4>`;
    const sourceContainer = document.createElement("div");
    sourceContainer.className = "blocks-container";
    sourceContainer.id = "blocks-source";
    sourceColumn.appendChild(sourceContainer);
    
    layout.appendChild(sourceColumn);
    layout.appendChild(targetColumn);
    dom.challengeWorkspace.appendChild(layout);
    
    // Store blocks with initial indices
    const blockList = ch.blocks.map((block, originalIndex) => {
      const text = typeof block === 'string' ? block : block.text;
      const cssClass = typeof block === 'object' ? block.class : '';
      return { text, cssClass, originalIndex };
    });
    // Randomize source list
    const randomized = [...blockList].sort(() => Math.random() - 0.5);
    
    // Function to render the blocks
    const drawBlocks = () => {
      sourceContainer.innerHTML = "";
      targetContainer.innerHTML = "";
      
      // If target is empty, show a small instruction
      if (state.orderedBlocks.length === 0) {
        targetContainer.innerHTML = `<div style="color: rgba(255,255,255,0.15); text-align: center; margin-top: 50px;">Código vazio... clique nos blocos para adicionar.</div>`;
      }
      
      // Render available blocks
      randomized.forEach(b => {
        // If not already in target, show in source
        if (!state.orderedBlocks.includes(b)) {
          const item = document.createElement("div");
          item.className = "block";
          if (b.cssClass) item.classList.add(b.cssClass);
          item.innerText = b.text;
          item.addEventListener("click", () => {
            SoundEffects.playClick();
            state.orderedBlocks.push(b);
            drawBlocks();
          });
          sourceContainer.appendChild(item);
        }
      });
      
      // Render built program
      state.orderedBlocks.forEach((b, targetIndex) => {
        const item = document.createElement("div");
        item.className = "block";
        if (b.cssClass) item.classList.add(b.cssClass);
        item.innerText = b.text;
        
        if (!b.cssClass) {
          item.style.borderColor = "var(--primary)";
          item.style.background = "rgba(139, 92, 246, 0.08)";
        }
        
        item.addEventListener("click", () => {
          SoundEffects.playClick();
          // Remove from ordered list
          state.orderedBlocks.splice(targetIndex, 1);
          drawBlocks();
        });
        targetContainer.appendChild(item);
      });
    };
    
    drawBlocks();
    
  } else if (ch.type === "fill-in-the-blanks") {
    const hint = document.createElement("div");
    hint.className = "block-hint-text";
    hint.innerText = "Selecione uma lacuna no código e clique na palavra correta da gaveta de opções:";
    dom.challengeWorkspace.appendChild(hint);
    
    // Selected slot state tracker
    let selectedSlotIndex = null;
    
    // Container for Code Template
    const container = document.createElement("div");
    container.className = "fill-blank-code-container";
    
    // We parse the code snippet to replace {{1}}, {{2}} etc with interactive slots
    let parsedSnippet = ch.codeSnippet;
    
    // Function to render the fill in the blank workspace
    const drawBlanks = () => {
      container.innerHTML = "";
      
      let html = ch.codeSnippet;
      // We will build the snippet element by element
      // Split by placeholders
      const parts = html.split(/(\{\{\d+\}\})/g);
      
      parts.forEach(part => {
        const match = part.match(/\{\{(\d+)\}\}/);
        if (match) {
          const slotNum = parseInt(match[1]);
          const slotEl = document.createElement("span");
          slotEl.className = "blank-slot";
          slotEl.setAttribute("data-index", slotNum);
          
          const userVal = state.blankSlotsAnswers[slotNum];
          if (userVal) {
            slotEl.innerText = userVal;
            slotEl.classList.add("filled");
          } else {
            slotEl.innerText = `Lacuna ${slotNum}`;
          }
          
          if (selectedSlotIndex === slotNum) {
            slotEl.classList.add("hovered");
            slotEl.style.borderColor = "var(--accent)";
          }
          
          slotEl.addEventListener("click", () => {
            SoundEffects.playClick();
            if (state.blankSlotsAnswers[slotNum]) {
              // If already filled, click to remove it and return to pool
              delete state.blankSlotsAnswers[slotNum];
              selectedSlotIndex = slotNum; // auto select this slot
            } else {
              // Select this slot
              selectedSlotIndex = slotNum;
            }
            drawBlanks();
          });
          
          container.appendChild(slotEl);
        } else {
          // Regular text node, wrap in span to avoid HTML parsing issues
          const textSpan = document.createElement("span");
          textSpan.innerHTML = highlightPortugolCode(part);
          container.appendChild(textSpan);
        }
      });
      
      // Render Options Pool
      let poolContainer = dom.challengeWorkspace.querySelector(".fill-blank-options-pool");
      if (!poolContainer) {
        poolContainer = document.createElement("div");
        poolContainer.className = "fill-blank-options-pool";
      } else {
        poolContainer.innerHTML = "";
      }
      
      ch.options.forEach(optText => {
        const optionEl = document.createElement("div");
        optionEl.className = "pool-option";
        optionEl.innerText = optText;

        // Determine how many times this option is required and already used
        const allowedCount = ch.blanks.filter(b => b === optText).length;
        const usedCount = Object.values(state.blankSlotsAnswers).filter(v => v === optText).length;

        if (allowedCount > 0 && usedCount >= allowedCount) {
          // All required instances placed – mark as used
          optionEl.classList.add("used");
        } else {
          optionEl.addEventListener("click", () => {
            SoundEffects.playClick();
            if (selectedSlotIndex !== null) {
              // Place option in the selected slot
              state.blankSlotsAnswers[selectedSlotIndex] = optText;
              
              // Find next empty slot to auto-select
              const totalSlots = ch.blanks.length;
              let nextSlot = null;
              for (let i = 1; i <= totalSlots; i++) {
                if (!state.blankSlotsAnswers[i]) {
                  nextSlot = i;
                  break;
                }
              }
              selectedSlotIndex = nextSlot;
              drawBlanks();
            } else {
              alert("Por favor, clique primeiro em uma lacuna vazia no código!");
            }
          });
        }
        poolContainer.appendChild(optionEl);
      });
      
      if (!dom.challengeWorkspace.contains(container)) {
        dom.challengeWorkspace.appendChild(container);
      }
      if (!dom.challengeWorkspace.contains(poolContainer)) {
        dom.challengeWorkspace.appendChild(poolContainer);
      }
    };
    
    drawBlanks();
  }
}

// Reset Current Challenge UI (keeps lives decrement but clears bad answers for re-attempt)
function resetCurrentChallengeUI() {
  const ch = state.currentChallenge;
  if (ch.type === "quiz") {
    state.selectedQuizOption = null;
    const cards = dom.challengeWorkspace.querySelectorAll(".option-card");
    cards.forEach(c => {
      c.className = "option-card"; // remove correct/incorrect/selected
    });
  } else if (ch.type === "drag-drop-blocks") {
    state.orderedBlocks = [];
    renderChallengeWorkspace();
  } else if (ch.type === "fill-in-the-blanks") {
    state.blankSlotsAnswers = {};
    renderChallengeWorkspace();
  }
}

// Check Answer
function checkAnswer() {
  const ch = state.currentChallenge;
  let isCorrect = false;
  let feedbackText = "";
  
  if (ch.type === "quiz") {
    if (state.selectedQuizOption === null) {
      alert("Por favor, selecione uma opção antes de verificar!");
      return;
    }
    
    isCorrect = state.selectedQuizOption === ch.correctAnswer;
    
    // Highlight options visually
    const cards = dom.challengeWorkspace.querySelectorAll(".option-card");
    cards.forEach((card, idx) => {
      if (idx === ch.correctAnswer) {
        card.classList.add("correct");
      } else if (idx === state.selectedQuizOption) {
        card.classList.add("incorrect");
      }
    });
    
  } else if (ch.type === "drag-drop-blocks") {
    if (state.orderedBlocks.length === 0) {
      alert("Organize os blocos de código primeiro!");
      return;
    }
    
    // Length must be same
    if (state.orderedBlocks.length !== ch.blocks.length) {
      isCorrect = false;
    } else {
      // Check order by comparing textual representation
      isCorrect = state.orderedBlocks.every((b, idx) => {
        const correctBlock = ch.blocks[ch.correctOrder[idx]];
        const correctText = typeof correctBlock === 'string' ? correctBlock : correctBlock.text;
        return b.text === correctText;
      });
    }
    
    // Visual feedback for blocks
    const targetBlocksDom = dom.challengeWorkspace.querySelectorAll("#blocks-target .block");
    state.orderedBlocks.forEach((b, idx) => {
      const domBlock = targetBlocksDom[idx];
      if (domBlock) {
        const correctBlock = ch.blocks[ch.correctOrder[idx]];
        const correctText = typeof correctBlock === 'string' ? correctBlock : correctBlock.text;
        if (b.text === correctText) {
          domBlock.classList.add("correct");
        } else {
          domBlock.classList.add("incorrect");
        }
      }
    });
    
  } else if (ch.type === "fill-in-the-blanks") {
    // Check if all blanks are filled
    const totalSlots = ch.blanks.length;
    const filledCount = Object.keys(state.blankSlotsAnswers).length;
    
    if (filledCount < totalSlots) {
      alert("Por favor, preencha todas as lacunas do código!");
      return;
    }
    
    // Compare inputs with answers
    isCorrect = true;
    const slotsDom = dom.challengeWorkspace.querySelectorAll(".blank-slot");
    
    for (let i = 1; i <= totalSlots; i++) {
      const userVal = state.blankSlotsAnswers[i];
      const correctVal = ch.blanks[i - 1];
      const slotEl = slotsDom[i - 1];
      
      if (userVal !== correctVal) {
        isCorrect = false;
        if (slotEl) slotEl.classList.add("incorrect");
      } else {
        if (slotEl) {
          slotEl.classList.remove("incorrect");
          slotEl.classList.add("correct");
        }
      }
    }
  }
  
  // Show Feedback Overlay
  if (isCorrect) {
    SoundEffects.playCorrect();
    // Add score
    state.score += 10;
    saveGameState();
    updateHUD();
    
    // Setup positive feedback messages
    const winMessages = [
      "Lógica perfeita! Código compilado sem erros! 🚀",
      "Excelente! Você está dominando a lógica de programação! 💻",
      "Muito bem! Resposta correta com maestria! 👑",
      "Compilador feliz! Seu algoritmo rodou perfeitamente! 🎯"
    ];
    const msg = winMessages[Math.floor(Math.random() * winMessages.length)];
    
    dom.feedbackOverlay.className = "feedback-overlay correct-ans active";
    dom.feedbackIcon.innerText = "✔️";
    dom.feedbackTitle.innerText = "Resposta Correta!";
    dom.feedbackDesc.innerText = msg;
    dom.btnFeedbackNext.className = "btn btn-success";
    dom.btnFeedbackNext.innerText = "Avançar ➡️";
  } else {
    SoundEffects.playIncorrect();
    // Lose a life!
    state.lives--;
    saveGameState();
    updateHUD();
    
    dom.feedbackOverlay.className = "feedback-overlay incorrect-ans active";
    dom.feedbackIcon.innerText = "❌";
    
    if (state.lives <= 0) {
      // Game Over
      dom.feedbackOverlay.classList.remove("active");
      triggerGameOver();
      return;
    }
    
    dom.feedbackTitle.innerText = "Código com Bug!";
    dom.feedbackDesc.innerText = `Não desanime! Dica: ${ch.hint || 'Revise a lógica de Portugol!'}`;
    dom.btnFeedbackNext.className = "btn btn-danger";
    dom.btnFeedbackNext.innerText = "Tentar Novamente 🔄";
  }
}

// Advance Challenge
function advanceChallenge() {
  const module = GAME_DATA.find(m => m.id === state.currentModuleId);
  if (!module) return;
  
  if (state.currentChallengeIndex < module.challenges.length - 1) {
    // Go to next challenge
    state.currentChallengeIndex++;
    loadChallenge();
  } else {
    // Module complete!
    completeModule();
  }
}

// Complete Module
function completeModule() {
  if (!state.completedModules.includes(state.currentModuleId)) {
    state.completedModules.push(state.currentModuleId);
    state.score += 20; // Bonus for completion
  }
  
  saveGameState();
  updateHUD();
  SoundEffects.playLevelUp();
  
  // Check if all modules are complete
  const allComplete = GAME_DATA.every(m => state.completedModules.includes(m.id));
  
  if (allComplete) {
    // Transition to final victory page!
    triggerVictory();
  } else {
    // Return to map to select next module
    state.currentPhase = "map";
    alert(`Parabéns! Você concluiu o módulo com sucesso! Novo conteúdo desbloqueado no mapa! 🎉`);
    renderMap();
    showScreen("screen-map");
  }
}

// Trigger Game Over
function triggerGameOver() {
  dom.modalGameOver.classList.add("active");
}

// Trigger Victory Page
function triggerVictory() {
  state.currentPhase = "victory";
  saveGameState();
  updateHUD();
  
  dom.victoryScore.innerText = state.score;
  const heartsUsed = 5 - state.lives;
  dom.victoryHeartsUsed.innerText = `${heartsUsed} / 5`;
  dom.certPlayerName.innerText = state.playerName;
  
  showScreen("screen-victory");
  startConfetti();
}

// Simple Canvas Confetti system (Procedural, no external files)
let confettiActive = false;
let confettiParticles = [];
const confettiColors = ['#8b5cf6', '#ec4899', '#06b6d4', '#fbbf24', '#10b981', '#f43f5e'];

function initConfetti() {
  const resizeCanvas = () => {
    dom.confettiCanvas.width = window.innerWidth;
    dom.confettiCanvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
}

function startConfetti() {
  confettiActive = true;
  confettiParticles = [];
  
  for (let i = 0; i < 150; i++) {
    confettiParticles.push({
      x: Math.random() * dom.confettiCanvas.width,
      y: Math.random() * dom.confettiCanvas.height - dom.confettiCanvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * dom.confettiCanvas.height,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }
  
  requestAnimationFrame(updateConfetti);
}

function stopConfetti() {
  confettiActive = false;
}

function updateConfetti() {
  if (!confettiActive && confettiParticles.length === 0) return;
  
  const ctx = dom.confettiCanvas.getContext('2d');
  ctx.clearRect(0, 0, dom.confettiCanvas.width, dom.confettiCanvas.height);
  
  for (let i = 0; i < confettiParticles.length; i++) {
    const p = confettiParticles[i];
    p.tiltAngle += p.tiltAngleIncremental;
    p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
    p.x += Math.sin(p.tiltAngle);
    p.tilt = Math.sin(p.tiltAngle - (i / 3)) * 15;
    
    // Draw particle
    ctx.beginPath();
    ctx.lineWidth = p.r;
    ctx.strokeStyle = p.color;
    ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
    ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
    ctx.stroke();
    
    // Recycle particle
    if (p.y > dom.confettiCanvas.height) {
      if (confettiActive) {
        confettiParticles[i] = {
          x: Math.random() * dom.confettiCanvas.width,
          y: -20,
          r: p.r,
          d: p.d,
          color: p.color,
          tilt: p.tilt,
          tiltAngleIncremental: p.tiltAngleIncremental,
          tiltAngle: p.tiltAngle
        };
      } else {
        confettiParticles.splice(i, 1);
        i--;
      }
    }
  }
  
  if (confettiActive || confettiParticles.length > 0) {
    requestAnimationFrame(updateConfetti);
  }
}
