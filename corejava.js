let quiz=document.getElementById("quiz");
let submit=document.getElementById("submit");
let result1=document.getElementById("result1");
let result2=document.getElementById("result2");
let result3=document.getElementById("result3");
let result4=document.getElementById("result4");
let result5=document.getElementById("result5");
submit.addEventListener("click",(e)=>{
    e.preventDefault();
    const correctAnswer1="No";
    let selected1=document.querySelector('input[name=q1]:checked');
    if(selected1){
        if(selected1.value===correctAnswer1){
            result1.innerText="correct";
            result1.style.color="green";
        }
        else{
            result1.innerText="incorrect";
            result1.style.color="red";
        }
    }
    else{
        result1.innerText="please select an answer";
        result1.style.color="orange";
    }
    const correctAnswer2="final";
    let selected2=document.querySelector('input[name=q2]:checked');
    if(selected2){
        if(selected2.value===correctAnswer2){
            result2.innerText="correct";
            result2.style.color="green";
        }

        else{
            result2.innerText="incorrect";
            result2.style.color="red";
        }
    }
    else{
        result2.innerText="Please select an answer";
        result2.style.color="orange";
    }
    const correctAnswer3="main()";
    let selected3=document.querySelector('input[name=q3]:checked');
    if(selected3){
        if(selected3.value===correctAnswer3){
            result3.innerText="correct";
            result3.style.color="green";
        }

        else{
            result3.innerText="incorrect";
            result3.style.color="red";
        }
    }
    else{
        result3.innerText="Please select an answer";
        result3.style.color="orange";
    }
    const correctAnswer4="A constructor can be overloaded";
    let selected4=document.querySelector('input[name=q4]:checked');
    if(selected4){
        if(selected4.value===correctAnswer4){
            result4.innerText="correct";
            result4.style.color="green";
        }

        else{
            result4.innerText="incorrect";
            result4.style.color="red";
        }
    }
    else{
        result4.innerText="Please select an answer";
        result4.style.color="orange";
    }
    const correctAnswer5="super()";
    let selected5=document.querySelector('input[name=q5]:checked');
    if(selected5){
        if(selected5.value===correctAnswer5){
            result5.innerText="correct";
            result5.style.color="green";
        }

        else{
            result5.innerText="incorrect";
            result5.style.color="red";
        }
    }
    else{
        result5.innerText="Please select an answer";
        result5.style.color="orange";
    }
})