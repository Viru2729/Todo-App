const input=document.querySelector("input");
const btn=document.querySelector("button");
const ul=document.getElementById("list-container");

btn.addEventListener("click", function(){
    if(input.value===""){
        alert("You must enter a Task to add")
        return;
    }

    let item=document.createElement("li");
    item.innerText=input.value;

    let span=document.createElement("span");
    span.innerHTML="\u00d7";
    item.appendChild(span);

   ul.appendChild(item);
input.value="";
saveData();
})


ul.addEventListener("click", function(e){
    if(e.target.tagName==="LI"){
       e.target.classList.toggle("checked"); 
       saveData();
    }
    else if(e.target.tagName ==="SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false);

function saveData(){
    localStorage.setItem("data", ul.innerHTML);
}

function showTask(){
    ul.innerHTML=localStorage.getItem("data");
}

showTask();
