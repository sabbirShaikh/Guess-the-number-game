let genBtn = document.getElementById("genbtn");
let okayBtn = document.getElementById("okay");
let subBtn = document.getElementById("submit");
let msg = document.getElementById("guess-msg");
let aCount = document.getElementById("acount");
let lCount = document.getElementById("lcount");
let restartWin = document.getElementById("restart-win");
let restartLose = document.getElementById("restart-lose");
let genCon = document.getElementById("gencon");
let alertCon = document.getElementById("alertcon");
let playCOn = document.getElementById("playcon");
let winMsg = document.getElementById("win-message");
let loseMsg = document.getElementById("lose-message");

genBtn.addEventListener("click", () => {
  genBtn.innerText = "Generate" ? "Generating..." : "Generate";
  setTimeout(() => {
    genCon.style.display = "none";
    alertCon.style.display = "block";
  }, 1000);
});

okayBtn.addEventListener("click", () => {
  alertCon.style.display = "none";
  playCOn.style.display = "block";
});

let usercounts = 0;
let countleft = 10;

let playGame = () => {
  let randomNum = Math.floor(Math.random() * 101);
  let up = randomNum + 5;
  let down = randomNum - 5;
  subBtn.addEventListener("click", () => {
    usercounts++;
    countleft--;
    aCount.innerText = usercounts;
    lCount.innerText = countleft;
    if (countleft == 0) {
      playCOn.style.display = "none";
      loseMsg.style.display = "block";
      restartLose.addEventListener("click", () => {
        loseMsg.style.display = "none";
        playCOn.style.display = "block";
        numInp.value = "";
        msg.innerText = "* hint will show here.";
        msg.style.color = "black";
        usercounts = 0;
        countleft = 10;
        aCount.innerText = usercounts;
        lCount.innerText = countleft;
        randomNum = Math.floor(Math.random() * 101);
      });
    }
    let numInp = document.getElementById("numinp");
    numInp.focus();
    let usernum = Number(numInp.value);
    console.log("random no= " + randomNum);
    console.log("user no= " + usernum);

    if (randomNum == usernum) {
      winMsg.style.display = "block";
      playCOn.style.display = "none";
      console.log("You win");
      restartWin.addEventListener("click", () => {
        winMsg.style.display = "none";
        playCOn.style.display = "block";
        numInp.value = "";
        msg.innerText = "* hint will show here.";
        msg.style.color = "black";
        usercounts = 0;
        countleft = 10;
        aCount.innerText = usercounts;
        lCount.innerText = countleft;
        randomNum = Math.floor(Math.random() * 101);
      });
      return;
    } else {
      if (usernum >= down && usernum <= up) {
        msg.style.color = "green";
        msg.innerText = "* You are too near!";
      } else {
        if (usernum >= down - 10 && usernum <= up + 10) {
          msg.style.color = "orange";
          msg.innerText = "* You are little bit closer!";
        } else {
          msg.style.color = "red";
          msg.innerText = "* You guess too far number!";
        }
      }
    }
  });
};
playGame();
