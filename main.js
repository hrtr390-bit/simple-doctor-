let home =document.getElementById("home");
let contact =document.getElementById("contact");
let servic =document.getElementById("services");
let rate =document.getElementById("rate");
let who =document.getElementById("who");
let book =document.getElementById("book");
let contsenten =document.querySelector(".cont-senten");
let opinion =document.getElementById("opinion");
let service = document.querySelector(".services");
let sick = document.querySelector(".sick");
let doctor = document.querySelector(".doctor");
let text = document.querySelector(".text");
let img = document.querySelector(".image img");
let header = document.querySelector(".header");
let image = document.querySelector(".image");
let rates = document.querySelector(".rates");
let booking = document.querySelector(".booking");
let name =document.getElementById("name");
let textarea =document.getElementById("textarea");
let starsrate =document.querySelectorAll(".star");
let days =document.querySelectorAll(".days");
let inp=document.getElementById("inp");
let problem=document.getElementById("problem");
let number=document.getElementById("number");
let message = document.querySelector(".message");
let teeth = document.querySelector(".teeth");
let teethtext=document.getElementById("teethtext");
let teethimg=document.getElementById("teethimg");
let teethbtn=document.getElementById("teethbtn");
// عند الضغط
let result = 0;
let hidden = document.querySelectorAll(".hidden")
window.onscroll = function(){
    hidden.forEach((el) =>{
        let posision = el.getBoundingClientRect().top;
        if(posision < window.innerHeight - 100){
            el.classList.add('show');
            
        }
    })
}
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);
book.onclick=function(){
    booking.style.display='block';
    
}
opinion.onclick=function(){
    rates.style.display='block';
}
let datapro=[];
if(localStorage.getItem('open')){
    datapro = JSON.parse(localStorage.getItem('open'))
}
function knowrate(){
    if(name.value.trim() === '' || textarea.value.trim() === '' || resultstar === 0){
        alert("من فضلك اكتب الاسم + التعليق + اختر النجوم");
        return;
    }
    let newpro= {
        name:name.value,
        stars:resultstar,
        textarea:textarea.value,
    };
    datapro.push(newpro);
    localStorage.setItem('open',JSON.stringify(datapro));
    name.value = '';
    textarea.value='';
    rates.style.display='none';
    starsrate.forEach(s => {
        s.style.color = 'rgb(182, 181, 180)';
    });
    rates.style.display = 'none';
    
    name.value = '';
    textarea.value = '';
    resultstar=0;
    showrate();
}

function showrate(){
    let table ='';
    
    
        for (let i = 0; i < datapro.length; i++) {
        let rating='';
        for (let x = 0; x < datapro[i].stars; x++){
        rating +=`
        <i class="fa-solid fa-star" style="color: rgb(251, 193, 7);"></i>
        `
    }
        table +=`
        <div class="senten">
        <div class="imag">
        <h3>${datapro[i].name}</h3>
        <div class="img">
    </div></div>
    <p>${datapro[i].textarea}</p>
    <div class="stars">
    ${rating}
    </div>
</div>
        `
    }
    contsenten.innerHTML = table;
    
}
showrate()
function knowproblem(){
    message.style.display='block';
    booking.style.display='none';
}
let resultstar=0;
starsrate.forEach((index,num) => {
    index.onclick=function(){
        resultstar=num+1;
    
    starsrate.forEach((s,i) =>{
    if(i<resultstar){
        s.style.color='rgb(251, 193, 7)'
    }else{
        s.style.color='rgb(134, 134, 132)'
    }
    })
}});














let clean = document.querySelector(".clean");

let teethpro = [
    {
        img: 'clean-teeth.png',
        p: 'أزلنا الجير والتصبغات المتراكمة لاستعادة نظافة ولمعان الأسنان الطبيعي.'
    },
    {
        img: 'bad-teeth.png',
        p: 'قمنا بإزالة التسوس وترميم السن للحفاظ على صحته واستعادة شكله الطبيعي.'
    },
    {
        img: 'good-teeth.png',
        p: 'قمنا بتصحيح اصطفاف الأسنان وعلاج التزاحم للحصول على ابتسامة أكثر تناسقًا وجمالًا.'
    },
    {
        img: 'broken-teeth.png',
        p: 'تم تنظيف وعلاج جذور الأسنان المصابة للحفاظ على السن والتخلص من الألم.'
    }
];

let current = 0;

// أول تحميل
teethimg.src = teethpro[current].img;
teethtext.textContent = teethpro[current].p;

teethbtn.addEventListener("click", function () {

    current++;

    if (current >= teethpro.length) {
        current = 0;
    }

    // تغيير الصورة صح
    teethimg.src = teethpro[current].img;

    // تغيير النص
    teethtext.textContent = teethpro[current].p;
});
window.onload=function(){
    window.scrollTo(0,0);
    history.scrollRestoration = "manual";
}
// function del(){
//     localStorage.removeItem('open');
//     datapro.splice(0);
//     showraterate()
// }