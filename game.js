// Game State
let gameState = {
    currentScreen: 'intro',
    currentTeam: 'A',
    currentRound: 'countries',
    currentQuestionIndex: 0,
    teamAName: 'الفريق أ',
    teamBName: 'الفريق ب',
    teamAScore: 0,
    teamBScore: 0,
    timer: null,
    timeLeft: 30,
    currentQuestion: null,
    questionStartTime: null,
    rounds: ['countries', 'football', 'puzzles', 'speed'],
    currentRoundIndex: 0,
    // Enhanced stats
    correctAnswers: 0,
    totalAnswers: 0,
    quickAnswers: 0,
    totalTime: 0,
    roundScores: {
        countries: { A: 0, B: 0 },
        football: { A: 0, B: 0 },
        puzzles: { A: 0, B: 0 },
        speed: { A: 0, B: 0 }
    },
    inputLocked: false
};

// Leaderboard System
class LeaderboardManager {
    constructor() {
        this.entries = this.loadLeaderboard();
    }

    loadLeaderboard() {
        const stored = localStorage.getItem('triviaLeaderboard');
        return stored ? JSON.parse(stored) : [];
    }

    saveLeaderboard() {
        localStorage.setItem('triviaLeaderboard', JSON.stringify(this.entries));
    }

    addEntry(teamName, score, stats) {
        const entry = {
            id: Date.now(),
            teamName: teamName,
            score: score,
            stats: stats,
            date: new Date().toLocaleDateString('ar-SA'),
            timestamp: Date.now()
        };

        this.entries.push(entry);
        this.entries.sort((a, b) => b.score - a.score);
        this.entries = this.entries.slice(0, 10); // Keep top 10
        this.saveLeaderboard();
    }

    getTopEntries(limit = 5) {
        return this.entries.slice(0, limit);
    }
}

const leaderboardManager = new LeaderboardManager();

// Editor State
let editorState = {
    currentCategory: 'countries',
    currentQuestionId: null,
    isEditing: false
};

// Initialize game
function init() {
    loadQuestionsFromStorage();
    showScreen('intro');
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId + 'Screen').classList.add('active');
    gameState.currentScreen = screenId;
}

// Game Functions
function startGame() {
    gameState.teamAName = document.getElementById('teamA').value || 'الفريق أ';
    gameState.teamBName = document.getElementById('teamB').value || 'الفريق ب';

    document.getElementById('teamAName').textContent = gameState.teamAName;
    document.getElementById('teamBName').textContent = gameState.teamBName;

    showScreen('instructions');
}

function showInstructions() {
    showScreen('game');
    startNewRound();
}

function startNewRound() {
    gameState.currentQuestionIndex = 0;
    gameState.currentRound = gameState.rounds[gameState.currentRoundIndex];
    updateRoundIndicator();
    loadQuestion();
}

function updateRoundIndicator() {
    const roundNames = {
        'countries': 'جولة الدول',
        'football': 'جولة كرة القدم',
        'puzzles': 'جولة الألغاز',
        'speed': 'جولة السرعة'
    };

    const roundIcons = {
        'countries': '🌍',
        'football': '⚽',
        'puzzles': '❓',
        'speed': '🕒'
    };

    document.getElementById('roundName').textContent = roundNames[gameState.currentRound];
    document.getElementById('roundIcon').textContent = roundIcons[gameState.currentRound];
}

function loadQuestion() {
    const questions = questionsDatabase[gameState.currentRound];

    if (gameState.currentQuestionIndex >= questions.length) {
        nextRound();
        return;
    }

    gameState.currentQuestion = questions[gameState.currentQuestionIndex];
    gameState.questionStartTime = Date.now();
    gameState.inputLocked = false;

    document.getElementById('questionText').textContent = gameState.currentQuestion.question;

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    gameState.currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        const span = document.createElement('span');
        span.textContent = option;
        optionElement.appendChild(span);
        optionElement.onclick = () => {
            if (gameState.inputLocked) return;
            selectAnswer(index);
        };
        optionsContainer.appendChild(optionElement);
    });

    document.getElementById('nextQuestionBtn').classList.add('hidden');

    startTimer();
}

