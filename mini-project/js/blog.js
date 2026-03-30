const App = {
    baseUrl: 'https://jsonplaceholder.typicode.com',
    posts: null,
    createForm: null,
    init: function() {
        this.cacheDom();
        this.bindEvents();
        this.initPosts();
    },
    cacheDom: function() {
        this.posts = document.querySelector("#posts");
        this.createForm = document.querySelector("#create-form");
    },
    bindEvents: function() {
        this.createForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const form = new FormData(event.target);

            const data = await this.createPost({
                title: form.get('title'),
                body: form.get('body'),
                userId: 1,
            });

            this.initPosts();
        });
    },
    renderTemplate: function(post) {
        this.posts.innerHTML += `
            <div class="card">
                <img src="https://placehold.co/600x400?text=Web Development" alt="" class="card-image" />
                <h4 class="card-title">${post.title}</h4>
                <p class="card-desc">${post.body}</p>
            </div>
        `;
    },
    initPosts: function() {
        this.getPosts().then(items => {
            this.posts.innerHTML = '';
            items.forEach(post => {
                this.renderTemplate(post);
            });
        });
    },
    getPosts: async function() {
        const response = await fetch(`${this.baseUrl}/posts`);
        if (!response.ok) throw new Error('Post not found');
        return response.json();
    },
    createPost: async function({ title, body, userId }) {
         const response = await fetch(`${this.baseUrl}/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title,
                body,
                userId,
            }),
        });

        if (!response.ok) throw new Error('Failed to create post');
        return response.json();
    }
};

App.init();
