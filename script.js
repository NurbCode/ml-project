// Demo song data – replace this with real ML API responses later
const demoSongs = [
  {
    id: 1,
    title: "Neural Nights",
    artist: "Vector Dreams",
    genre: "Electronic",
    mood: "High energy · Focus",
  },
  {
    id: 2,
    title: "Gradient Sunrise",
    artist: "Backprop Beats",
    genre: "Lo‑fi",
    mood: "Chill · Study",
  },
  {
    id: 3,
    title: "Overfitted Heart",
    artist: "The Loss Curves",
    genre: "Indie",
    mood: "Melancholic · Calm",
  },
  {
    id: 4,
    title: "Latent Space Walk",
    artist: "Embedding Echoes",
    genre: "Ambient",
    mood: "Dreamy · Background",
  },
  {
    id: 5,
    title: "ReLU Sparks",
    artist: "Activation",
    genre: "Pop",
    mood: "Upbeat · Workout",
  },
];

// Local state (frontend only)
let likedSongIds = new Set();

// ---- Navigation ----
const navButtons = document.querySelectorAll(".nav-item");
const sections = {
  home: document.getElementById("section-home"),
  liked: document.getElementById("section-liked"),
  settings: document.getElementById("section-settings"),
  profile: document.getElementById("section-profile"),
};

const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");

const subtitles = {
  home: "Explore how ML can learn your taste and recommend the next song you’ll love.",
  liked: "Songs you’ve liked in this demo session. In a real app this would live in a profile.",
  settings: "Tune the behavior of the recommendation demo before you hook up your ML backend.",
  profile: "High‑level summary of your (future) listening patterns and preferences.",
};

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.section;

    // Highlight active
    navButtons.forEach((b) => b.classList.toggle("active", b === btn));

    // Show section
    Object.entries(sections).forEach(([key, el]) => {
      el.classList.toggle("hidden", key !== target);
    });

    // Update header
    pageTitle.textContent =
      target === "home"
        ? "Home"
        : target === "liked"
        ? "Liked songs"
        : target === "settings"
        ? "Settings"
        : "My page";
    pageSubtitle.textContent = subtitles[target];
  });
});

// ---- Rendering recommendations ----
const recommendationList = document.getElementById("recommendation-list");
const likedList = document.getElementById("liked-list");

function createSongRow(song) {
  const row = document.createElement("div");
  row.className = "song-row";

  const chip = document.createElement("span");
  chip.className = "chip";
  chip.textContent = song.genre;

  const meta = document.createElement("div");
  meta.className = "song-meta";
  const title = document.createElement("span");
  title.className = "song-title";
  title.textContent = song.title;
  const subtitle = document.createElement("span");
  subtitle.className = "song-subtitle";
  subtitle.textContent = `${song.artist} · ${song.mood}`;
  meta.appendChild(title);
  meta.appendChild(subtitle);

  const likeButton = document.createElement("button");
  likeButton.className = "like-button";
  likeButton.innerHTML = "♡";

  function syncLikeIcon() {
    const liked = likedSongIds.has(song.id);
    likeButton.classList.toggle("liked", liked);
    likeButton.innerHTML = liked ? "♥" : "♡";
  }

  likeButton.addEventListener("click", () => {
    if (likedSongIds.has(song.id)) {
      likedSongIds.delete(song.id);
    } else {
      likedSongIds.add(song.id);
    }
    syncLikeIcon();
    renderLikedSongs();
    updateProfileStats();
  });

  syncLikeIcon();

  row.appendChild(chip);
  row.appendChild(meta);
  row.appendChild(likeButton);
  return row;
}

function renderRecommendations() {
  recommendationList.innerHTML = "";
  demoSongs.forEach((song) => {
    const row = createSongRow(song);
    recommendationList.appendChild(row);
  });
}

function renderLikedSongs() {
  likedList.innerHTML = "";
  const likedSongs = demoSongs.filter((s) => likedSongIds.has(s.id));
  if (!likedSongs.length) {
    const empty = document.createElement("p");
    empty.className = "card-description";
    empty.textContent =
      "You haven’t liked any songs yet. Try exploring the Home tab and tap the heart.";
    likedList.appendChild(empty);
    return;
  }
  likedSongs.forEach((song) => {
    const row = createSongRow(song);
    likedList.appendChild(row);
  });
}

// ---- Settings demo (no real ML yet) ----
const sliderExploration = document.getElementById("slider-exploration");
const checkboxOnlyLiked = document.getElementById("checkbox-only-liked");

if (sliderExploration) {
  sliderExploration.addEventListener("input", () => {
    // In a real app, send this value to the backend as a hyperparameter
    // For now we simply shuffle intensity on the frontend
    // (kept intentionally simple for the prototype)
  });
}

if (checkboxOnlyLiked) {
  checkboxOnlyLiked.addEventListener("change", () => {
    // Placeholder for filtering behavior when backend is ready
  });
}

// ---- Profile demo stats ----
const statTotalLikes = document.getElementById("stat-total-likes");
const statGenres = document.getElementById("stat-genres");
const statEnergy = document.getElementById("stat-energy");

function updateProfileStats() {
  const likedSongs = demoSongs.filter((s) => likedSongIds.has(s.id));
  statTotalLikes.textContent = likedSongs.length.toString();

  const genres = new Set(likedSongs.map((s) => s.genre));
  statGenres.textContent = genres.size.toString();

  // Fake "energy" preference based on demo genres
  if (!likedSongs.length) {
    statEnergy.textContent = "–";
  } else {
    const highEnergyGenres = ["Electronic", "Pop"];
    const score =
      likedSongs.filter((s) => highEnergyGenres.includes(s.genre)).length /
      likedSongs.length;
    statEnergy.textContent =
      score > 0.66 ? "High" : score > 0.33 ? "Medium" : "Low";
  }
}

// Initial render
renderRecommendations();
renderLikedSongs();
updateProfileStats();


