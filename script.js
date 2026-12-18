 
// ՀԱՅՈՑ ԱՅԲՈՒԲԵՆ ԵՎ ԲԱՌԵՐ

const alphabet = [
["Ա", ["Արջ", "Աղվես", "Անտառ", "Արև", "Աղավնի", "Ամպ"]],
["Բ", ["Բալ", "Բադ", "Բաժակ", "Բերան", "Բանակ", "Բույս"]],
["Գ", ["Գիրք", "Գայլ", "Գնդակ", "Գետ", "Գարուն", "Գդալ"]],
["Դ", ["Դուռ", "Դաս", "Դդում", "Դանակ", "Դպրոց", "Դաշտ"]],
["Ե", ["Ելակ", "Եղնիկ", "Երկինք", "Երազ", "Երգ", "Երեխա"]],
["Զ", ["Զատիկ", "Զամբյուղ", "Զանգ", "Զգեստ", "Զարդ", "Զեբր"]],
["Է", ["Էշ", "Էջ", "Էակ", "Էկրան", "Էություն", "Էլեկտրականություն"]],
["Ը", ["Ընկեր", "Ընտանիք", "Ընձուղտ", "Ընթերցում", "Ընտրություն", "Ընկույզ"]],
["Թ", ["Թութակ", "Թուղթ", "Թռչուն", "Թեյ", "Թագ", "Թմբուկ"]],
["Ժ", ["Ժամ", "Ժամացույց", "Ժպիտ", "Ժողով", "Ժողովուրդ", "Ժապավեն"]],
["Ի", ["Իշուկ", "Իրիկուն", "Իմաստ", "Իշխան", "Ինքնաթիռ", "Իրավունք"]],
["Լ", ["Լուսին", "Լիճ", "Լեռ", "Լամպ", "Լուսանկար", "Լավաշ"]],
["Խ", ["Խնձոր", "Խաղ", "Խոտ", "Խոհանոց", "Խոզ", "Խաղալիք"]],
["Ծ", ["Ծաղիկ", "Ծառ", "Ծով", "Ծիրան", "Ծիծեռնակ", "Ծիծաղ"]],
["Կ", ["Կատու", "Կով", "Կոշիկ", "Կապիկ", "Կարմիր", "Կակաչ"]],
["Հ", ["Հայաստան", "Հաց", "Հեծանիվ", "Հեքիաթ", "Հայրիկ", "Հավ"]],
["Ձ", ["Ձուկ", "Ձի", "Ձմեռ", "Ձնագնդի", "Ձոր", "Ձեռնոց"]],
["Ղ", ["Ղեկ", "Ղողանջ", "Ղափամա", "Ղազար", "Ղարաբաղ", "Ղեկավար"]],
["Ճ", ["Ճուտիկ", "Ճամփա", "Ճյուղ", "Ճաշ", "Ճոճանակ", "Ճերմակ"]],
["Մ", ["Մայրիկ", "Մատիտ", "Մեքենա", "Մեղու", "Մուկ", "Մրգեր"]],
["Յ", ["Յասաման", "Յոթ", "Յուղ", "Յուրաքանչյուր", "Յուղաներկ", "Յուրացում"]],
["Ն", ["Նապաստակ", "Նուռ", "Նամակ", "Նավ", "Նարինջ", "Նկար"]],
["Շ", ["Շուն", "Շոկոլադ", "Շապիկ", "Շաքար", "Շենք", "Շերեփ"]],
["Ո", ["Ոզնի", "Ոսկի", "Ոտք", "Որսորդ", "Ոլոռ", "Ոսկոր"]],
["Չ", ["Չամիչ", "Չմուշկ", "Չղջիկ", "Չափ", "Չոր", "Չամադան"]],
["Պ", ["Պանիր", "Պաղպաղակ", "Պատ", "Պարան", "Պապիկ", "Պատուհան"]],
["Ջ", ["Ջուր", "Ջութակ", "Ջրվեժ", "Ջերմություն", "Ջայլամ", "Ջրաղաց"]],
["Ռ", ["Ռադիո", "Ռետին", "Ռոբոտ", "Ռազմիկ", "Ռումբ", "Ռոք"]],
["Ս", ["Սեղան", "Սիրտ", "Սունկ", "Սար", "Սպիտակ", "Սալոր"]],
["Վ", ["Վարդ", "Վագր", "Վազք", "Վարունգ", "Վերարկու", "Վիշապ"]],
["Տ", ["Տանձ", "Տուն", "Տետր", "Տատիկ", "Տերև", "Տոն"]],
["Ր", ["Րոպե", "Րոպեական", "Րոպեաչափ", "Րաֆֆի", "Րոպեներ", "Րոպեաչափություն"]],
["Ց", ["Ցուլ", "Ցորեն", "Ցանց", "Ցանկություն", "Ցատկ", "Ցուրտ"]],
["Ու", ["Ուսուցիչ", "Ուղտ", "Ուլ", "Ուրախություն", "Ուսանող", "Ուղի"]],
["Փ", ["Փիղ", "Փետուր", "Փայտ", "Փուչիկ", "Փոքրիկ", "Փաթիլ"]],
["Ք", ["Քար", "Քամի", "Քույր", "Քաղաք", "Քաղցր", "Քնար"]],
["Օ", ["Օդ", "Օձ", "Օր", "Օրացույց", "Օճառ", "Օպերա"]],
["Ֆ", ["Ֆուտբոլ", "Ֆիլմ", "Ֆերմա", "Ֆիզիկա", "Ֆոտո", "Ֆլեյտա"]],
["և", ["Հաց և պանիր", "Մայր և հայր", "Արև և լուսին", "Գիրք և տետր", "Խաղ և երգ", "Սեր և բարություն"]]
];

