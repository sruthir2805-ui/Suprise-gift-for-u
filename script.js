function hideAll() {
  ["proposal","story1","story2","cuteProposal","quiz","final"]
    .forEach(id => document.getElementById(id).classList.add("hide"));
}

function showStory1(){ hideAll(); story1.classList.remove("hide"); }
function showStory2(){ hideAll(); story2.classList.remove("hide"); }
function showCuteProposal(){ hideAll(); cuteProposal.classList.remove("hide"); }
function showQuiz(){ hideAll(); quiz.classList.remove("hide"); }
function showFinal(){ hideAll(); final.classList.remove("hide"); }

function celebrate(btn) {
  let parent = btn.parentElement;
  for (let i=0;i<12;i++){ // multiple hearts for BIG celebration
    let heart=document.createElement("span");
    heart.className="heart";
    heart.innerHTML="💖";
    heart.style.left=Math.random()*80+"%";
    heart.style.top="0px";
    parent.appendChild(heart);
    setTimeout(()=>heart.remove(),1200);
  }
}

function wrong(){}

function yesClicked(){
  document.getElementById("proposalEmoji").innerHTML="💖💖💖💖";
}

function restart(){
  location.reload();
}