function selectAnswer(answerIndex) {
    stopTimer();
    if (gameState.inputLocked) return;
    gameState.inputLocked = true;

    const options = document.querySelectorAll('.option');
    const isCorrect = answerIndex === gameState.currentQuestion.correct;

    options.forEach((option, index) => {
        option.onclick = null;
        if (index === gameState.currentQuestion.correct) {
            option.classList.add('correct');
            // Create explosion particles for correct answer
            const selectedOption = options[answerIndex >= 0 ? answerIndex : 0];
            if (selectedOption) {
                const rect = selectedOption.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                particleSystem.createParticles('explosion', 12, centerX, centerY);
            }
        } else if (index === answerIndex && !isCorrect) {
            option.classList.add('incorrect');
        }
    });

    // Update score and track statistics
    let points = 0;
    if (isCorrect) {
        points = 1;
        gameState.correctAnswers++;
        gameState.roundScores[gameState.currentRound][gameState.currentTeam] += points;

        // Bonus point for quick answer (under 10 seconds)
        const timeTaken = (Date.now() - gameState.questionStartTime) / 1000;
        if (timeTaken < 10) {
            points = 2;
            gameState.quickAnswers++;
            particleSystem.createCelebration('إجابة سريعة! ⚡');
        }

        if (gameState.currentTeam === 'A') {
            gameState.teamAScore += points;
            updateScore('A', points);
        } else {
            gameState.teamBScore += points;
            updateScore('B', points);
        }

        // Create celebration particles
        particleSystem.createParticles('particle', 8);
    } else {
        particleSystem.createCelebration('حظاً أوفر في المرة القادمة! 💪');
    }

    // Switch teams
    gameState.currentTeam = gameState.currentTeam === 'A' ? 'B' : 'A';
    updateTeamIndicator();

    document.getElementById('nextQuestionBtn').classList.remove('hidden');
}

function updateTeamIndicator() {
    const teamAScore = document.getElementById('teamAScore');
    const teamBScore = document.getElementById('teamBScore');

    if (gameState.currentTeam === 'A') {
        teamAScore.classList.add('active');
        teamBScore.classList.remove('active');
        particleSystem.createFireEffect(teamAScore);
    } else {
        teamAScore.classList.remove('active');
        teamBScore.classList.add('active');
        particleSystem.createFireEffect(teamBScore);
    }
}

function nextQuestion() {
    gameState.currentQuestionIndex++;
    loadQuestion();
}

function nextRound() {
    gameState.currentRoundIndex++;

    if (gameState.currentRoundIndex >= gameState.rounds.length) {
        showResults();
    } else {
        startNewRound();
    }
}

function showResults() {
    showScreen('results');

    const winnerTeam = gameState.teamAScore > gameState.teamBScore ? gameState.teamAName :
                      gameState.teamBScore > gameState.teamAScore ? gameState.teamBName : null;
    const winnerScore = Math.max(gameState.teamAScore, gameState.teamBScore);

    document.getElementById('finalTeamAName').textContent = gameState.teamAName;
    document.getElementById('finalTeamBName').textContent = gameState.teamBName;
    document.getElementById('finalTeamAScore').textContent = gameState.teamAScore;
    document.getElementById('finalTeamBScore').textContent = gameState.teamBScore;

    const winnerAnnouncement = document.getElementById('winnerAnnouncement');

    // Update leaderboard entries
    updateLeaderboardDisplay();

    // Update game statistics
    updateGameStatistics();

    if (gameState.teamAScore > gameState.teamBScore) {
        winnerAnnouncement.textContent = `🏆 ${gameState.teamAName} هو الفريق الفائز! 🏆`;
        particleSystem.createCelebration('فوز مذهل! 🎊');
        updateTeamRanking('teamALeaderboard', 'teamARank', 1);
        updateTeamRanking('teamBLeaderboard', 'teamBRank', 2);
    } else if (gameState.teamBScore > gameState.teamAScore) {
        winnerAnnouncement.textContent = `🏆 ${gameState.teamBName} هو الفريق الفائز! 🏆`;
        particleSystem.createCelebration('فوز رائع! 🎊');
        updateTeamRanking('teamALeaderboard', 'teamARank', 2);
        updateTeamRanking('teamBLeaderboard', 'teamBRank', 1);
    } else {
        winnerAnnouncement.textContent = `🏆 تعادل! 🏆`;
        particleSystem.createCelebration('متساويون! 🤝');
        updateTeamRanking('teamALeaderboard', 'teamARank', 0);
        updateTeamRanking('teamBLeaderboard', 'teamBRank', 0);
    }

    // Create celebration particles for the end of game
    particleSystem.createParticles('particle', 20);
}