// 38 տառերը, իսկ վերջինը՝ և կապակցական նշանը
const playableAlphabet = alphabet.slice(0, 38);


// ԱՅԲՈՒԲԵՆԻ ՔԱՐՏԵՐ

const alphabetGrid = document.getElementById("alphabetGrid");

alphabet.forEach((item, index) => {
    const card = document.createElement("button");

    card.className = "letter-card";

    card.innerHTML = `
        <strong>${item[0]}</strong>
        <span>Սեղմի՛ր</span>
    `;

    card.onclick = () => showWords(index);

    alphabetGrid.appendChild(card);
});


// ՏԱՌԻ ՎՐԱ ՍԵՂՄԵԼԻՍ ԲԱՌԵՐԻ ՑՈՒՑԱԴՐՈՒՄ

function showWords(index) {
    const item = alphabet[index];

    document.querySelectorAll(".letter-card").forEach(card => {
        card.classList.remove("selected");
    });

    document.querySelectorAll(".letter-card")[index]
        .classList.add("selected");

    const box = document.getElementById("letterWords");

    box.innerHTML = `
        <div class="selected-letter">${item[0]}</div>

        <h3>${item[0]} տառով սկսվող բառեր</h3>

        <div class="words-list">
            ${item[1].map((word, i) => `
                <div class="word-item">
                    <span>${i + 1}.</span> ${word}
                </div>
            `).join("")}
        </div>
    `;

    box.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


// ՍՈՎՈՐԵՆՔ ՏԱՌԵՐԸ

let currentLetter = 0;

function showLetter(index) {
    currentLetter = index;

    const item = alphabet[index];

    document.getElementById("learnLetter").textContent = item[0];

    document.getElementById("learnWord").textContent =
        item[0] + " տառով սկսվող բառեր";

    document.getElementById("learnDescription").textContent =
        item[1].join(" • ");
}

function nextLetter() {
    showLetter((currentLetter + 1) % alphabet.length);
}

function previousLetter() {
    showLetter(
        (currentLetter - 1 + alphabet.length) % alphabet.length
    );
}


// ՁԱՅՆԱՅԻՆ ԸՆԹԵՐՑՈՒՄ

function speakLetter() {
    if (!("speechSynthesis" in window)) {
        alert("Ձայնային հնարավորությունը հասանելի չէ։");
        return;
    }

    speechSynthesis.cancel();

    const item = alphabet[currentLetter];

    const utterance = new SpeechSynthesisUtterance(
        item[0] + ". " + item[1].join(". ")
    );

    utterance.lang = "hy-AM";
    utterance.rate = 0.75;

    speechSynthesis.speak(utterance);
}


// ԽԱՂ 1. ԳՏԻՐ ՏԱՌԸ

let targetLetter = "";

function startLetterGame() {
    const random = playableAlphabet[
        Math.floor(Math.random() * playableAlphabet.length)
    ];

    targetLetter = random[0];

    let choices = [targetLetter];

    while (choices.length < 4) {
        const letter = playableAlphabet[
            Math.floor(Math.random() * playableAlphabet.length)
        ][0];

        if (!choices.includes(letter)) {
            choices.push(letter);
        }
    }

    choices.sort(() => Math.random() - 0.5);

    document.getElementById("letterGame").innerHTML = `
        <h3>Գտի՛ր այս տառը՝ ${targetLetter}</h3>

        ${choices.map(letter => `
            <button class="option-btn"
                onclick="checkLetter('${letter}', this)">
                ${letter}
            </button>
        `).join("")}

        <p id="letterFeedback" class="game-feedback"></p>
    `;
}

function checkLetter(letter, button) {
    const feedback = document.getElementById("letterFeedback");

    if (letter === targetLetter) {
        feedback.textContent = "🎉 Ապրե՛ս։ Ճիշտ պատասխան է։";
        button.style.background = "#b9f4d0";
    } else {
        feedback.textContent = "😊 Փորձի՛ր կրկին։";
        button.style.background = "#ffd3dc";
    }
}


// ԽԱՂ 2. ՀԻՇՈՂՈՒԹՅՈՒՆ

let memoryFirst = null;
let memoryLocked = false;
let memoryMatches = 0;
let memoryMoves = 0;

function startMemoryGame() {
    const area = document.getElementById("memoryGame");

    const selected = [...playableAlphabet]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);

    let cards = [];

    selected.forEach(item => {
        cards.push({
            id: item[0],
            content: item[0]
        });

        cards.push({
            id: item[0],
            content: item[1][0]
        });
    });

    cards.sort(() => Math.random() - 0.5);

    memoryFirst = null;
    memoryLocked = false;
    memoryMatches = 0;
    memoryMoves = 0;

    area.innerHTML = `
        <p id="memoryStatus" class="game-feedback">
            Գտնված զույգեր՝ 0 / 4
        </p>

        <div class="memory-grid">
            ${cards.map((card, index) => `
                <button class="memory-card"
                    data-id="${card.id}"
                    data-content="${card.content}"
                    onclick="flipCard(this)">?</button>
            `).join("")}
        </div>
    `;
}

