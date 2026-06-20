async function getUser() {

    const username = document.getElementById("username").value;

    const profile = document.getElementById("profile");
    const repos = document.getElementById("repos");

    profile.innerHTML = "";
    repos.innerHTML = "";

    if (username === "") {
        alert("Please enter a username");
        return;
    }

    try {

        const userResponse = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!userResponse.ok) {
            throw new Error("User not found");
        }

        const user = await userResponse.json();

        profile.innerHTML = `
            <div class="profile-card">
                <img src="${user.avatar_url}">
                <h2>${user.name || user.login}</h2>
                <p>${user.bio || "No bio available"}</p>

                <p>
                    Followers: ${user.followers} |
                    Following: ${user.following}
                </p>

                <p>
                    Public Repositories: ${user.public_repos}
                </p>
            </div>
        `;

        const repoResponse = await fetch(user.repos_url);
        const repoData = await repoResponse.json();

        repos.innerHTML = "<h2>Repositories</h2>";

        repoData.forEach(repo => {

            repos.innerHTML += `
                <div class="repo">
                    <a href="${repo.html_url}" target="_blank">
                        ${repo.name}
                    </a>

                    <p>
                        ${repo.description || "No description"}
                    </p>

                    <p>
                        ⭐ Stars: ${repo.stargazers_count}
                        |
                        Language: ${repo.language || "N/A"}
                    </p>
                </div>
            `;
        });

    } catch (error) {

        profile.innerHTML = `
            <p style="color:red; text-align:center;">
                ${error.message}
            </p>
        `;
    }
}