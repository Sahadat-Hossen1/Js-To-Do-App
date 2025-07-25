const inputText=document.getElementById('input');
document.getElementById('submit').addEventListener('click',function(event){
event.preventDefault();

let li= document.createElement('li');
li.innerText=inputText.value.trim();
document.getElementById('contain-items').appendChild(li)
inputText.value=''
})