function updateTeamRanking(elementId, badgeId, rank) {
    const element = document.getElementById(elementId);
    const badge = document.getElementById(badgeId);

    element.classList.remove('rank-1', 'rank-2', 'rank-3');
    badge.classList.remove('rank-1', 'rank-2', 'rank-3');

    if (rank > 0) {
        element.classList.add(`rank-${rank}`);
        badge.textContent = rank;
        badge.classList.add(`rank-${rank}`);
    } else {
        badge.textContent = '=';
    }
}

function updateGameStatistics() {
    const averageTime = gameState.totalAnswers > 0 ?
        Math.round(gameState.totalTime / gameState.totalAnswers) : 0;

    const bestRound = Object.keys(gameState.roundScores).reduce((best, round) => {
        const bestScore = Math.max(gameState.roundScores[best].A, gameState.roundScores[best].B);
        const currentScore = Math.max(gameState.roundScores[round].A, gameState.roundScores[round].B);
        return currentScore > bestScore ? round : best;
    }, 'countries');

    const roundNames = {
        'countries': 'الدول 🌍',
        'football': 'كرة القدم ⚽',
        'puzzles': 'الألغاز ❓',
        'speed': 'السرعة 🕒'
    };

    document.getElementById('correctAnswers').textContent = gameState.correctAnswers;
    document.getElementById('averageTime').textContent = `${averageTime} ثانية`;
    document.getElementById('bestRound').textContent = roundNames[bestRound];
    document.getElementById('quickAnswers').textContent = gameState.quickAnswers;
}

function updateLeaderboardDisplay() {
    const leaderboardList = document.getElementById('leaderboardList');
    const topEntries = leaderboardManager.getTopEntries(5);

    leaderboardList.innerHTML = '';

    if (topEntries.length === 0) {
        leaderboardList.innerHTML = '<div style="text-align: center; color: #999; padding: 20px;">لا توجد نتائج محفوظة بعد</div>';
        return;
    }

    topEntries.forEach((entry, index) => {
        const leaderboardEntry = document.createElement('div');
        leaderboardEntry.className = 'leaderboard-entry-item leaderboard-entry';
        leaderboardEntry.style.animationDelay = `${index * 0.1}s`;

        const rankColors = ['#FFD700', '#C0C0C0', '#CD7F32', '#666', '#999'];
        const rankColor = rankColors[index] || '#999';

        leaderboardEntry.innerHTML = `
            <div class="leaderboard-rank" style="background: ${rankColor}">
                ${index + 1}
            </div>
            <div class="leaderboard-info">
                <div class="leaderboard-name">${entry.teamName}</div>
                <div class="leaderboard-details">
                    ${entry.stats?.correctAnswers || 0} إجابات صحيحة • ${entry.date}
                </div>
            </div>
            <div class="leaderboard-score">${entry.score}</div>
        `;

        leaderboardList.appendChild(leaderboardEntry);
    });
}

function saveToLeaderboard() {
    const winnerTeam = gameState.teamAScore > gameState.teamBScore ? gameState.teamAName :
                      gameState.teamBScore > gameState.teamAScore ? gameState.teamBName :
                      `${gameState.teamAName} & ${gameState.teamBName}`;

    const winnerScore = Math.max(gameState.teamAScore, gameState.teamBScore);

    const stats = {
        correctAnswers: gameState.correctAnswers,
        totalAnswers: gameState.totalAnswers,
        quickAnswers: gameState.quickAnswers,
        averageTime: gameState.totalAnswers > 0 ?
            Math.round(gameState.totalTime / gameState.totalAnswers) : 0,
        rounds: gameState.roundScores
    };

    leaderboardManager.addEntry(winnerTeam, winnerScore, stats);
    updateLeaderboardDisplay();

    particleSystem.createCelebration('تم الحفظ بنجاح! 💾');
}

