let ebtn=document.getElementById('ebtn')
console.log(ebtn);

function equal(){
    console.log('equal');
}
// equal()

let inp=document.getElementById('input')
let res=document.getElementById('result')
// console.log('inp');
// console.log('res');

let allBtns = document.querySelectorAll('.btn')
console.log(allBtns);

allBtns.forEach(btn =>{
    btn.addEventListener('click', ()=>{
        inp.value+=btn .value
    })
})

function equal(){
    res.value=eval(inp.value)
}
// equal()                        

function allClear(){
    inp.value=''
    res.value=''
}


function Backspace(){
    inp.value=inp.value.slice(0,-1)
}