function flipCard(button) {
    if (
        memoryLocked ||
        button.classList.contains("open") ||
        button.classList.contains("matched")
    ) return;

    button.classList.add("open");
    button.textContent = button.dataset.content;

    if (!memoryFirst) {
        memoryFirst = button;
        return;
    }

    memoryMoves++;

    if (
        memoryFirst.dataset.id === button.dataset.id &&
        memoryFirst !== button
    ) {
        memoryFirst.classList.add("matched");
        button.classList.add("matched");

        memoryFirst.style.background = "#c8f5d9";
        button.style.background = "#c8f5d9";

        memoryFirst = null;
        memoryMatches++;

        document.getElementById("memoryStatus").textContent =
            `Գտնված զույգեր՝ ${memoryMatches} / 4`;

        if (memoryMatches === 4) {
            document.getElementById("memoryStatus").textContent =
                "🏆 Հաղթեցի՛ր։ Փորձեր՝ " + memoryMoves;
        }
    } else {
        memoryLocked = true;

        const first = memoryFirst;
        memoryFirst = null;

        setTimeout(() => {
            first.classList.remove("open");
            button.classList.remove("open");

            first.textContent = "?";
            button.textContent = "?";

            memoryLocked = false;
        }, 900);
    }
}


// ԽԱՂ 3. ԳՈՒՇԱԿԻՐ ԲԱՌԸ

let correctWord = "";

