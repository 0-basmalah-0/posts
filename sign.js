let nameInput= document.querySelector(".name input")
let nameRegex= /^[A-Z][a-z]{0,11}\s[A-Z][a-z]{0,11}$/
let textBox= document.querySelector(".name .warning")
let f=false;
nameInput.addEventListener("input",()=>{
    if(nameRegex.test(nameInput.value)){
        textBox.innerHTML=`
        <p class="va">valid name</p>
        `
        f=true;
    }else{
        textBox.innerHTML=`
        <p class="inva">start with capital letter..
only letters...
two names separated by space
</p>
        `
    }
})
//////////////////////////
let emailRegex=/[a-zA-Z0-9%$]{1,20}(@gmail.com)$/ 
let ni=document.querySelector(".email input")
let txt=document.querySelector(".email .warning")
let fl=false;
ni.addEventListener("input",()=>{
    if (emailRegex.test(ni.value)){
        txt.innerHTML=`
        <p class="va">valid email</p>
        `
        fl=true;
    }
    else {
        txt.innerHTML=`
        <p class="inva">end with @gmail.com ...
start with small letter</p>
        `
    }
})
///////////////////////////////////
let phoneRegex=/^(01)\d{0,9}$/
let niph=document.querySelector(".phone input")
let txtph=document.querySelector(".phone .warning")
let fla=false;
niph.addEventListener("input",()=>{
    if (phoneRegex.test(niph.value)){
        txtph.innerHTML=`
        <p class="va">valid</p>
        `
        fla=true;
    }
    else {
        txtph.innerHTML=`
        <p class="inva">numbers only started with 01</p>
        `
    }
})
///////////////////
let passRegex=/[a-zA-Z0-9%$]{2,}/
let nip=document.querySelector(".password input")
let txtp=document.querySelector(".password .warning")
let flag=false;
nip.addEventListener("input",()=>{
    if (passRegex.test(nip.value)){
        txtp.innerHTML=`
        <p class="va">valid password</p>
        `
        flag=true;
    }
    else {
        txtp.innerHTML=`
        <p class="inva"> more than two letters or digits</p>
        `
    }
})
////////////////
let nipp=document.querySelector(".p2 input")
let txtpp=document.querySelector(".p2 .warning")
let flagg =false;
nipp.addEventListener("input",()=>{
    if (nip.value==nipp.value){
        txtpp.innerHTML=`
        <p class="va">Matching</p>
        `
        flagg=true;
    }
    else {
        txtpp.innerHTML=`
        <p class="inva">Not matching</p>
        `
    }
})
function go(){
    if (f&&fl&&fla&&flag&&flagg){
        window.location.href = "post.html";

    }
    else {
         Swal.fire({
            icon: "error",
            title: "Invalid Input",
            text: "Form isn't complete"
          });
    }

}