// Enhanced Title Animation
function enhanceTitleAnimations() {
    const titles = document.querySelectorAll('.game-title');
    titles.forEach(title => {
        title.setAttribute('data-text', title.textContent);
    });
}

// Game Stability Improvements

// Timer Functions
function startTimer() {
    gameState.timeLeft = 30;
    updateTimerDisplay();
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    gameState.timer = setInterval(() => {
        gameState.timeLeft--;
        updateTimerDisplay();

        if (gameState.timeLeft <= 5) {
            document.getElementById('timerCircle').classList.add('warning');
        }

        if (gameState.timeLeft <= 0) {
            stopTimer();
            if (!gameState.inputLocked) {
                selectAnswer(-1); // Time's up - no answer selected
            }
        }
    }, 1000);
}

function stopTimer() {
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    document.getElementById('timerCircle').classList.remove('warning');
}

function updateTimerDisplay() {
    document.getElementById('timerText').textContent = gameState.timeLeft;
    const progress = ((30 - gameState.timeLeft) / 30) * 360;
    document.getElementById('timerCircle').style.setProperty('--progress', `${progress}deg`);

    const timerElement = document.getElementById('timerCircle');

    if (gameState.timeLeft <= 5) {
        timerElement.classList.add('warning');
        // Add fire particles for urgency
        if (gameState.timeLeft % 2 === 0) {
            particleSystem.createFireEffect(timerElement);
        }
    } else {
        timerElement.classList.remove('warning');
    }
}

// Editor Functions
function showEditor() {
    showScreen('editor');
    showEditorCategory('countries');
}

function backToGame() {
    if (gameState.teamAScore > 0 || gameState.teamBScore > 0) {
        showScreen('results');
    } else {
        showScreen('intro');
    }
}

function showEditorCategory(category, el) {
    editorState.currentCategory = category;
    editorState.isEditing = false;
    editorState.currentQuestionId = null;

    // Update tab styling
    document.querySelectorAll('.editor-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    if (el) {
        el.classList.add('active');
    }

    updateQuestionList();
    clearQuestionForm();
}

function updateQuestionList() {
    const questionList = document.getElementById('questionList');
    const questions = questionsDatabase[editorState.currentCategory];

    questionList.innerHTML = '';

    questions.forEach((question, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        questionItem.textContent = `${index + 1}. ${question.question}`;
        questionItem.onclick = () => loadQuestionToForm(question.id);
        questionList.appendChild(questionItem);
    });
}

function loadQuestionToForm(questionId) {
    const questions = questionsDatabase[editorState.currentCategory];
    const question = questions.find(q => q.id === questionId);

    if (question) {
        editorState.isEditing = true;
        editorState.currentQuestionId = questionId;

        document.getElementById('questionTextInput').value = question.question;
        document.getElementById('option1Input').value = question.options[0];
        document.getElementById('option2Input').value = question.options[1];
        document.getElementById('option3Input').value = question.options[2];
        document.getElementById('option4Input').value = question.options[3];
        document.getElementById('correctAnswerSelect').value = question.correct;

        // Update question list selection
        document.querySelectorAll('.question-item').forEach((item, index) => {
            if (questions[index].id === questionId) {
                item.classList.add('selected');
            } else {
                item.classList.remove('selected');
            }
        });
    }
}

function saveQuestion() {
    const questionText = document.getElementById('questionTextInput').value.trim();
    const option1 = document.getElementById('option1Input').value.trim();
    const option2 = document.getElementById('option2Input').value.trim();
    const option3 = document.getElementById('option3Input').value.trim();
    const option4 = document.getElementById('option4Input').value.trim();
    const correctAnswer = parseInt(document.getElementById('correctAnswerSelect').value);

    if (!questionText || !option1 || !option2 || !option3 || !option4) {
        alert('يرجى ملء جميع الحقول!');
        return;
    }

    const questions = questionsDatabase[editorState.currentCategory];

    if (editorState.isEditing && editorState.currentQuestionId) {
        // Update existing question
        const questionIndex = questions.findIndex(q => q.id === editorState.currentQuestionId);
        if (questionIndex !== -1) {
            questions[questionIndex] = {
                ...questions[questionIndex],
                question: questionText,
                options: [option1, option2, option3, option4],
                correct: correctAnswer
            };
        }
    } else {
        // Add new question
        const newQuestion = {
            id: `${editorState.currentCategory}_${Date.now()}`,
            question: questionText,
            options: [option1, option2, option3, option4],
            correct: correctAnswer,
            icon: questionsDatabase[editorState.currentCategory][0]?.icon || '❓'
        };
        questions.push(newQuestion);
    }

    saveQuestionsToStorage();
    updateQuestionList();
    clearQuestionForm();

    alert('تم حفظ السؤال بنجاح!');
}

