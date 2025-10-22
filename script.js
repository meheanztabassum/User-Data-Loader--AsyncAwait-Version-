const btn = document.getElementById("loadBtn");
const status = document.getElementById("status");

btn.addEventListener("click", async () => {
  status.textContent = "Fetching user...";

  try{
    const user = await getUser();
    status.textContent = `User: ${user.name}`;

    const posts = await getPosts(user.id);
    status.textContent += ` | Post: ${posts[0].title}`;

    const comments = await getComments(posts[0].id)
    status.textContent += ` | Comments: ${comments.length}`;
  } catch(err){
    status.textContent = "❌ Error: " + err;
  }
});


// Simulated async functions

function getUser(){
  return new Promise((resolve) => 
    setTimeout(() => resolve({id:1, name: "Mehenaz Tabassum"}), 1000)
  );
}

function getPosts(userId){
  return new Promise((resolve) => 
    setTimeout(() => resolve([{id:101, title:"My First Post"}]), 1000)
  );
}

function getComments(postId) {
  return new Promise((resolve) =>
    setTimeout(() => resolve(["Nice!", "Awesome!"]), 1000)
  );
}