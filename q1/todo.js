const addedElem=document.getElementById('todoInput');
const ulElem=document.getElementById('todoList');

function addElem(){
    const text=addedElem.value.trim()
    if(text){
        const newTodo=document.createElement('li');
        newTodo.innerText=text;
        const button=document.createElement('button');
        button.innerText='Delete';
        button.addEventListener('click',function(){
            newTodo.remove();
        })
        const check=document.createElement('input')
        check.setAttribute('type','checkbox');
        check.addEventListener('change',function(){
            if(check.checked){
                newTodo.style.textDecoration='line-through';
            }else{
                newTodo.style.textDecoration='none';
            }
        })
        

        button.setAttribute('class','deletebutton');
        newTodo.appendChild(button);
        ulElem.appendChild(check);

        ulElem.appendChild(newTodo);

        
        addedElem.value="";
        
    }
}