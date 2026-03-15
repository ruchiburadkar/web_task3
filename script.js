const questions = [
{
question:"What does HTML stand for?",
answers:[
{text:"Hyper Text Markup Language",correct:true},
{text:"High Tech Machine Language",correct:false},
{text:"Hyperlink Machine Language",correct:false},
{text:"Home Tool Markup Language",correct:false}
]
},

{
question:"Which language styles web pages?",
answers:[
{text:"Python",correct:false},
{text:"CSS",correct:true},
{text:"Java",correct:false},
{text:"C++",correct:false}
]
},

{
question:"Which language makes websites interactive?",
answers:[
{text:"HTML",correct:false},
{text:"CSS",correct:false},
{text:"JavaScript",correct:true},
{text:"SQL",correct:false}
]
}

];

let currentQuestion=0;
let score=0;

const questionElement=document.getElementById("question");
const options=document.querySelectorAll(".option");
const nextBtn=document.getElementById("nextBtn");
const result=document.getElementById("result");

function showQuestion(){

let q=questions[currentQuestion];

questionElement.innerText=q.question;

options.forEach((btn,index)=>{
btn.innerText=q.answers[index].text;
btn.onclick=()=>{
if(q.answers[index].correct){
score++;
}
nextBtn.style.display="block";
};
});

}

nextBtn.onclick=function(){

currentQuestion++;

if(currentQuestion<questions.length){

showQuestion();
nextBtn.style.display="none";

}
else{

document.getElementById("quiz-box").style.display="none";
result.innerHTML="Your Score: "+score+" / "+questions.length;

}

};

showQuestion();

function getJoke(){

fetch("https://official-joke-api.appspot.com/random_joke")
.then(res=>res.json())
.then(data=>{
document.getElementById("joke").innerHTML=
data.setup+" 😂 "+data.punchline;
});

}