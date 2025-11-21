document.getElementById("loadPostBtn").addEventListener("click", function() {
    const container = document.getElementById("postContainer");
    container.innerHTML = "<p class='loading'>Loading...</p>";

    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => response.json())
        .then(post => {
            container.innerHTML = `
                <h3>Title: ${post.title}</h3>
                <p>Body: ${post.body}</p>
            `;
        })
        .catch(() => {
            container.innerHTML = "<p class='error'>Error loading post.</p>";
        });
});

//2.2
document.getElementById("loadUsersBtn").addEventListener("click", function() {
    const container = document.getElementById("usersContainer");
    container.innerHTML = "<p class='loading'>Loading users...</p>";

    fetch("https://jsonplaceholder.typicode.com/users?_limit=5")
        .then(response => response.json())
        .then(users => {
            container.innerHTML = "";
            users.forEach(user => {
                container.innerHTML += `
                    <div class="user-card">
                        <h3>${user.name}</h3>
                        <p>Email: ${user.email}</p>
                        <p>Phone: ${user.phone}</p>
                    </div>
                `;
            });
        })
        .catch(() => {
            container.innerHTML = "<p class='error'>Error loading users.</p>";
        });
});

//2.3
document.getElementById("searchPostBtn").addEventListener("click", async function() {
    const id = document.getElementById("postIdInput").value;
    const container = document.getElementById("searchResult");

    if (!id || id < 1 || id > 100) {
        container.innerHTML = "<p class='error'>Invalid ID</p>";
        return;
    }

    container.innerHTML = "<p class='loading'>Searching...</p>";

    try {
        let response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

        if (!response.ok) throw new Error("Post not found");

        let post = await response.json();
        container.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        `;
        
    } catch (error) {
        container.innerHTML = `<p class="error">${error.message}</p>`;
    }
});