function addNewQuestion() {
    editorState.isEditing = false;
    editorState.currentQuestionId = null;
    clearQuestionForm();

    document.querySelectorAll('.question-item').forEach(item => {
        item.classList.remove('selected');
    });
}

function deleteQuestion() {
    if (!editorState.isEditing || !editorState.currentQuestionId) {
        alert('يرجى اختيار سؤال للحذف!');
        return;
    }

    if (confirm('هل أنت متأكد من حذف هذا السؤال؟')) {
        const questions = questionsDatabase[editorState.currentCategory];
        const questionIndex = questions.findIndex(q => q.id === editorState.currentQuestionId);

        if (questionIndex !== -1) {
            questions.splice(questionIndex, 1);
            saveQuestionsToStorage();
            updateQuestionList();
            clearQuestionForm();
            alert('تم حذف السؤال بنجاح!');
        }
    }
}

function clearQuestionForm() {
    document.getElementById('questionTextInput').value = '';
    document.getElementById('option1Input').value = '';
    document.getElementById('option2Input').value = '';
    document.getElementById('option3Input').value = '';
    document.getElementById('option4Input').value = '';
    document.getElementById('correctAnswerSelect').value = '0';
}

function resetToDefault() {
    if (confirm('هل أنت متأكد من استعادة الأسئلة الافتراضية؟ سيتم فقدان جميع التعديلات!')) {
        questionsDatabase = getDefaultQuestions();
        saveQuestionsToStorage();
        updateQuestionList();
        clearQuestionForm();
        alert('تم استعادة الأسئلة الافتراضية بنجاح!');
    }
}

// Storage Functions
function saveQuestionsToStorage() {
    localStorage.setItem('triviaQuestions', JSON.stringify(questionsDatabase));
}

function loadQuestionsFromStorage() {
    const stored = localStorage.getItem('triviaQuestions');
    if (stored) {
        try {
            questionsDatabase = JSON.parse(stored);
        } catch (e) {
            console.error('Error loading questions from storage:', e);
        }
    }
}

function exportQuestions() {
    const dataStr = JSON.stringify(questionsDatabase, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'trivia_questions.json';
    link.click();
    URL.revokeObjectURL(url);
}

function importQuestions() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const imported = JSON.parse(e.target.result);
                    if (confirm('هل أنت متأكد من استيراد هذه الأسئلة؟ سيتم استبدال الأسئلة الحالية!')) {
                        questionsDatabase = imported;
                        saveQuestionsToStorage();
                        updateQuestionList();
                        alert('تم استيراد الأسئلة بنجاح!');
                    }
                } catch (error) {
                    alert('خطأ في قراءة الملف!');
                }
            };
            reader.readAsText(file);
        }
    };
    input.click();
}

// Particle Effects System
class ParticleSystem {
    constructor() {
        this.particleContainer = null;
        this.init();
    }

    init() {
        if (!this.particleContainer) {
            // Reuse existing particle layer if present
            this.particleContainer = document.getElementById('particleLayer');
            if (!this.particleContainer) {
                this.particleContainer = document.createElement('div');
                this.particleContainer.className = 'particle-container';
                this.particleContainer.id = 'particleLayer';
                document.body.appendChild(this.particleContainer);
            }
        }
    }

    createParticles(type, count, x = null, y = null) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = `${type}-particle`;

                if (x !== null && y !== null) {
                    particle.style.left = x + 'px';
                    particle.style.top = y + 'px';

                    if (type === 'explosion') {
                        const angle = (Math.PI * 2 * i) / count;
                        const velocity = 50 + Math.random() * 100;
                        particle.style.setProperty('--x', `${Math.cos(angle) * velocity}px`);
                        particle.style.setProperty('--y', `${Math.sin(angle) * velocity}px`);
                    }
                } else {
                    particle.style.left = Math.random() * window.innerWidth + 'px';
                    particle.style.top = Math.random() * window.innerHeight + 'px';
                }

