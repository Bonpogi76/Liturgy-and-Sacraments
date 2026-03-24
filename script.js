const quizData = {
    law: [
        { q: "\"You shall not kill.\"", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Divine Law", n: "The 5th Commandment protecting life." },
        { q: "\"Live in harmony.\"", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Natural Law", n: "A universal human instinct." },
        { q: "Anti-Bullying Law (RA 10627).", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Civil Law", n: "Government law for school safety." },
        { q: "\"Do not do to others what you do not want them to do to you.\"", options: ["The Golden Rule", "Canon Law", "Civil Code"], a: "The Golden Rule", n: "Fundamental moral law." },
        { q: "\"You shall not bear dishonest witness.\"", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Divine Law", n: "Commandment regarding honesty." },
        { q: "Observance of fast and abstinence.", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Church Law", n: "A precept of the Church." },
        { q: "\"Do good and avoid evil.\"", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Natural Law", n: "The core principle of human nature." },
        { q: "Traffic regulations (Red light means stop).", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Civil Law", n: "Rule for community order." },
        { q: "\"Honor your father and mother.\"", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Divine Law", n: "The 4th Commandment." },
        { q: "Participating in the Mass on Sundays.", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Church Law", n: "A requirement for Catholics." },
        { q: "\"You shall not steal.\"", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Divine Law", n: "Protects right to property." },
        { q: "The inner sense of right and wrong shared by all humans.", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Natural Law", n: "Moral conscience." },
        { q: "Environmental protection laws (Clean Air Act).", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Civil Law", n: "State law for the environment." },
        { q: "Confessing sins at least once a year.", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Church Law", n: "Annual spiritual requirement." },
        { q: "\"You shall not covet your neighbor's goods.\"", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Divine Law", n: "Law against internal greed." },
        { q: "Respecting the property of others (common sense).", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Natural Law", n: "Basic social respect." },
        { q: "Paying taxes to the government.", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Civil Law", n: "Duty to the common good." },
        { q: "Receiving the Eucharist during the Easter season.", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Church Law", n: "The Easter Duty rule." },
        { q: "\"Love one another as I have loved you.\"", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Divine Law", n: "New Law of Christ." },
        { q: "Universal human rights.", options: ["Divine Law", "Natural Law", "Civil Law", "Church Law"], a: "Natural Law", n: "Rights inherent to humans." }
    ],
    moral: [
        { q: "The virtue by which we believe in God.", options: ["Faith", "Hope", "Love", "Justice"], a: "Faith", n: "The root of all theological virtues." },
        { q: "The virtue that moderates our desire for pleasure.", options: ["Fortitude", "Temperance", "Prudence", "Justice"], a: "Temperance", n: "Self-mastery over desires." },
        { q: "Style: Following the crowd without thinking.", options: ["Holistic", "Passive-conformists", "Individualistic"], a: "Passive-conformists", n: "Letting others decide for you." },
        { q: "The virtue by which we desire the kingdom of heaven.", options: ["Faith", "Hope", "Love", "Prudence"], a: "Hope", n: "Trust in God's promises." },
        { q: "The \"Mother of all Virtues\" (Right reason in action).", options: ["Fortitude", "Temperance", "Prudence", "Justice"], a: "Prudence", n: "Ability to make good choices." },
        { q: "Style: Making decisions purely on personal feelings.", options: ["Individualistic", "Holistic", "Rationalistic"], a: "Individualistic", n: "Focusing only on the 'I'." },
        { q: "The greatest virtue (Charity).", options: ["Faith", "Hope", "Love", "Justice"], a: "Love", n: "The heart of the Christian life." },
        { q: "The virtue of firm resolve and courage in difficulties.", options: ["Fortitude", "Temperance", "Prudence", "Justice"], a: "Fortitude", n: "Spiritual courage." },
        { q: "Style: Engaging the whole person (Mind, Heart, Soul).", options: ["Passive", "Holistic", "Legalistic"], a: "Holistic", n: "A balanced, healthy style." },
        { q: "The constant will to give God and neighbor their due.", options: ["Faith", "Hope", "Love", "Justice"], a: "Justice", n: "Fairness to God and man." },
        { q: "Style: Following strictly by the \"letter of the law.\"", options: ["Legalistic", "Holistic", "Individualistic"], a: "Legalistic", n: "Rules without understanding why." },
        { q: "Theological virtues are Faith, Hope, and ____.", options: ["Prudence", "Love", "Justice", "Temperance"], a: "Love", n: "The 'Big Three' virtues." },
        { q: "Style: Decision-making based on logic and data alone.", options: ["Passive", "Holistic", "Rationalistic"], a: "Rationalistic", n: "Ignoring emotion and soul." },
        { q: "Virtue: Being truthful and reliable.", options: ["Justice", "Truthfulness", "Fortitude", "Hope"], a: "Truthfulness", n: "Living in the light of truth." },
        { q: "Cardinal virtues are Prudence, Justice, Fortitude, and __.", options: ["Faith", "Temperance", "Hope", "Charity"], a: "Temperance", n: "Human moral strengths." }
    ],
    evil: [
        { q: "Every social sin is rooted in personal sin.", a: "True", n: "Systems are made of people." },
        { q: "God is the source of sin in the world.", a: "False", n: "Sin comes from human freedom." },
        { q: "Original Sin is an act we personally committed.", a: "False", n: "It is a fallen state." },
        { q: "Concupiscence is the lingering attraction to sin after Baptism.", a: "True", n: "The inner struggle remains." },
        { q: "Mortal sin destroys the life of grace in the soul.", a: "True", n: "A total break from God." },
        { q: "Venial sin is a minor offense that does not break our bond with God.", a: "True", n: "It weakens but doesn't kill grace." },
        { q: "Baptism removes the state of Original Sin.", a: "True", n: "It washes the soul clean." },
        { q: "Reconciliation is only necessary for \"good\" people.", a: "False", n: "It's a hospital for sinners." },
        { q: "Social sin refers to structures like poverty and injustice.", a: "True", n: "Public systems of wrong." },
        { q: "Temptation is the same as committing a sin.", a: "False", n: "Temptation is only a test." },
        { q: "Jesus’ death and resurrection conquered the power of sin.", a: "True", n: "The ultimate victory." },
        { q: "We can overcome sin through our own willpower alone.", a: "False", n: "Grace is required." },
        { q: "Mortal sin requires full knowledge and complete consent.", a: "True", n: "The three conditions of mortal sin." },
        { q: "Sins of omission are things we failed to do.", a: "True", n: "Failure to do good." },
        { q: "God’s mercy is greater than any sin we can commit.", a: "True", n: "Infinite forgiveness." }
    ],
    family: [
        { q: "The Christian family is called a domestic church.", a: "True", n: "Faith begins at home." },
        { q: "Parents have no responsibility for the moral education of their children.", a: "False", n: "Parents are first teachers." },
        { q: "The family is held together mainly by wealth and status.", a: "False", n: "Held by love and sacrifice." },
        { q: "The family is called the \"first and vital cell of society.\"", a: "True", n: "Foundation of all society." },
        { q: "Honoring parents refers only to cultural customs like utang na loob.", a: "False", n: "It is a moral duty." },
        { q: "Adult children have a duty to care for their aging parents.", a: "True", n: "Commanded by the 4th Law." },
        { q: "Elderly persons should be seen as burdens when no longer productive.", a: "False", n: "Treasure of wisdom." },
        { q: "Parents are the \"first heralds of faith\" to their children.", a: "True", n: "Primary catechists." },
        { q: "The family must be concerned about justice and solidarity with others.", a: "True", n: "Mission to the world." },
        { q: "The 4th Commandment only applies to young children.", a: "False", n: "Applies to all ages." },
        { q: "Family love should reflect God's self-sacrificing love.", a: "True", n: "Mirrors Christ's love." },
        { q: "The home is the \"cradle of values\" like truth and justice.", a: "True", n: "First school of life." },
        { q: "Growing in love involves listening, praying, and forgiving.", a: "True", n: "Simple ways to grow." },
        { q: "Loving siblings is a way of honoring one's parents.", a: "True", n: "Unity honors the builders." },
        { q: "The family is a \"school of deeper humanity.\"", a: "True", n: "Learning to be human." }
    ]
};

let currentSet = [], currentIdx = 0, score = 0, logs = [], timer, profilePic = "", stream;
const music = document.getElementById('bg-music');
const seekSlider = document.getElementById('music-seek');

// Profile & Camera Logic
document.getElementById('pfp-input').onchange = (e) => {
    const reader = new FileReader();
    reader.onload = () => {
        profilePic = reader.result;
        document.getElementById('img-preview').style.backgroundImage = `url(${profilePic})`;
    };
    reader.readAsDataURL(e.target.files[0]);
};

async function startCamera() {
    const video = document.getElementById('webcam');
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        video.classList.remove('hidden');
        document.getElementById('snap-btn').classList.remove('hidden');
    } catch (err) { alert("Camera Error"); }
}

function takeSnapshot() {
    const video = document.getElementById('webcam');
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    profilePic = canvas.toDataURL('image/png');
    document.getElementById('img-preview').style.backgroundImage = `url(${profilePic})`;
    stream.getTracks().forEach(t => t.stop());
    video.classList.add('hidden');
    document.getElementById('snap-btn').classList.add('hidden');
}

function switchView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function login() {
    const name = document.getElementById('username').value;
    if (name) {
        document.getElementById('display-name').innerText = name;
        if (profilePic) document.getElementById('user-pfp').src = profilePic;
        document.getElementById('music-bar').classList.remove('hidden');
        music.play();
        loadHistory();
        switchView('dashboard-screen');
    }
}

function startQuiz(key) {
    currentModule = key;
    currentSet = [...quizData[key]].sort(() => Math.random() - 0.5);
    currentIdx = 0; score = 0;
    document.getElementById('progress-bar').innerHTML = currentSet.map((_, i) => `<div id="s-${i}" class="seg"></div>`).join('');
    switchView('quiz-screen');
    showQuestion();
}

function showQuestion() {
    const data = currentSet[currentIdx];
    document.getElementById('question-container').innerHTML = `<h2>${data.q}</h2>`;
    document.getElementById('feedback').classList.add('hidden');
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    (data.options || ["True", "False"]).forEach(o => {
        const b = document.createElement('button');
        b.className = 'btn-primary'; b.style.marginBottom = "10px";
        b.innerText = o;
        b.onclick = () => check(o, data.a, data.n);
        container.appendChild(b);
    });
    startTimer();
}

function startTimer() {
    let s = 15; document.getElementById('timer-count').innerText = s;
    clearInterval(timer);
    timer = setInterval(() => {
        s--; document.getElementById('timer-count').innerText = s;
        if (s <= 0) { clearInterval(timer); check("Time Out", currentSet[currentIdx].a, currentSet[currentIdx].n); }
    }, 1000);
}

function check(sel, cor, note) {
    clearInterval(timer);
    const win = sel === cor;
    if (win) score++;
    document.getElementById(`s-${currentIdx}`).className = win ? 'seg correct' : 'seg wrong';
    document.getElementById('result-text').innerText = win ? "Correct" : "Incorrect";
    document.getElementById('note-text').innerText = note;
    document.getElementById('feedback').classList.remove('hidden');
}

function nextQuestion() {
    currentIdx++;
    if (currentIdx < currentSet.length) showQuestion();
    else finish();
}

function finish() {
    const hist = JSON.parse(localStorage.getItem('quiz_history')) || [];
    hist.push({ d: new Date().toLocaleDateString(), m: currentModule, s: `${score}/${currentSet.length}` });
    localStorage.setItem('quiz_history', JSON.stringify(hist));
    document.getElementById('final-score').innerText = `${score}/${currentSet.length}`;
    switchView('results-screen');
}

function loadHistory() {
    const h = JSON.parse(localStorage.getItem('quiz_history')) || [];
    document.getElementById('history-body').innerHTML = h.reverse().slice(0, 5).map(i => `<tr><td>${i.d}</td><td>${i.m.toUpperCase()}</td><td>${i.s}</td></tr>`).join('');
}

function clearLogs() { 
    if(confirm("Reset all progress?")) { 
        localStorage.removeItem('quiz_history'); 
        loadHistory(); 
    } 
}

function getCert() {
    document.getElementById('cert-name').innerText = document.getElementById('display-name').innerText;
    document.getElementById('cert-module').innerText = currentModule.toUpperCase();
    document.getElementById('cert-score').innerText = document.getElementById('final-score').innerText;
    document.getElementById('cert-date').innerText = new Date().toLocaleDateString();
    switchView('cert-screen');
}

function showDashboard() { 
    switchView('dashboard-screen'); 
    loadHistory(); 
}

// Music
function toggleMusic() { music.paused ? music.play() : music.pause(); }
function setVolume() { music.volume = document.getElementById('volume-slider').value; }
music.ontimeupdate = () => { seekSlider.max = music.duration; seekSlider.value = music.currentTime; };