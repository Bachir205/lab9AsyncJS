let contentDiv = document.getElementById("content");

document.getElementById("loadBtn").addEventListener("click", async () => {
    let userId = document.getElementById("userSelect").value;

    if (!userId) {
        contentDiv.innerHTML = '<p class="error">Please select a user!</p>';
        return;
    }

    contentDiv.innerHTML = '<p class="loading">Loading profile...</p>';

    try {
        let user = await fetchUser(userId);
        displayUserProfile(user);

        contentDiv.innerHTML += '<p class="loading">Loading posts...</p>';
        let posts = await fetchUserPosts(userId);

        displayPosts(posts);

    } catch (error) {
        contentDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
});

async function fetchUser(userId) {
    let response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    if (!response.ok) throw new Error("User not found");
    return response.json();
}

async function fetchUserPosts(userId) {
    let response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    if (!response.ok) throw new Error("Failed to load posts");
    return response.json();
}

function displayUserProfile(user) {
    contentDiv.innerHTML = `
        <div class="profile">
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>Phone: ${user.phone}</p>
            <p>Website: ${user.website}</p>
            <p>Company: ${user.company.name}</p>
        </div>
    `;
}

function displayPosts(posts) {
    contentDiv.innerHTML += `<h3>${posts.length} Posts</h3>`;
    posts.forEach(post => {
        contentDiv.innerHTML += `
            <div class="post">
                <h4>${post.title}</h4>
                <p>${post.body}</p>
            </div>
        `;
    });
}