function startWordGame() {
    const item = playableAlphabet[
        Math.floor(Math.random() * playableAlphabet.length)
    ];

    const correctIndex = Math.floor(
        Math.random() * item[1].length
    );

    correctWord = item[1][correctIndex];

    let choices = [correctWord];

    while (choices.length < 4) {
        const random = playableAlphabet[
            Math.floor(Math.random() * playableAlphabet.length)
        ];

        const word = random[1][
            Math.floor(Math.random() * random[1].length)
        ];

        if (!choices.includes(word)) {
            choices.push(word);
        }
    }

    choices.sort(() => Math.random() - 0.5);

    document.getElementById("wordGame").innerHTML = `
        <h3>Ո՞ր բառն է սկսվում ${item[0]} տառով։</h3>

        ${choices.map(word => `
            <button class="option-btn"
                onclick="checkWord('${word}', this)">
                ${word}
            </button>
        `).join("")}

        <p id="wordFeedback" class="game-feedback"></p>
    `;
}

function checkWord(word, button) {
    const feedback = document.getElementById("wordFeedback");

    if (word === correctWord) {
        feedback.textContent = "🌟 Ճիշտ է։ Ապրե՛ս։";
        button.style.background = "#b9f4d0";
    } else {
        feedback.textContent = "😊 Փորձի՛ր ևս մեկ անգամ։";
        button.style.background = "#ffd3dc";
    }
}


// ԽԱՂ 4. ԳԻՏԵԼԻՔԻ ԹԵՍՏ

let quizScore = 0;
let quizIndex = 0;
let quizQuestions = [];

function startQuiz() {
    quizScore = 0;
    quizIndex = 0;

    quizQuestions = [...playableAlphabet]
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

    document.getElementById("score").textContent = 0;
    document.getElementById("quizResult").textContent = "";

    showQuizQuestion();
}

function showQuizQuestion() {
    if (quizIndex >= quizQuestions.length) {
        finishQuiz();
        return;
    }

    const item = quizQuestions[quizIndex];

    const correctAnswer = item[1][
        Math.floor(Math.random() * item[1].length)
    ];

    let choices = [correctAnswer];

    while (choices.length < 4) {
        const random = playableAlphabet[
            Math.floor(Math.random() * playableAlphabet.length)
        ];

        const word = random[1][
            Math.floor(Math.random() * random[1].length)
        ];

        if (!choices.includes(word)) {
            choices.push(word);
        }
    }

    choices.sort(() => Math.random() - 0.5);

    document.getElementById("quizQuestion").innerHTML = `
        Հարց ${quizIndex + 1} / 10

        <br><br>

        Ո՞ր բառն է սկսվում

        <span style="color:#ed75a0;font-size:40px">
            ${item[0]}
        </span>

        տառով։
    `;

    const answers = document.getElementById("quizAnswers");
    answers.innerHTML = "";

    choices.forEach(word => {
        const button = document.createElement("button");

        button.className = "quiz-answer";
        button.textContent = word;

        button.onclick = () => {
            answers.querySelectorAll("button").forEach(btn => {
                btn.disabled = true;
            });

            if (item[1].includes(word)) {
                quizScore++;
                button.style.background = "#b9f4d0";
            } else {
                button.style.background = "#ffd3dc";
            }

            document.getElementById("score").textContent = quizScore;

            setTimeout(() => {
                quizIndex++;
                showQuizQuestion();
            }, 900);
        };

        answers.appendChild(button);
    });
}

function finishQuiz() {
    document.getElementById("quizQuestion").textContent =
        "🎉 Թեստն ավարտվեց։";

    document.getElementById("quizAnswers").innerHTML = "";

    let message = "";

    if (quizScore === 10) {
        message = "🏆 Գերազանց։ Դու իսկական այբուբենասեր ես։";
    } else if (quizScore >= 7) {
        message = "🌟 Շատ լավ արդյունք։";
    } else if (quizScore >= 4) {
        message = "👏 Լավ փորձ էր։ Շարունակի՛ր սովորել։";
    } else {
        message = "💗 Մի՛ հանձնվիր։ Փորձի՛ր կրկին։";
    }

    document.getElementById("quizResult").textContent =
        message + " Քո արդյունքը՝ " + quizScore + " / 10";
}


// ՍԿԶԲՆԱԿԱՆ ՏԱՌԸ

showLetter(0);
