// Function to handle the form submission
document.getElementById('blogForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent the form from submitting

    // Get the form values
    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();

    // Check if both title and content are not empty
    if (title === '' || content === '') {
        alert('Please fill in both fields.');
        return;
    }

    // Create a new blog post element
    const post = document.createElement('article');
    post.classList.add('blog-post');

    post.innerHTML = `
        <h2 class="post-title">${title}</h2>
        <p class="post-content">${content}</p>
        <button class="delete-btn" onclick="deletePost(this)">Delete Post</button>
    `;

    // Append the new post to the posts section
    document.getElementById('posts').appendChild(post);

    // Clear the form fields
    document.getElementById('title').value = '';
    document.getElementById('content').value = '';
});

// Function to delete a blog post
function deletePost(element) {
    const post = element.parentElement;
    post.remove();
}
