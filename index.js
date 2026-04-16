// Async function to fetch and display posts
async function getPosts() {
  try {
    // Fetch data from JSONPlaceholder API
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    
    // Check if the response is successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // Convert response to JSON
    const posts = await response.json();
    
    // Display the posts
    displayPosts(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
  }
}

// Function to display posts on the page
function displayPosts(posts) {
  // Get the ul element with id 'post-list'
  const postList = document.getElementById('post-list');
  
  // Loop through each post
  posts.forEach(post => {
    // Create a li element
    const li = document.createElement('li');
    
    // Create an h1 element for the title
    const h1 = document.createElement('h1');
    h1.textContent = post.title;
    
    // Create a p element for the body
    const p = document.createElement('p');
    p.textContent = post.body;
    
    // Append h1 and p to the li element
    li.appendChild(h1);
    li.appendChild(p);
    
    // Append li to the post list
    postList.appendChild(li);
  });
}

// Call the getPosts function when the page is ready
document.addEventListener('DOMContentLoaded', getPosts);

// Also call immediately in case DOMContentLoaded has already fired
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', getPosts);
} else {
  getPosts();
}
