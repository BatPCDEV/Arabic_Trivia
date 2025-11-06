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
            currentRoundIndex: 0
        };

        // Questions Database
        let questionsDatabase = {
            countries: [
                {
                    id: "country_001",
                    question: "ما هي عاصمة فرنسا؟",
                    options: ["باريس", "لندن", "برلين", "مدريد"],
                    correct: 0,
                    icon: "🌍"
                },
                {
                    id: "country_002",
                    question: "ما هي أكبر دولة في العالم من حيث المساحة؟",
                    options: ["كندا", "الصين", "روسيا", "الولايات المتحدة"],
                    correct: 2,
                    icon: "🌍"
                },
                {
                    id: "country_003",
                    question: "كم عدد دول العالم؟",
                    options: ["195", "200", "185", "210"],
                    correct: 0,
                    icon: "🌍"
                },
                {
                    id: "country_004",
                    question: "ما هي عاصمة اليابان؟",
                    options: ["سيول", "بكين", "طوكيو", "بانكوك"],
                    correct: 2,
                    icon: "🌍"
                }
            ],
            football: [
                {
                    id: "football_001",
                    question: "من فاز بكأس العالم 2022؟",
                    options: ["الأرجنتين", "فرنسا", "البرازيل", "ألمانيا"],
                    correct: 0,
                    icon: "⚽"
                },
                {
                    id: "football_002",
                    question: "كم عدد لاعبي كرة القدم في كل فريق؟",
                    options: ["9", "10", "11", "12"],
                    correct: 2,
                    icon: "⚽"
                },
                {
                    id: "football_003",
                    question: "أين تقع كأس العالم 2026؟",
                    options: ["أوروبا", "أمريكا الشمالية", "آسيا", "أمريكا الجنوبية"],
                    correct: 1,
                    icon: "⚽"
                },
                {
                    id: "football_004",
                    question: "من هو أفضل هداف في تاريخ كأس العالم؟",
                    options: ["ميسي", "رونالدو", "مارادونا", "كلوزه"],
                    correct: 3,
                    icon: "⚽"
                }
            ],
            puzzles: [
                {
                    id: "puzzle_001",
                    question: "ما هو الشيء الذي يكسر ولا يلمس؟",
                    options: ["الصمت", "الزجاج", "الوعد", "القلب"],
                    correct: 0,
                    icon: "❓"
                },
                {
                    id: "puzzle_002",
                    question: "ما هو الشيء الذي كلما أخذت منه كبر؟",
                    options: ["الحفرة", "العلم", "العمر", "المال"],
                    correct: 0,
                    icon: "❓"
                },
                {
                    id: "puzzle_003",
                    question: "ما هو الشيء الذي له وجه但没有 عيون؟",
                    options: ["الساعة", "المرآة", "الكتاب", "العملة"],
                    correct: 0,
                    icon: "❓"
                },
                {
                    id: "puzzle_004",
                    question: "ما هو الشيء الذي يمشي ولا لديه أقدام؟",
                    options: ["الوقت", "الساعة", "الظل", "الغيوم"],
                    correct: 2,
                    icon: "❓"
                }
            ],
            speed: [
                {
                    id: "speed_001",
                    question: "2+2×2؟",
                    options: ["6", "8", "4", "10"],
                    correct: 0,
                    icon: "🕒"
                },
                {
                    id: "speed_002",
                    question: "كم عدد أيام السنة؟",
                    options: ["364", "365", "366", "360"],
                    correct: 1,
                    icon: "🕒"
                },
                {
                    id: "speed_003",
                    question: "ما هي عاصمة السعودية؟",
                    options: ["جدة", "الرياض", "مكة", "المدينة"],
                    correct: 1,
                    icon: "🕒"
                },
                {
                    id: "speed_004",
                    question: "كم عدد الكواكب في المجموعة الشمسية؟",
                    options: ["7", "8", "9", "10"],
                    correct: 1,
                    icon: "🕒"
                }
            ]
        };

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

            document.getElementById('questionText').textContent = gameState.currentQuestion.question;

            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';

            gameState.currentQuestion.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option';
                optionElement.textContent = option;
                optionElement.onclick = () => selectAnswer(index);
                optionsContainer.appendChild(optionElement);
            });

            document.getElementById('nextQuestionBtn').classList.add('hidden');

            startTimer();
        }

        function selectAnswer(answerIndex) {
            stopTimer();

            const options = document.querySelectorAll('.option');
            const isCorrect = answerIndex === gameState.currentQuestion.correct;

            options.forEach((option, index) => {
                option.onclick = null;
                if (index === gameState.currentQuestion.correct) {
                    option.classList.add('correct');
                } else if (index === answerIndex && !isCorrect) {
                    option.classList.add('incorrect');
                }
            });

            // Update score
            let points = 0;
            if (isCorrect) {
                points = 1;

                // Bonus point for quick answer (under 10 seconds)
                const timeTaken = (Date.now() - gameState.questionStartTime) / 1000;
                if (timeTaken < 10) {
                    points = 2;
                }

                if (gameState.currentTeam === 'A') {
                    gameState.teamAScore += points;
                    document.getElementById('teamAScoreValue').textContent = gameState.teamAScore;
                } else {
                    gameState.teamBScore += points;
                    document.getElementById('teamBScoreValue').textContent = gameState.teamBScore;
                }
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
            } else {
                teamAScore.classList.remove('active');
                teamBScore.classList.add('active');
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

            document.getElementById('finalTeamAName').textContent = gameState.teamAName;
            document.getElementById('finalTeamBName').textContent = gameState.teamBName;
            document.getElementById('finalTeamAScore').textContent = gameState.teamAScore;
            document.getElementById('finalTeamBScore').textContent = gameState.teamBScore;

            const winnerAnnouncement = document.getElementById('winnerAnnouncement');
            if (gameState.teamAScore > gameState.teamBScore) {
                winnerAnnouncement.textContent = `🏆 ${gameState.teamAName} هو الفريق الفائز! 🏆`;
            } else if (gameState.teamBScore > gameState.teamAScore) {
                winnerAnnouncement.textContent = `🏆 ${gameState.teamBName} هو الفريق الفائز! 🏆`;
            } else {
                winnerAnnouncement.textContent = `🏆 تعادل! 🏆`;
            }
        }

        function resetGame() {
            gameState.currentTeam = 'A';
            gameState.currentRoundIndex = 0;
            gameState.currentQuestionIndex = 0;
            gameState.teamAScore = 0;
            gameState.teamBScore = 0;
            gameState.timeLeft = 30;

            document.getElementById('teamAScoreValue').textContent = '0';
            document.getElementById('teamBScoreValue').textContent = '0';

            showScreen('intro');
        }

        // Timer Functions
        function startTimer() {
            gameState.timeLeft = 30;
            updateTimerDisplay();

            gameState.timer = setInterval(() => {
                gameState.timeLeft--;
                updateTimerDisplay();

                if (gameState.timeLeft <= 5) {
                    document.getElementById('timerCircle').classList.add('warning');
                }

                if (gameState.timeLeft <= 0) {
                    stopTimer();
                    selectAnswer(-1); // Time's up - no answer selected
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

        function showEditorCategory(category) {
            editorState.currentCategory = category;
            editorState.isEditing = false;
            editorState.currentQuestionId = null;

            // Update tab styling
            document.querySelectorAll('.editor-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            event.target.classList.add('active');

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

        function getDefaultQuestions() {
            return {
                countries: [
                    {
                        id: "country_001",
                        question: "ما هي عاصمة فرنسا؟",
                        options: ["باريس", "لندن", "برلين", "مدريد"],
                        correct: 0,
                        icon: "🌍"
                    },
                    {
                        id: "country_002",
                        question: "ما هي أكبر دولة في العالم من حيث المساحة؟",
                        options: ["كندا", "الصين", "روسيا", "الولايات المتحدة"],
                        correct: 2,
                        icon: "🌍"
                    },
                    {
                        id: "country_003",
                        question: "كم عدد دول العالم؟",
                        options: ["195", "200", "185", "210"],
                        correct: 0,
                        icon: "🌍"
                    },
                    {
                        id: "country_004",
                        question: "ما هي عاصمة اليابان؟",
                        options: ["سيول", "بكين", "طوكيو", "بانكوك"],
                        correct: 2,
                        icon: "🌍"
                    }
                ],
                football: [
                    {
                        id: "football_001",
                        question: "من فاز بكأس العالم 2022؟",
                        options: ["الأرجنتين", "فرنسا", "البرازيل", "ألمانيا"],
                        correct: 0,
                        icon: "⚽"
                    },
                    {
                        id: "football_002",
                        question: "كم عدد لاعبي كرة القدم في كل فريق؟",
                        options: ["9", "10", "11", "12"],
                        correct: 2,
                        icon: "⚽"
                    },
                    {
                        id: "football_003",
                        question: "أين تقع كأس العالم 2026؟",
                        options: ["أوروبا", "أمريكا الشمالية", "آسيا", "أمريكا الجنوبية"],
                        correct: 1,
                        icon: "⚽"
                    },
                    {
                        id: "football_004",
                        question: "من هو أفضل هداف في تاريخ كأس العالم؟",
                        options: ["ميسي", "رونالدو", "مارادونا", "كلوزه"],
                        correct: 3,
                        icon: "⚽"
                    }
                ],
                puzzles: [
                    {
                        id: "puzzle_001",
                        question: "ما هو الشيء الذي يكسر ولا يلمس؟",
                        options: ["الصمت", "الزجاج", "الوعد", "القلب"],
                        correct: 0,
                        icon: "❓"
                    },
                    {
                        id: "puzzle_002",
                        question: "ما هو الشيء الذي كلما أخذت منه كبر؟",
                        options: ["الحفرة", "العلم", "العمر", "المال"],
                        correct: 0,
                        icon: "❓"
                    },
                    {
                        id: "puzzle_003",
                        question: "ما هو الشيء الذي له وجه但没有 عيون؟",
                        options: ["الساعة", "المرآة", "الكتاب", "العملة"],
                        correct: 0,
                        icon: "❓"
                    },
                    {
                        id: "puzzle_004",
                        question: "ما هو الشيء الذي يمشي ولا لديه أقدام؟",
                        options: ["الوقت", "الساعة", "الظل", "الغيوم"],
                        correct: 2,
                        icon: "❓"
                    }
                ],
                speed: [
                    {
                        id: "speed_001",
                        question: "2+2×2؟",
                        options: ["6", "8", "4", "10"],
                        correct: 0,
                        icon: "🕒"
                    },
                    {
                        id: "speed_002",
                        question: "كم عدد أيام السنة؟",
                        options: ["364", "365", "366", "360"],
                        correct: 1,
                        icon: "🕒"
                    },
                    {
                        id: "speed_003",
                        question: "ما هي عاصمة السعودية؟",
                        options: ["جدة", "الرياض", "مكة", "المدينة"],
                        correct: 1,
                        icon: "🕒"
                    },
                    {
                        id: "speed_004",
                        question: "كم عدد الكواكب في المجموعة الشمسية؟",
                        options: ["7", "8", "9", "10"],
                        correct: 1,
                        icon: "🕒"
                    }
                ]
            };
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

        // Initialize the game when page loads
        window.onload = init;
