document.addEventListener('DOMContentLoaded', () => {
    // --- Data Kuis dan Multibahasa ---
    const translation = {
        id: {
            heroTitle: "Quick Quiz - Uji Pengetahuan Anda!",
            heroSubtitle: "Permainan kuis cepat dan seru untuk semua usia.",
            playButton: "Mainkan",
            gameTitle: "Permainan Dimulai",
            submitButton: "Selesai",
            resultTitle: "Hasil Kuis",
            finalScore: "Skor Anda:",
            restartButton: "Main Lagi",
            madeBy: "Dibuat oleh",
            correctStatement: "Jawaban Benar:",
            incorrectStatement: "Jawaban Anda Salah. Jawaban Benar:",
            progressText: (current, total) => `Pertanyaan ${current} dari ${total}`,
            q1: { text: "Siapakah Presiden pertama Indonesia?", options: ["Soeharto", "Soekarno", "Joko Widodo", "B.J. Habibie"], answer: "Soekarno" },
            q2: { text: "Planet manakah yang dikenal sebagai 'Planet Merah'?", options: ["Venus", "Mars", "Jupiter", "Saturnus"], answer: "Mars" },
            q3: { text: "Berapakah jumlah sisi pada segitiga?", options: ["Dua", "Tiga", "Empat", "Lima"], answer: "Tiga" },
            q4: { text: "Apa nama mata uang Jepang?", options: ["Yuan", "Won", "Yen", "Ringgit"], answer: "Yen" },
            q5: { text: "Senyawa kimia air adalah...", options: ["CO2", "O2", "H2O", "NaCl"], answer: "H2O" },
            q6: { text: "Organ terbesar di tubuh manusia adalah?", options: ["Hati", "Otak", "Kulit", "Jantung"], answer: "Kulit" },
            q7: { text: "Negara yang terkenal dengan 'Tembok Besar' adalah...", options: ["India", "Jepang", "Korea", "Tiongkok"], answer: "Tiongkok" },
            q8: { text: "Siapakah yang menulis drama 'Romeo dan Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: "William Shakespeare" },
            q9: { text: "Dalam sistem tata surya, planet terdekat dengan matahari adalah?", options: ["Bumi", "Venus", "Merkurius", "Mars"], answer: "Merkurius" },
            q10: { text: "Burung apa yang tidak bisa terbang?", options: ["Elang", "Merpati", "Penguin", "Gagak"], answer: "Penguin" },
            q11: { text: "Ibu kota negara Australia adalah?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: "Canberra" },
            q12: { text: "Alat musik yang dimainkan dengan cara dipetik adalah?", options: ["Piano", "Gitar", "Drum", "Seruling"], answer: "Gitar" },
            q13: { text: "Hewan mamalia yang bisa terbang adalah?", options: ["Kelelawar", "Burung", "Lebah", "Kucing"], answer: "Kelelawar" },
            q14: { text: "Warna yang dihasilkan dari campuran Biru dan Kuning adalah?", options: ["Ungu", "Merah", "Hijau", "Jingga"], answer: "Hijau" },
            q15: { text: "Berapa hari dalam satu tahun kabisat?", options: ["365", "366", "360", "364"], answer: "366" },
            q16: { text: "Struktur bangunan tertinggi di dunia (saat ini) adalah?", options: ["Menara Eiffel", "Burj Khalifa", "Shanghai Tower", "Taipei 101"], answer: "Burj Khalifa" },
            q17: { text: "Apa satuan dasar energi dalam fisika?", options: ["Watt", "Newton", "Joule", "Volt"], answer: "Joule" },
            q18: { text: "Berapakah nilai Pi (hingga dua desimal)?", options: ["3.14", "3.41", "3.01", "3.10"], answer: "3.14" },
            q19: { text: "Sungai terpanjang di dunia adalah?", options: ["Amazon", "Nil", "Yangtze", "Mississippi"], answer: "Nil" },
            q20: { text: "Jenis makanan apa yang mengandung banyak protein?", options: ["Nasi", "Telur", "Kentang", "Gula"], answer: "Telur" },
        },
        en: {
            heroTitle: "Quick Quiz - Test Your Knowledge!",
            heroSubtitle: "A fast and fun quiz game for all ages.",
            playButton: "Play",
            gameTitle: "Game Started",
            submitButton: "Finish",
            resultTitle: "Quiz Result",
            finalScore: "Your Score:",
            restartButton: "Play Again",
            madeBy: "Made by",
            correctStatement: "Correct Answer:",
            incorrectStatement: "Your Answer is Wrong. Correct Answer:",
            progressText: (current, total) => `Question ${current} of ${total}`,
            q1: { text: "Who was the first President of Indonesia?", options: ["Soeharto", "Soekarno", "Joko Widodo", "B.J. Habibie"], answer: "Soekarno" },
            q2: { text: "Which planet is known as the 'Red Planet'?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: "Mars" },
            q3: { text: "How many sides does a triangle have?", options: ["Two", "Three", "Four", "Five"], answer: "Three" },
            q4: { text: "What is the name of the currency of Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], answer: "Yen" },
            q5: { text: "The chemical compound of water is...", options: ["CO2", "O2", "H2O", "NaCl"], answer: "H2O" },
            q6: { text: "The largest organ in the human body is?", options: ["Liver", "Brain", "Skin", "Heart"], answer: "Skin" },
            q7: { text: "The country famous for the 'Great Wall' is...", options: ["India", "Japan", "Korea", "China"], answer: "China" },
            q8: { text: "Who wrote the play 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: "William Shakespeare" },
            q9: { text: "In the solar system, the planet closest to the sun is?", options: ["Earth", "Venus", "Mercury", "Mars"], answer: "Mercury" },
            q10: { text: "Which bird cannot fly?", options: ["Eagle", "Pigeon", "Penguin", "Crow"], answer: "Penguin" },
            q11: { text: "The capital city of Australia is?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: "Canberra" },
            q12: { text: "Which musical instrument is played by plucking?", options: ["Piano", "Guitar", "Drum", "Flute"], answer: "Guitar" },
            q13: { text: "Which flying mammal is there?", options: ["Bat", "Bird", "Bee", "Cat"], answer: "Bat" },
            q14: { text: "The color resulting from mixing Blue and Yellow is?", options: ["Purple", "Red", "Green", "Orange"], answer: "Green" },
            q15: { text: "How many days are in a leap year?", options: ["365", "366", "360", "364"], answer: "366" },
            q16: { text: "The tallest building structure in the world (currently) is?", options: ["Eiffel Tower", "Burj Khalifa", "Shanghai Tower", "Taipei 101"], answer: "Burj Khalifa" },
            q17: { text: "What is the basic unit of energy in physics?", options: ["Watt", "Newton", "Joule", "Volt"], answer: "Joule" },
            q18: { text: "What is the value of Pi (to two decimal places)?", options: ["3.14", "3.41", "3.01", "3.10"], answer: "3.14" },
            q19: { text: "The longest river in the world is?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" },
            q20: { text: "What type of food contains a lot of protein?", options: ["Rice", "Egg", "Potato", "Sugar"], answer: "Egg" },
        }
    };

    let currentLang = 'id';
    let quizData = [];
    const NUM_QUESTIONS = 20;
    let userAnswers = {}; // {q1: 'jawaban user', q2: 'jawaban user'}

    // Mendapatkan semua pertanyaan
    function getQuizData(lang) {
        const data = translation[lang];
        const questions = [];
        for (let i = 1; i <= NUM_QUESTIONS; i++) {
            questions.push(data[`q${i}`]);
        }
        return questions;
    }

    // --- DOM Elements ---
    const homePage = document.getElementById('home-page');
    const gamePage = document.getElementById('game-page');
    const resultPage = document.getElementById('result-page');
    const playButton = document.getElementById('play-button');
    const submitButton = document.getElementById('submit-button');
    const restartButton = document.getElementById('restart-button');
    const quizContainer = document.getElementById('quiz-container');
    const scoreDisplay = document.getElementById('final-score');
    const answersReview = document.getElementById('answers-review');
    const langButtons = document.querySelectorAll('.lang-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    // --- Fungsi Navigasi Halaman ---
    function navigateTo(targetPage) {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.add('hidden-page');
            page.classList.remove('active-page');
            page.style.display = 'none';
        });
        targetPage.style.display = 'block';
        setTimeout(() => {
            targetPage.classList.remove('hidden-page');
            targetPage.classList.add('active-page');
        }, 10);
    }

    // --- Fungsi Multibahasa ---
    function updateLanguage(lang) {
        currentLang = lang;
        langButtons.forEach(btn => btn.classList.remove('active'));
        document.getElementById(`lang-${lang}`).classList.add('active');

        // Update teks
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (translation[lang][key]) {
                el.textContent = translation[lang][key];
            }
        });
        
        // Update progress text jika di halaman game
        if (gamePage.classList.contains('active-page')) {
            updateProgress();
        }

        // Jika berada di halaman game, render ulang pertanyaan (untuk kasus perpindahan bahasa saat bermain)
        if (quizContainer.children.length > 0) {
            renderQuiz();
        }
    }

    // --- Fungsi Kuis ---
    function renderQuiz() {
        quizData = getQuizData(currentLang); // Ambil data kuis yang diperbarui
        quizContainer.innerHTML = '';
        quizData.forEach((q, index) => {
            const qNum = index + 1;
            const questionCard = document.createElement('div');
            questionCard.className = 'question-card';
            questionCard.id = `q-${qNum}`;

            const questionText = document.createElement('p');
            questionText.textContent = `${qNum}. ${q.text}`;
            questionCard.appendChild(questionText);

            const optionsGroup = document.createElement('div');
            optionsGroup.className = 'options-group';

            q.options.forEach(option => {
                const optionId = `q${qNum}-opt-${option.replace(/\s/g, '-')}`;
                
                const input = document.createElement('input');
                input.type = 'radio';
                input.name = `question-${qNum}`;
                input.id = optionId;
                input.value = option;
                input.addEventListener('change', handleAnswerChange);

                // Cek jika jawaban sudah pernah diisi
                if (userAnswers[`q${qNum}`] === option) {
                    input.checked = true;
                }

                const label = document.createElement('label');
                label.htmlFor = optionId;
                label.textContent = option;

                optionsGroup.appendChild(input);
                optionsGroup.appendChild(label);
            });

            questionCard.appendChild(optionsGroup);
            quizContainer.appendChild(questionCard);
        });

        // Pastikan state tombol Selesai diperbarui
        checkCompletion();
        updateProgress();
    }

    function handleAnswerChange(event) {
        const questionName = event.target.name; // e.g., question-1
        const questionKey = questionName.split('-')[1]; // e.g., 1
        const answer = event.target.value;
        userAnswers[`q${questionKey}`] = answer;
        
        // Animasi feedback visual singkat
        const card = event.target.closest('.question-card');
        card.style.transform = 'scale(0.98)';
        card.style.boxShadow = '0 0 10px var(--pastel-yellow)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
            card.style.boxShadow = 'inset 0 0 5px rgba(0, 0, 0, 0.1)';
        }, 150);

        checkCompletion();
        updateProgress();
    }

    function checkCompletion() {
        const answeredCount = Object.keys(userAnswers).length;
        const isCompleted = answeredCount === NUM_QUESTIONS;
        submitButton.disabled = !isCompleted;

        if (isCompleted) {
            submitButton.classList.remove('hidden');
        } else {
             // Sembunyikan jika kurang dari 50%
            if (answeredCount < NUM_QUESTIONS / 2) { 
                submitButton.classList.add('hidden');
            }
        }
    }

    function updateProgress() {
        const answeredCount = Object.keys(userAnswers).length;
        const percentage = (answeredCount / NUM_QUESTIONS) * 100;
        progressBar.style.width = `${percentage}%`;
        
        progressText.textContent = translation[currentLang].progressText(answeredCount, NUM_QUESTIONS);
    }

    function calculateScoreAndReview() {
        let score = 0;
        answersReview.innerHTML = '';
        quizData = getQuizData(currentLang); // Pastikan data kuis sesuai bahasa saat ini

        quizData.forEach((q, index) => {
            const qNum = index + 1;
            const userAns = userAnswers[`q${qNum}`];
            const correctAns = q.answer;
            const isCorrect = userAns === correctAns;

            const reviewItem = document.createElement('div');
            reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;

            if (isCorrect) {
                score++;
                reviewItem.innerHTML = `
                    <i class="fas fa-check status-icon"></i>
                    <strong>${qNum}. ${q.text}</strong>
                    <span class="correct-answer">Jawaban Anda: ${userAns}</span>
                `;
            } else {
                reviewItem.innerHTML = `
                    <i class="fas fa-times status-icon"></i>
                    <strong>${qNum}. ${q.text}</strong>
                    <span class="correct-answer">
                        <span style="color: red;">${translation[currentLang].incorrectStatement}</span> ${correctAns}
                    </span>
                    <span class="correct-answer">Jawaban Anda: <span style="font-weight: bold; color: var(--dark-text);">${userAns || 'TIDAK DIJAWAB'}</span></span>
                `;
            }
            answersReview.appendChild(reviewItem);
        });

        scoreDisplay.textContent = `${score}/${NUM_QUESTIONS}`;
    }

    // --- Event Listeners ---
    playButton.addEventListener('click', () => {
        userAnswers = {}; // Reset Jawaban
        renderQuiz(); // Render kuis sesuai bahasa yang dipilih
        navigateTo(gamePage);
    });

    submitButton.addEventListener('click', () => {
        calculateScoreAndReview();
        navigateTo(resultPage);
    });

    restartButton.addEventListener('click', () => {
        navigateTo(homePage);
        // Reset state di halaman home
        submitButton.classList.add('hidden');
        submitButton.disabled = true;
    });

    langButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const lang = e.target.id.split('-')[1];
            updateLanguage(lang);
        });
    });

    // --- Inisialisasi ---
    updateLanguage('id'); // Mulai dengan bahasa Indonesia
    navigateTo(homePage);
});