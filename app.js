
let roles = [];
let namesList = [];
let current = 0;
let word = "";
let timerInterval;

const words = {
  essen:["Pizza","Burger","Apfel"],
  tiere:["Hund","Katze"],
  orte:["Strand","Flughafen"],
  filme:["Harry Potter","Titanic"],
  ferien:["Skifahren","Camping"],
  party:["Club","Geburtstag"]
};

function updateNames(){
  const count = +document.getElementById("players").value;
  const namesDiv = document.getElementById("names");

  namesDiv.innerHTML = "";
  for(let i=0;i<count;i++){
    namesDiv.innerHTML += `<input id="name${i}" placeholder="Spieler ${i+1}">`;
  }
}

function startGame(){
  current = 0;

  const count = +players.value;
  const imposterCount = +imposters.value;
  const categoryVal = category.value;

  namesList = [];
  for(let i=0;i<count;i++){
    namesList.push(document.getElementById("name"+i).value || `Spieler ${i+1}`);
  }

  let list;
  if(categoryVal === "custom"){
    list = customWords.value.split(",").map(w=>w.trim()).filter(w=>w);
  } else {
    list = words[categoryVal];
  }

  word = list[Math.floor(Math.random()*list.length)];

  roles = new Array(count).fill("crew");

  for(let i=0;i<imposterCount;i++){
    let r;
    do { r = Math.floor(Math.random()*count); }
    while(roles[r] === "imposter");
    roles[r] = "imposter";
  }

  setup.classList.add("hidden");
  showNext();
}

function showNext(){
  if(current >= roles.length){
    cards.innerHTML = "";
    discussion.classList.remove("hidden");
    startTimer();
    return;
  }

  cards.innerHTML = `
    <div class="game-card" onclick="revealCard()">
      ${namesList[current]}<br><small>Tippen</small>
    </div>`;
}

function revealCard(){
  if(roles[current] === "crew"){
    cards.innerHTML = `
      <div class="game-card" onclick="nextPlayer()">
        ✅ Crew<br><strong>${word}</strong>
      </div>`;
  } else {
    cards.innerHTML = `
      <div class="game-card" onclick="nextPlayer()">
        🕵️ DU BIST IMPOSTER
      </div>`;
  }
}

function nextPlayer(){
  current++;
  showNext();
}

function startTimer(){
  let time = +timerInput.value;
  timer.innerText = "⏱ " + time;

  timerInterval = setInterval(()=>{
    time--;
    timer.innerText = "⏱ " + time;

    if(time <= 0){
      clearInterval(timerInterval);
      timer.innerText = "⏰ Zeit vorbei!";
    }
  },1000);
}

function reveal(){
  clearInterval(timerInterval);
  discussion.classList.add("hidden");

  const imposters = roles
    .map((r,i)=> r==="imposter" ? namesList[i] : null)
    .filter(v=>v);

  result.classList.remove("hidden");
  result.innerHTML = `
    <h2>Auflösung</h2>
    <p><b>Wort:</b> ${word}</p>
    <p><b>Imposter:</b> ${imposters.join(", ")}</p>
    <button onclick="restart()">Neues Spiel</button>
  `;
}

function restart(){
  location.reload();
}

updateNames();

if("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js");
}
