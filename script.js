let data =[
    {
        question : "Inside which HTML element do we put the JavaScript?",
        a : "<script>" ,
        b : "<html>" ,
        c : "<js>" ,
        d : "<>jsscript" ,
        correct : "a",
    },
        {
        question : "Which HTML tag is used to create a hyperlink?",
        a : "<link>" ,
        b : "href" ,
        c : "<a>" ,
        d : "<url>" ,
        correct : "c",
    },
        {
        question : "Which HTML tag is used to define the title of a document, displayed in the browser's title bar or tab?",
        a : "head" ,
        b : "body" ,
        c : "title" ,
        d : "meta" ,
        correct : "c",
    },
        {
        question : "Which tag is used to create an unordered list in HTML?",
        a : "<ol>" ,
        b : "<ul>" ,
        c : "<li>" ,
        d : "<list>" ,
        correct : "b",
    },
        {
        question : "What is the correct HTML for inserting an image?",
        a : "<link>" ,
        b : "<img>" ,
        c : "<src>" ,
        d : "<br>" ,
        correct : "b",
    },
]

let index = 0;  
let score = 0;  

let question = document.getElementById("question");
let optionA = document.getElementById("optionA");
let optionB = document.getElementById("optionB");
let optionC = document.getElementById("optionC");
let optionD = document.getElementById("optionD");
let submitBtn = document.getElementById("submit");

// function to load question
function loadQuestion() {
    let q = data[index];
    question.innerText = q.question;
    optionA.innerText = q.a;
    optionB.innerText = q.b;
    optionC.innerText = q.c;
    optionD.innerText = q.d;
}
loadQuestion(); 

submitBtn.onclick = function() {
    let answers = document.getElementsByClassName("answer");
    let selected;

    for(let ans of answers){
        if(ans.checked){
            selected = ans.id;
            ans.checked = false; 
        }
    }

    if(selected === data[index].correct){
        score++;
    }

    index++;

    if(index < data.length){
        loadQuestion();
    } else {
        document.getElementById("Quizz").innerHTML = `
            <h2>🎉 Quiz Completed</h2>
            <p>Your Score: ${score} / ${data.length}</p>
        `;
    }
}
