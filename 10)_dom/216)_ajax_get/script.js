let btn=document.getElementById("load");
let list=document.getElementById("list");
let url="https://jsonplaceholder.typicode.com/posts";

btn.addEventListener("click",function(){
    fetch(url)
        .then(response =>response.json())
        .then(posts=>{
            posts.forEach((post,ind)=>{
                if(ind < 10){
                    let listItem=createListItem(post,ind);
                    list.appendChild(listItem)
                }
            })
        })
        .catch(e=>console.log(e.message))
});

function createListItem(post,ind){
    li=document.createElement("li");
    li.classList="list-group-item";
    if(post.id){
        li.innerHTML=`${post.id}) ${post.title}`;
        return li;
    }else{
        li.innerHTML=`${ind+1}) ${post.title}`;
        return li;
    }
}

//Post Method in form
let postForm=document.getElementById("post-form");
let posts=document.getElementById("posts");

postForm.addEventListener("submit",function(e){
    e.preventDefault();
    let title=this.title.value || undefined
    let description=this.description.value || undefined

    if(title && description){
        let postobj={
            userId:100,
            title,
            body
        }
        fetch(url,{
            method:"POST",
            headers:{
                "content-type":"Application/JSON"
            },
            body:JSON.stringify(postobj)
        })
        .then(response =>response.json())
        .then(post=>{
            let item=createListItem(post)
            posts.appendChild(item)
        })
        .catch(e => console.log(e.message))
        
    }else{
        alert("please provide every details")
    }
})