document.querySelector('#app').innerHTML = `
    <div class="main-board">
      <div class="score-div">
        <h2>HOME</h2>
        <p id="home-score">Score: 0</p>
        <div class="btn-group">
          <button class="btn" onclick="increment('home', 1)">+1</button>
          <button class="btn" onclick="increment('home', 2)">+2</button>
          <button class="btn" onclick="increment('home', 3)">+3</button>
        </div>
      </div>
      <!-- -- GUEST TEAM SCORE BOARD BELOW -- -->
      <div class="score-div">
        <h2>GUEST</h2>
        <p id="guest-score">Score: 0</p>
        <div class="btn-group">
          <button class="btn" onclick="increment('guest', 1)">+1</button>
          <button class="btn" onclick="increment('guest', 2)">+2</button>
          <button class="btn" onclick="increment('guest', 3)">+3</button>
        </div>
      </div>
    </div>
    <div class="reset-div">
      <button class="reset-btn" onclick="resetScores()">Reset</button>
    </div>
`;

let homeScore = 0;
let guestScore = 0;

function increment(team, points) {
  if (team === 'home') {
    homeScore += points;
    document.getElementById('home-score').innerText = `Score: ${homeScore}`;
  } else {
    guestScore += points;
    document.getElementById('guest-score').innerText = `Score: ${guestScore}`;
  }
}

function resetScores() {
  homeScore = 0;
  guestScore = 0;
  document.getElementById('home-score').innerText = `Score: ${homeScore}`;
  document.getElementById('guest-score').innerText = `Score: ${guestScore}`;
}

window.increment = increment;
window.resetScores = resetScores;
