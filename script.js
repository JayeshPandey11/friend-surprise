const questions = [

"Do you smile beautifully?",

"Do you think you are amazing?",

"Do people become happy around you?",

"Do you deserve something beautiful?"

];

let i = 0;

let musicStarted = false;

let waitingForFinalAnswer = false;

function nextQuestion(answer){

if(!musicStarted){

document
.getElementById("bgMusic")
.play();

musicStarted=true;

}

if(waitingForFinalAnswer){

showFinal(answer);

return;

}

if(i < questions.length){

document
.getElementById(
"question"
).innerText =
questions[i];

i++;

}

else{

document
.getElementById(
"question"
).innerText =
"Do you want your surprise? ❤️";

waitingForFinalAnswer = true;

}

}

function showFinal(answer){

document
.getElementById(
"question"
).style.display =
"none";

document
.getElementById(
"buttons"
).style.display =
"none";

document
.getElementById(
"final"
).classList.remove(
"hide"
);

if(answer==="no"){

document
.getElementById(
"message"
).innerText =
"No problem ❤️ I'll still give you a surprise ✨";

}

else{

document
.getElementById(
"message"
).innerText =
"Here's your surprise ❤️";

}

}