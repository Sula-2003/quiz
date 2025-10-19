let submit=document.getElementById("submit");
// let result1=document.getElementById("result1");
// let result2=document.getElementById("result2");
// let result3=document.getElementById("result3");
// let result4=document.getElementById("result4");
// let result5=document.getElementById("result5");
submit.addEventListener("click",(e)=>{
    e.preventDefault();
    quizanswer("q1", "h1", "result1");
    quizanswer("q2", "id", "result2");
    quizanswer("q3", "br", "result3");
    quizanswer("q4", "img", "result4");
    quizanswer("q5", "a", "result5");
    quizanswer("q6", "h1", "result6");
    quizanswer("q7", "id", "result7");
    quizanswer("q8", "br", "result8");
    quizanswer("q9", "img", "result9");
    quizanswer("q10", "a", "result10");
})
let quizanswer=(a, b,resultId)=>{
    let ans=document.querySelector(`input[name=${a}]:checked`);
    let result = document.getElementById(resultId);
    if(ans){
        if(b==ans.value){
            result.innerText="correct";
            result.style.color="green";
        }
        else{
            result.innerText="incorrect";
            result.style.color="red";
        }
    }
    else{
        result.innerText="Please select an option";
        result.style.color="orange";
    }
}