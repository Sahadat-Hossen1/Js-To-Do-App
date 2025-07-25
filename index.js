const inputText=document.getElementById('input');
document.getElementById('submit').addEventListener('click',function(event){
event.preventDefault();
if(inputText.value.trim()=== ''){
    let error= document.getElementById('error')
    error.innerHTML='You must write something here';
    return;

}
let li= document.createElement('li');
li.innerText=inputText.value.trim();
document.getElementById('contain-items').appendChild(li)
inputText.value=''
error.innerHTML=''
})
