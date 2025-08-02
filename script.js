
// Menambahkan postingan baru
function addPost() {
  const postsContainer = document.getElementById("posts");

  const newPost = document.createElement("div");
  newPost.className = "post";

  newPost.innerHTML = `
    <img src="https://source.unsplash.com/random/400x300?sig=${Math.floor(Math.random() * 1000)}" alt="Random Post">
    <div class="caption">Caption keren di sini</div>
  `;

  postsContainer.prepend(newPost);
}
