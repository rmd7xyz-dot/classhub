// ================= STAR BACKGROUND =================
const canvas = document.getElementById("stars");
const ctx = canvas?.getContext("2d");
if(canvas && ctx){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = [];
    for(let i=0; i<200; i++) {
        stars.push({
            x: Math.random()*canvas.width,
            y: Math.random()*canvas.height,
            r: Math.random()*1.5,
            d: Math.random()*0.5
        });
    }

    function drawStars() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle = "white";
        ctx.shadowBlur = 5;
        ctx.shadowColor = "#66fcf1";
        for(let i=0;i<stars.length;i++){
            let s = stars[i];
            ctx.beginPath();
            ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
            ctx.fill();
        }
    }

    function updateStars() {
        for(let i=0;i<stars.length;i++){
            stars[i].y += stars[i].d;
            if(stars[i].y>canvas.height) stars[i].y=0;
        }
    }

    function animateStars() {
        drawStars();
        updateStars();
        requestAnimationFrame(animateStars);
    }
    animateStars();

    window.addEventListener("resize",()=>{
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ================= AUTH FUNCTIONS =================
function signup() {
    const name = document.getElementById("signupName")?.value;
    const email = document.getElementById("signupEmail")?.value;
    const pass = document.getElementById("signupPassword")?.value;

    if(!name || !email || !pass) { alert("Fill all fields"); return; }

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    if(users.find(u => u.email === email)) { alert("User exists"); return; }

    users.push({name, email, pass});
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup Successful");
    window.location.href = "index.html";
}

function login() {
    const email = document.getElementById("loginEmail")?.value;
    const pass = document.getElementById("loginPassword")?.value;

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.pass === pass);
    if(user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        window.location.href = "home.html";
    } else alert("Invalid Credentials");
}

// ================= LOAD USER =================
function loadUser() {
    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if(!user.name) return;
    const welcome = document.getElementById("welcomeUser");
    if(welcome) welcome.innerText = `Welcome, ${user.name}!`;
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    if(profileName) profileName.innerText = user.name;
    if(profileEmail) profileEmail.innerText = user.email;
}
window.onload = loadUser;

// ================= NOTICES =================
function postNotice() {
    const input = document.getElementById("noticeInput");
    const val = input?.value.trim();
    if(!val) return;

    let notices = JSON.parse(localStorage.getItem("notices") || "[]");
    notices.push(val);
    localStorage.setItem("notices", JSON.stringify(notices));
    input.value = "";
    displayNotices();
}

function displayNotices() {
    const container = document.getElementById("noticeContainer");
    if(!container) return;
    const notices = JSON.parse(localStorage.getItem("notices") || "[]");
    container.innerHTML = "";
    notices.forEach(n => {
        const div = document.createElement("div");
        div.innerText = n;
        container.appendChild(div);
    });
}
displayNotices();

// ================= RESOURCES =================
function addResource() {
    const name = document.getElementById("resourceName")?.value;
    const link = document.getElementById("resourceLink")?.value;
    if(!name || !link) return;

    let resources = JSON.parse(localStorage.getItem("resources") || "[]");
    resources.push({name, link});
    localStorage.setItem("resources", JSON.stringify(resources));
    displayResources();
    if(document.getElementById("resourceName")) document.getElementById("resourceName").value = "";
    if(document.getElementById("resourceLink")) document.getElementById("resourceLink").value = "";
}

function displayResources() {
    const container = document.getElementById("resourceContainer");
    if(!container) return;
    const resources = JSON.parse(localStorage.getItem("resources") || "[]");
    container.innerHTML = "";
    resources.forEach(r => {
        const div = document.createElement("div");
        div.innerHTML = `<a href="${r.link}" target="_blank">${r.name}</a>`;
        container.appendChild(div);
    });
}
displayResources();

// ================= CLASS TWEETS =================
function postTweet() {
    const input = document.getElementById("tweetInput");
    const val = input?.value.trim();
    if(!val) return;

    let tweets = JSON.parse(localStorage.getItem("tweets") || "[]");
    tweets.push(val);
    localStorage.setItem("tweets", JSON.stringify(tweets));
    displayTweets();
    if(input) input.value = "";
}

function displayTweets() {
    const container = document.getElementById("classTweets");
    if(!container) return;
    let tweets = JSON.parse(localStorage.getItem("tweets") || "[]");
    const originalHTML = `
        <h3>Class Tweets</h3>
        <input type="text" id="tweetInput" placeholder="Post a tweet">
        <button onclick="postTweet()">Post</button>
    `;
    container.innerHTML = originalHTML;
    tweets.forEach(t => {
        const div = document.createElement("div");
        div.innerText = t;
        container.appendChild(div);
    });
}
displayTweets();

// ================= GROUP CHAT =================
function sendGroupMessage() {
    const input = document.getElementById("groupMessage");
    const msg = input?.value.trim();
    if(!msg) return;

    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    let group = JSON.parse(localStorage.getItem("groupChat") || "[]");
    group.push(`${user.name}: ${msg}`);
    localStorage.setItem("groupChat", JSON.stringify(group));
    if(input) input.value = "";
    displayGroupChat();
}

function displayGroupChat() {
    const container = document.getElementById("groupChatContainer");
    if(!container) return;
    const group = JSON.parse(localStorage.getItem("groupChat") || "[]");
    container.innerHTML = "";
    group.forEach(m => {
        const div = document.createElement("div");
        div.innerText = m;
        container.appendChild(div);
    });
}
displayGroupChat();

// ================= DIRECT MESSAGES =================
function sendDM() {
    const recipient = document.getElementById("dmRecipient")?.value.trim();
    const message = document.getElementById("dmMessage")?.value.trim();
    if(!recipient || !message) return;

    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    let dms = JSON.parse(localStorage.getItem("dms") || "[]");

    dms.push({from: user.name, to: recipient, message: message});
    localStorage.setItem("dms", JSON.stringify(dms));
    if(document.getElementById("dmRecipient")) document.getElementById("dmRecipient").value = "";
    if(document.getElementById("dmMessage")) document.getElementById("dmMessage").value = "";
    displayDMs();
}

function displayDMs() {
    const container = document.getElementById("dmContainer");
    if(!container) return;

    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    let dms = JSON.parse(localStorage.getItem("dms") || "[]");

    container.innerHTML = "";
    dms.forEach(dm => {
        if(dm.from === user.name || dm.to === user.name) {
            const div = document.createElement("div");
            div.innerText = `${dm.from} → ${dm.to}: ${dm.message}`;
            container.appendChild(div);
        }
    });
}
displayDMs();
