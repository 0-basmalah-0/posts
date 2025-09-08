let pc=document.querySelector('.posts');
let tc= document.querySelector(".tags");
function postat(u){
    pc.innerHTML="";
    fetch(u)
.then((res) =>{ return res.json()})
.then((data)=>{
    let posts=data.posts;
    posts.map((p)=>{
        let ptag=p.tags;
        pc.innerHTML+=`
<div class="card">
        <h3 class="title">${p.title}..</h3>
        <p class="body">${p.body}</p>
        <div class="pp">
        ${
            ptag.map((tag) => `<span class="tag">${tag}</span>`).join(' ')
        }
        </div>
    <div class="class">
        <div class="view">
        <i class="fa-solid fa-eye"></i>
        <span class="num">${p.views}</span>      
        </div>
        <div class="like">
        <i class="fa-solid fa-thumbs-up"></i>
        <span class="num">${p.reactions.likes}</span>
        </div>
        <div class="dlike">
        <i class="fa-solid fa-thumbs-down"></i>
        <span class="num">${p.reactions.dislikes}</span>
        </div>
    </div>
</div>
        `
    })
})
}
postat('https://dummyjson.com/posts')

function gettags(){
    fetch('https://dummyjson.com/posts/tags')
   .then((res) => { return res.json() })
   .then((data) => {
    data.map((tag) => {
        tc.innerHTML += `
            <span class="main-tag" onclick="postat('${tag.url}')">${tag.slug}</span>
        `;
    })
 
   })
}
gettags()

let searin=document.querySelector(".search");
searin.addEventListener("input", ()=>{
    let newli=`https://dummyjson.com/posts/search?q=${searin.value}`
    postat(newli);
})