                this.particleContainer.appendChild(particle);

                setTimeout(() => {
                    particle.remove();
                }, 3000);
            }, i * 50);
        }
    }

    createCelebration(text) {
        const celebration = document.createElement('div');
        celebration.className = 'celebration-text';
        celebration.textContent = text;
        document.body.appendChild(celebration);

        setTimeout(() => {
            celebration.remove();
        }, 2000);
    }

    createFireEffect(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height;

        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const fireParticle = document.createElement('div');
                fireParticle.className = 'fire-particle';
                fireParticle.style.left = (centerX + (Math.random() - 0.5) * 50) + 'px';
                fireParticle.style.top = centerY + 'px';
                this.particleContainer.appendChild(fireParticle);

                setTimeout(() => {
                    fireParticle.remove();
                }, 2000);
            }, i * 100);
        }
    }
}

const particleSystem = new ParticleSystem();
 

// Enhanced Team Indicator
function updateTeamIndicator() {
    const teamAScore = document.getElementById('teamAScore');
    const teamBScore = document.getElementById('teamBScore');

    if (gameState.currentTeam === 'A') {
        teamAScore.classList.add('active');
        teamBScore.classList.remove('active');
        particleSystem.createFireEffect(teamAScore);
    } else {
        teamAScore.classList.remove('active');
        teamBScore.classList.add('active');
        particleSystem.createFireEffect(teamBScore);
    }
}

// Enhanced Results with Celebration and Leaderboard
function showResults() {
    showScreen('results');

    const winnerTeam = gameState.teamAScore > gameState.teamBScore ? gameState.teamAName :
                      gameState.teamBScore > gameState.teamAScore ? gameState.teamBName : null;
    const winnerScore = Math.max(gameState.teamAScore, gameState.teamBScore);

    document.getElementById('finalTeamAName').textContent = gameState.teamAName;
    document.getElementById('finalTeamBName').textContent = gameState.teamBName;
    document.getElementById('finalTeamAScore').textContent = gameState.teamAScore;
    document.getElementById('finalTeamBScore').textContent = gameState.teamBScore;

    const winnerAnnouncement = document.getElementById('winnerAnnouncement');

    // Update leaderboard entries
    updateLeaderboardDisplay();

    // Update game statistics
    updateGameStatistics();

    if (gameState.teamAScore > gameState.teamBScore) {
        winnerAnnouncement.textContent = `🏆 ${gameState.teamAName} هو الفريق الفائز! 🏆`;
        particleSystem.createCelebration('فوز مذهل! 🎊');
        updateTeamRanking('teamALeaderboard', 'teamARank', 1);
        updateTeamRanking('teamBLeaderboard', 'teamBRank', 2);
    } else if (gameState.teamBScore > gameState.teamAScore) {
        winnerAnnouncement.textContent = `🏆 ${gameState.teamBName} هو الفريق الفائز! 🏆`;
        particleSystem.createCelebration('فوز رائع! 🎊');
        updateTeamRanking('teamALeaderboard', 'teamARank', 2);
        updateTeamRanking('teamBLeaderboard', 'teamBRank', 1);
    } else {
        winnerAnnouncement.textContent = `🏆 تعادل! 🏆`;
        particleSystem.createCelebration('متساويون! 🤝');
        updateTeamRanking('teamALeaderboard', 'teamARank', 0);
        updateTeamRanking('teamBLeaderboard', 'teamBRank', 0);
    }

    // Create celebration particles for the end of game
    particleSystem.createParticles('particle', 20);
}

function updateTeamRanking(elementId, badgeId, rank) {
    const element = document.getElementById(elementId);
    const badge = document.getElementById(badgeId);

    element.classList.remove('rank-1', 'rank-2', 'rank-3');
    badge.classList.remove('rank-1', 'rank-2', 'rank-3');

    if (rank > 0) {
        element.classList.add(`rank-${rank}`);
        badge.textContent = rank;
        badge.classList.add(`rank-${rank}`);
    } else {
        badge.textContent = '=';
    }
}

