let skills=document.getElementsByName("skills");
let result=document.getElementById("result");
let checkedSkills=[];

[...skills].forEach(skill =>{
    skill.addEventListener("change",function(e){
       if(e.target.checked){
            checkedSkills.push(e.target.value)
            outputResult(result,checkedSkills)
       }else{
           let ind=checkedSkills.indexOf(e.target.value);
           checkedSkills.splice(ind,1);
           outputResult(result,checkedSkills)
       }
    })
})

function outputResult(parent,skills){
    let result="";
    skills.forEach((skill,ind)=>{
        result+=` ${ind+1}) ${skill}`;
    });
    parent.innerHTML=result
}


let list=document.getElementById("list");
list.addEventListener("dblclick",function(event){
    if(this.contains(event.target)){
        let innerTxt=event.target.innerText;
        event.target.innerHTML="";
        let inpBox=createInputBox(innerTxt);
        event.target.appendChild(inpBox);

        inpBox.addEventListener("keypress",function(e){
            if(e.key=="Enter"){
                event.target.innerHTML=e.target.value
            }
        })
    }
});

function createInputBox(value){
    let inpBox=document.createElement("input");
    inpBox.type="text";
    inpBox.classList="form-control";
    inpBox.value=value;
    return inpBox;
}

//Working with form
let form=document.getElementById("form");

form.addEventListener("submit",function(e){
    e.preventDefault();
    let formData=[];
    let isValid=false;
    [...this.elements].forEach(el=>{
        if(el.type !="submit"){
            isValid=validation(el)
            if(isValid){
                formData[el.name]=el.value
            }else{
                el.classList.add("is-invalid")
            }
        }
    });
    this.reset();
});

function validation(el){
    if(!el.value){
        return false
    }
    return true;
}