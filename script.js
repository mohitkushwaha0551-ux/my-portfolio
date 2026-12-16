const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});
document.getElementById("year").textContent = new Date().getFullYear();


// Blog posts are stored locally in this browser. For a shared public blog, connect a backend/CMS.
const BLOG_KEY = "mohitPortfolioBlogPosts";
const blogForm = document.getElementById("blogForm");
const blogList = document.getElementById("blogList");
const blogCount = document.getElementById("blogCount");
const blogMessage = document.getElementById("blogMessage");
let posts = JSON.parse(localStorage.getItem(BLOG_KEY) || "[]");

function renderPosts() {
  blogList.innerHTML = "";
  blogCount.textContent = `${posts.length} article${posts.length === 1 ? "" : "s"}`;
  if (!posts.length) {
    blogList.innerHTML = '<div class="empty-state">No articles yet. Write your first technical post.</div>';
    return;
  }
  [...posts].reverse().forEach(post => {
    const card = document.createElement("article");
    card.className = "blog-post";
    const top = document.createElement("div"); top.className = "blog-post-top";
    const category = document.createElement("span"); category.className = "blog-category"; category.textContent = post.category;
    const date = document.createElement("span"); date.className = "blog-date"; date.textContent = post.date;
    top.append(category, date);
    const title = document.createElement("h4"); title.textContent = post.title;
    const body = document.createElement("p"); body.textContent = post.body;
    const actions = document.createElement("div"); actions.className = "post-actions";
    const del = document.createElement("button"); del.className = "small-action"; del.textContent = "Delete";
    del.addEventListener("click", () => { posts = posts.filter(p => p.id !== post.id); localStorage.setItem(BLOG_KEY, JSON.stringify(posts)); renderPosts(); });
    actions.append(del); card.append(top, title, body, actions); blogList.append(card);
  });
}
if (blogForm) {
  blogForm.addEventListener("submit", event => {
    event.preventDefault();
    const title = document.getElementById("blogTitle").value.trim();
    const body = document.getElementById("blogBody").value.trim();
    if (!title || !body) return;
    posts.push({id: Date.now(), title, body, category: document.getElementById("blogCategory").value, date: new Date().toLocaleDateString()});
    localStorage.setItem(BLOG_KEY, JSON.stringify(posts));
    blogForm.reset(); blogMessage.textContent = "Article saved in this browser."; renderPosts();
  });
}
renderPosts();

// Ratings are a local demo only; visitors on other devices will not share this data.
const RATING_KEY = "mohitPortfolioRatings";
let ratings = JSON.parse(localStorage.getItem(RATING_KEY) || "[]");
let selectedRating = 0;
const starButtons = [...document.querySelectorAll(".star-button")];
function paintStars() {
  starButtons.forEach(button => {
    const active = Number(button.dataset.rating) <= selectedRating;
    button.classList.toggle("active", active);
    button.textContent = active ? "★" : "☆";
    button.setAttribute("aria-checked", String(Number(button.dataset.rating) === selectedRating));
  });
}
function renderRatings() {
  const avg = ratings.length ? ratings.reduce((sum, item) => sum + item.rating, 0) / ratings.length : 0;
  document.getElementById("averageRating").textContent = ratings.length ? avg.toFixed(1) : "—";
  document.getElementById("averageStars").textContent = ratings.length ? "★".repeat(Math.round(avg)) + "☆".repeat(5 - Math.round(avg)) : "☆☆☆☆☆";
  document.getElementById("ratingCount").textContent = `${ratings.length} rating${ratings.length === 1 ? "" : "s"}`;
  const list = document.getElementById("reviewsList"); list.innerHTML = "";
  [...ratings].reverse().forEach(item => {
    const card = document.createElement("article"); card.className = "review-card";
    const name = document.createElement("strong"); name.textContent = item.name || "Visitor";
    const stars = document.createElement("div"); stars.className = "review-stars"; stars.textContent = "★".repeat(item.rating) + "☆".repeat(5 - item.rating);
    const comment = document.createElement("p"); comment.textContent = item.comment || "Rated this portfolio.";
    card.append(name, stars, comment); list.append(card);
  });
}
starButtons.forEach(button => button.addEventListener("click", () => { selectedRating = Number(button.dataset.rating); paintStars(); }));
document.getElementById("ratingForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!selectedRating) { document.getElementById("ratingMessage").textContent = "Please choose a star rating first."; return; }
  ratings.push({rating: selectedRating, name: document.getElementById("reviewName").value.trim(), comment: document.getElementById("reviewText").value.trim()});
  localStorage.setItem(RATING_KEY, JSON.stringify(ratings));
  selectedRating = 0; paintStars(); event.target.reset();
  document.getElementById("ratingMessage").textContent = "Thank you! Your rating is saved in this browser.";
  renderRatings();
});
paintStars(); renderRatings();