function updateGameStatistics() {
    const averageTime = gameState.totalAnswers > 0 ?
        Math.round(gameState.totalTime / gameState.totalAnswers) : 0;

    const bestRound = Object.keys(gameState.roundScores).reduce((best, round) => {
        const bestScore = Math.max(gameState.roundScores[best].A, gameState.roundScores[best].B);
        const currentScore = Math.max(gameState.roundScores[round].A, gameState.roundScores[round].B);
        return currentScore > bestScore ? round : best;
    }, 'countries');

    const roundNames = {
        'countries': 'الدول 🌍',
        'football': 'كرة القدم ⚽',
        'puzzles': 'الألغاز ❓',
        'speed': 'السرعة 🕒'
    };

    document.getElementById('correctAnswers').textContent = gameState.correctAnswers;
    document.getElementById('averageTime').textContent = `${averageTime} ثانية`;
    document.getElementById('bestRound').textContent = roundNames[bestRound];
    document.getElementById('quickAnswers').textContent = gameState.quickAnswers;
}

function updateLeaderboardDisplay() {
    const leaderboardList = document.getElementById('leaderboardList');
    const topEntries = leaderboardManager.getTopEntries(5);

    leaderboardList.innerHTML = '';

    if (topEntries.length === 0) {
        leaderboardList.innerHTML = '<div style="text-align: center; color: #999; padding: 20px;">لا توجد نتائج محفوظة بعد</div>';
        return;
    }

    topEntries.forEach((entry, index) => {
        const leaderboardEntry = document.createElement('div');
        leaderboardEntry.className = 'leaderboard-entry-item leaderboard-entry';
        leaderboardEntry.style.animationDelay = `${index * 0.1}s`;

        const rankColors = ['#FFD700', '#C0C0C0', '#CD7F32', '#666', '#999'];
        const rankColor = rankColors[index] || '#999';

        leaderboardEntry.innerHTML = `
            <div class="leaderboard-rank" style="background: ${rankColor}">
                ${index + 1}
            </div>
            <div class="leaderboard-info">
                <div class="leaderboard-name">${entry.teamName}</div>
                <div class="leaderboard-details">
                    ${entry.stats?.correctAnswers || 0} إجابات صحيحة • ${entry.date}
                </div>
            </div>
            <div class="leaderboard-score">${entry.score}</div>
        `;

        leaderboardList.appendChild(leaderboardEntry);
    });
}

function saveToLeaderboard() {
    const winnerTeam = gameState.teamAScore > gameState.teamBScore ? gameState.teamAName :
                      gameState.teamBScore > gameState.teamAScore ? gameState.teamBName :
                      `${gameState.teamAName} & ${gameState.teamBName}`;

    const winnerScore = Math.max(gameState.teamAScore, gameState.teamBScore);

    const stats = {
        correctAnswers: gameState.correctAnswers,
        totalAnswers: gameState.totalAnswers,
        quickAnswers: gameState.quickAnswers,
        averageTime: gameState.totalAnswers > 0 ?
            Math.round(gameState.totalTime / gameState.totalAnswers) : 0,
        rounds: gameState.roundScores
    };

    leaderboardManager.addEntry(winnerTeam, winnerScore, stats);
    updateLeaderboardDisplay();

    particleSystem.createCelebration('تم الحفظ بنجاح! 💾');
}

// Enhanced Title Animation
function enhanceTitleAnimations() {
    const titles = document.querySelectorAll('.game-title');
    titles.forEach(title => {
        title.setAttribute('data-text', title.textContent);
    });
}

// Game Stability Improvements
function handleErrors() {
    window.addEventListener('error', (e) => {
        console.error('Game Error:', e.error);
        particleSystem.createCelebration('حدث خطأ! 🔄');
    });

    window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled Promise Rejection:', e.reason);
        particleSystem.createCelebration('خطأ غير معالج! 🔄');
    });
}

// Initialize Enhanced Features
function init() {
    loadQuestionsFromStorage();
    showScreen('intro');
    enhanceTitleAnimations();
    handleErrors();

    // Create initial particle effect
    setTimeout(() => {
        particleSystem.createParticles('particle', 10);
    }, 1000);
}

// Initialize the game when page loads
window.onload = init;