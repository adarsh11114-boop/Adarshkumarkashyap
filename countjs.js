const btn1 = document.getElementById('btn1');
const btn2= document.getElementById('btn2');
const h1 = document.getElementById('counter');
let count = 0;
btn1.addEventListener("click",()=>{
    count ++;
    h1.textContent= `Counter is : ${count}`;

});
btn2.addEventListener("click",()=>{
    count --;
 h1.textContent=`Counter is : ${count}`;

});