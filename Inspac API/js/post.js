function loadPosts(){
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(data => displayPosts(data))
}
/**
 * get the container element where you want to add the new element
 * 
 */
function displayPosts(posts){
    const postContainer = document.getElementById('post-container');
    for(const post of posts){
        const div = document.createElement('div');
        div.classList.add('post');
        div.innerHTML =`
        <h4>user${post.userId}</h4>
        <h5>Post:${post.title}</h5>
        <p>Post ${post.body}</p>`;
        postContainer.appendChild(div);
    }
}

loadPosts();