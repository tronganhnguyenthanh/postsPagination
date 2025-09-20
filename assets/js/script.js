let url = "https://jsonplaceholder.typicode.com"
let endPoint = "posts"
let postPage = 10
let current_page = 1
let posts = []
async function getCurrentPage(){
 let res = await fetch(`${url}/${endPoint}`)
 posts = await res.json()
 let totalPages = Math.ceil(posts.length/postPage)
 let currentPage = "<ul class='pagination justify-content-center m-2'>"
 for(let i = 1; i <= totalPages; i++){
  currentPage += `<li class="page-item"><a class="page-link text-white bg-info" onclick="getPostList(${i})">${i}</a></li>`
 }
 currentPage += "</ul>"
 document.querySelector("#postPerPage").innerHTML = currentPage
 getPostList(current_page)
}

async function getPostList(page){
 let start = (page - 1) * postPage // Get first index
 let end = start + postPage // Get last index 
 let pagePosts = posts.slice(start, end) // Get index from 0 to 10 but not including 10 (0, 9)
 let postList = "<ul class='list-unstyled'>"
 pagePosts.forEach(p => {
  postList += `<li class="text-center text-info">${p.title}</li>`
 })
 postList += "</ul>"
 document.querySelector("#postList").innerHTML = postList
}
getCurrentPage()
