let border=document.querySelector(".tugma");
border.style.backgroundColor="#9d8888"

let countEl=document.querySelector(".count")
let count=0;
countEl.textContent=count;
function kopay(){
    count++
    countEl.textContent=count;

}

function kamay(){
    if(count > 0){
    count--;
    countEl.textContent=count;
    }else{
        return 0
    }
}
let rest=document.querySelector(".qaytish");

function qaytar(){
    count=0;
    countEl.textContent=0;
}

