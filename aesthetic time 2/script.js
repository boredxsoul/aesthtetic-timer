window.addEventListener("DOMContentLoaded", () => {
  const timerDisplay = document.getElementById("timer");
  const breakMessage = document.getElementById("breakMessage");
  const liquid = document.getElementById("liquid");
  const toppings = document.getElementById("toppings");
  const steam = document.getElementById("steam");

  let timer;
  let timeLeft = 30*60;
  let totalTime = 30*60;

  // Theme colors for text
  const themeTextColors = {
    pink: "#4b2e83",
    matcha: "#2e5d2e",
    brown: "#3d1f0b",
    strawberry: "#7a1f3f"
  };

  // Timer functions
  function startTimer(minutes){
    clearInterval(timer);
    totalTime = minutes*60;
    timeLeft = totalTime;
    breakMessage.classList.add("hidden");
    liquid.style.height = "100%";

    timer = setInterval(()=>{
      let m = Math.floor(timeLeft/60);
      let s = timeLeft%60;
      timerDisplay.innerText = `${m}:${s<10?"0"+s:s}`;
      let percent = (timeLeft/totalTime)*100;
      liquid.style.height = percent + "%";

      if(timeLeft <=0){
        clearInterval(timer);
        timerDisplay.innerText = "00:00";
        breakMessage.classList.remove("hidden");
      }
      timeLeft--;
    },1000);
  }

  function stopTimer(){ clearInterval(timer); }

  // Drink selection
  window.selectDrink = function(name){
    toppings.innerHTML = "";
    steam.innerHTML = "";

    switch(name){
      case "Hot Cocoa":
        liquid.style.background = "linear-gradient(#6b4c3b, #3d2b1f)";
        addMarshmallows(5);
        addFroth();
        addSteam(3);
        break;
      case "Cold Coffee":
        liquid.style.background = "linear-gradient(#a67c52, #5c3a21)";
        addIce(5);
        break;
      case "Latte":
        liquid.style.background = "linear-gradient(#f5e0c1, #c69e6f)";
        addFroth();
        break;
      case "Strawberry Milk":
        liquid.style.background = "linear-gradient(#ffcad4,#ff9bb3)";
        addFroth();
        break;
      case "Matcha":
        liquid.style.background = "linear-gradient(#c7f0a2,#7bc74f)";
        addFroth();
        break;
    }
  }

  // Themes + automatic text color
  window.setTheme = function(theme){
    document.body.className = theme;
    document.body.style.color = themeTextColors[theme] || "#4b2e83";
    document.querySelectorAll("button").forEach(btn => btn.style.color = themeTextColors[theme]);
  }

  // Toggle recipes sidebar
  window.toggleRecipe = function(){ document.getElementById("recipeList").classList.toggle("hidden"); }

  // Ice cubes
  function addIce(count){
    for(let i=0;i<count;i++){
      const ice = document.createElement("div");
      ice.className = "icecube";
      ice.style.left = Math.random()*80+"%";
      ice.style.bottom = Math.random()*50+"px";
      toppings.appendChild(ice);
    }
  }

  // Marshmallows
  function addMarshmallows(count){
    for(let i=0;i<count;i++){
      const m = document.createElement("div");
      m.className = "marshmallow";
      m.style.left = Math.random()*80+"%";
      m.style.bottom = Math.random()*40+"px";
      toppings.appendChild(m);
    }
  }

  // Froth
  function addFroth(){
    const f = document.createElement("div");
    f.className = "froth";
    toppings.appendChild(f);
  }

  // Steam
  function addSteam(count){
    for(let i=0;i<count;i++){
      const s = document.createElement("div");
      s.style.left = (50 + Math.random()*20 -10) + "%";
      s.style.animationDelay = (Math.random()*2) + "s";
      steam.appendChild(s);
    }
  }

  // Expose timer globally
  window.startTimer = startTimer;
  window.stopTimer = stopTimer;
});
