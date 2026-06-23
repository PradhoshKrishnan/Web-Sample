// CineVerse App Logic

// 1. Movie Database
const MOVIE_DB = [
  {
    id: "1",
    title: "Interstellar",
    year: 2014,
    genres: ["Sci-Fi", "Drama", "Adventure"],
    duration: "2h 49m",
    rating: 8.7,
    votes: "1.9M",
    director: "Christopher Nolan",
    writer: "Jonathan Nolan, Christopher Nolan",
    releaseDate: "November 7, 2014",
    studio: "Warner Bros. / Paramount",
    synopsis: "In Earth's future, a global crop blight and second Dust Bowl are slowly rendering the planet uninhabitable. Professor Brand, a brilliant NASA physicist, is working on plans to save mankind by transporting Earth's population to a new home via a wormhole. But first, he must send former NASA pilot Cooper and a team of researchers through the wormhole and across the galaxy to find out which of three planets could be mankind's new home.",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
    youtubeId: "zSWdZVtXT7E",
    cast: [
      { name: "Matthew McConaughey", character: "Cooper", initial: "MM" },
      { name: "Anne Hathaway", character: "Brand", initial: "AH" },
      { name: "Jessica Chastain", character: "Murph", initial: "JC" },
      { name: "Michael Caine", character: "Professor Brand", initial: "MC" }
    ],
    featured: true,
    trending: true,
    topRated: true
  },
  {
    id: "2",
    title: "Dune: Part Two",
    year: 2024,
    genres: ["Sci-Fi", "Action", "Adventure"],
    duration: "2h 46m",
    rating: 8.9,
    votes: "420K",
    director: "Denis Villeneuve",
    writer: "Denis Villeneuve, Jon Spaihts, Frank Herbert",
    releaseDate: "March 1, 2024",
    studio: "Legendary / Warner Bros.",
    synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.",
    poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #1e1b4b 0%, #451a03 100%)",
    youtubeId: "Way9Dexny3w",
    cast: [
      { name: "Timothée Chalamet", character: "Paul Atreides", initial: "TC" },
      { name: "Zendaya", character: "Chani", initial: "Z" },
      { name: "Rebecca Ferguson", character: "Lady Jessica", initial: "RF" },
      { name: "Austin Butler", character: "Feyd-Rautha Harkonnen", initial: "AB" }
    ],
    featured: false,
    trending: true,
    topRated: true
  },
  {
    id: "3",
    title: "La La Land",
    year: 2016,
    genres: ["Romance", "Drama", "Music"],
    duration: "2h 8m",
    rating: 8.0,
    votes: "640K",
    director: "Damien Chazelle",
    writer: "Damien Chazelle",
    releaseDate: "December 9, 2016",
    studio: "Summit Entertainment",
    synopsis: "Sebastian (Ryan Gosling) and Mia (Emma Stone) are drawn together by their common desire to do what they love. But as success mounts they are faced with decisions that begin to fray the fragile fabric of their love affair, and the dreams they worked so hard to maintain in each other threaten to rip them apart.",
    poster: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #311042 0%, #701a75 100%)",
    youtubeId: "0pdqf4P9MB8",
    cast: [
      { name: "Ryan Gosling", character: "Sebastian", initial: "RG" },
      { name: "Emma Stone", character: "Mia", initial: "ES" },
      { name: "John Legend", character: "Keith", initial: "JL" },
      { name: "Rosemarie DeWitt", character: "Laura", initial: "RD" }
    ],
    featured: false,
    trending: true,
    topRated: false
  },
  {
    id: "4",
    title: "The Dark Knight",
    year: 2008,
    genres: ["Action", "Crime", "Drama"],
    duration: "2h 32m",
    rating: 9.0,
    votes: "2.8M",
    director: "Christopher Nolan",
    writer: "Jonathan Nolan, Christopher Nolan",
    releaseDate: "July 18, 2008",
    studio: "Warner Bros. Pictures",
    synopsis: "With the help of allies Lt. Jim Gordon and DA Harvey Dent, Batman has been able to keep a tight lid on crime in Gotham City. But when a vile young criminal calling himself the Joker suddenly throws the town into chaos, the caped Crusader begins to tread a fine line between heroism and vigilantism.",
    poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #020617 0%, #0f172a 100%)",
    youtubeId: "EXeTwQWrcwY",
    cast: [
      { name: "Christian Bale", character: "Bruce Wayne / Batman", initial: "CB" },
      { name: "Heath Ledger", character: "Joker", initial: "HL" },
      { name: "Gary Oldman", character: "Jim Gordon", initial: "GO" },
      { name: "Aaron Eckhart", character: "Harvey Dent", initial: "AE" }
    ],
    featured: false,
    trending: false,
    topRated: true
  },
  {
    id: "5",
    title: "Spirited Away",
    year: 2001,
    genres: ["Animation", "Fantasy", "Adventure"],
    duration: "2h 5m",
    rating: 8.6,
    votes: "820K",
    director: "Hayao Miyazaki",
    writer: "Hayao Miyazaki",
    releaseDate: "July 20, 2001",
    studio: "Studio Ghibli",
    synopsis: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
    poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #064e3b 0%, #022c22 100%)",
    youtubeId: "ByXuk9QqQkk",
    cast: [
      { name: "Rumi Hiiragi", character: "Chihiro (voice)", initial: "RH" },
      { name: "Miyu Irino", character: "Haku (voice)", initial: "MI" },
      { name: "Mari Natsuki", character: "Yubaba (voice)", initial: "MN" }
    ],
    featured: false,
    trending: true,
    topRated: true
  },
  {
    id: "6",
    title: "Inception",
    year: 2010,
    genres: ["Sci-Fi", "Action", "Adventure"],
    duration: "2h 28m",
    rating: 8.8,
    votes: "2.5M",
    director: "Christopher Nolan",
    writer: "Christopher Nolan",
    releaseDate: "July 16, 2010",
    studio: "Warner Bros. Pictures",
    synopsis: "Cobb, a skilled thief who is absolute best in the dangerous art of extraction, steals valuable secrets from deep within the subconscious during the dream state, when the mind is at its most vulnerable. Cobb's rare ability has made him a coveted player in this treacherous new world of corporate espionage, but it has also made him an international fugitive.",
    poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&sig=inception",
    fallbackColor: "linear-gradient(135deg, #0f172a 0%, #312e81 100%)",
    youtubeId: "YoHD9XEInc0",
    cast: [
      { name: "Leonardo DiCaprio", character: "Cobb", initial: "LD" },
      { name: "Joseph Gordon-Levitt", character: "Arthur", initial: "JG" },
      { name: "Elliot Page", character: "Ariadne", initial: "EP" },
      { name: "Tom Hardy", character: "Eames", initial: "TH" }
    ],
    featured: false,
    trending: false,
    topRated: true
  },
  {
    id: "7",
    title: "Spider-Man: Into the Spider-Verse",
    year: 2018,
    genres: ["Animation", "Action", "Adventure"],
    duration: "1h 57m",
    rating: 8.4,
    votes: "610K",
    director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
    writer: "Phil Lord, Rodney Rothman",
    releaseDate: "December 14, 2018",
    studio: "Sony Pictures / Marvel",
    synopsis: "Miles Morales is a New York teen struggling with school, friends and, on top of that, being the new Spider-Man. When he meets Peter Parker, the erstwhile hero, in the multiverse, Miles must learn to fight alongside other Spider-beings to stop a threat to all reality.",
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #4c0519 0%, #1e1b4b 100%)",
    youtubeId: "g4HbzQFUp3A",
    cast: [
      { name: "Shameik Moore", character: "Miles Morales (voice)", initial: "SM" },
      { name: "Jake Johnson", character: "Peter B. Parker (voice)", initial: "JJ" },
      { name: "Hailee Steinfeld", character: "Gwen Stacy (voice)", initial: "HS" },
      { name: "Mahershala Ali", character: "Uncle Aaron (voice)", initial: "MA" }
    ],
    featured: false,
    trending: true,
    topRated: false
  },
  {
    id: "8",
    title: "Parasite",
    year: 2019,
    genres: ["Drama", "Thriller", "Comedy"],
    duration: "2h 12m",
    rating: 8.5,
    votes: "900K",
    director: "Bong Joon Ho",
    writer: "Bong Joon Ho, Han Jin Won",
    releaseDate: "October 11, 2019",
    studio: "Neon / CJ Entertainment",
    synopsis: "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    poster: "https://images.unsplash.com/photo-1568832359672-e36cf5d74f54?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #1c1917 0%, #44403c 100%)",
    youtubeId: "5xH0HfJHsaY",
    cast: [
      { name: "Song Kang-ho", character: "Ki-taek", initial: "SK" },
      { name: "Lee Sun-kyun", character: "Mr. Park", initial: "LS" },
      { name: "Cho Yeo-jeong", character: "Mrs. Park", initial: "CY" },
      { name: "Choi Woo-shik", character: "Ki-woo", initial: "CW" }
    ],
    featured: false,
    trending: true,
    topRated: true
  },
  {
    id: "9",
    title: "Whiplash",
    year: 2014,
    genres: ["Drama", "Music"],
    duration: "1h 46m",
    rating: 8.5,
    votes: "950K",
    director: "Damien Chazelle",
    writer: "Damien Chazelle",
    releaseDate: "October 10, 2014",
    studio: "Sony Pictures Classics",
    synopsis: "Under the direction of a ruthless instructor, a talented young drummer begins to pursue perfection at any cost, even his humanity.",
    poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #172554 0%, #0369a1 100%)",
    youtubeId: "7d_jQyG8DQY",
    cast: [
      { name: "Miles Teller", character: "Andrew Neiman", initial: "MT" },
      { name: "J.K. Simmons", character: "Terence Fletcher", initial: "JS" },
      { name: "Paul Reiser", character: "Jim Neiman", initial: "PR" }
    ],
    featured: false,
    trending: false,
    topRated: true
  },
  {
    id: "10",
    title: "Everything Everywhere All at Once",
    year: 2022,
    genres: ["Action", "Sci-Fi", "Comedy", "Adventure"],
    duration: "2h 19m",
    rating: 8.0,
    votes: "480K",
    director: "Daniel Kwan, Daniel Scheinert",
    writer: "Daniel Kwan, Daniel Scheinert",
    releaseDate: "March 25, 2022",
    studio: "A24",
    synopsis: "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have led.",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&sig=everything",
    fallbackColor: "linear-gradient(135deg, #450a0a 0%, #1e1b4b 100%)",
    youtubeId: "wxN1T1UxQ2A",
    cast: [
      { name: "Michelle Yeoh", character: "Evelyn Wang", initial: "MY" },
      { name: "Ke Huy Quan", character: "Waymond Wang", initial: "KQ" },
      { name: "Stephanie Hsu", character: "Joy Wang", initial: "SH" },
      { name: "Jamie Lee Curtis", character: "Deirdre Beaubeirdre", initial: "JC" }
    ],
    featured: false,
    trending: true,
    topRated: false
  },
  {
    id: "11",
    title: "Mad Max: Fury Road",
    year: 2015,
    genres: ["Action", "Sci-Fi", "Adventure"],
    duration: "2h 0m",
    rating: 8.1,
    votes: "1.1M",
    director: "George Miller",
    writer: "George Miller, Brendan McCarthy, Nico Lathouris",
    releaseDate: "May 15, 2015",
    studio: "Warner Bros. Pictures",
    synopsis: "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and almost everyone is crazed fighting for the necessities of life. Within this world exist two rebels on the run who just might be able to restore order.",
    poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&sig=madmax",
    fallbackColor: "linear-gradient(135deg, #27272a 0%, #78350f 100%)",
    youtubeId: "hEJnMQG9ev8",
    cast: [
      { name: "Tom Hardy", character: "Max Rockatansky", initial: "TH" },
      { name: "Charlize Theron", character: "Imperator Furiosa", initial: "CT" },
      { name: "Nicholas Hoult", character: "Nux", initial: "NH" }
    ],
    featured: false,
    trending: false,
    topRated: false
  },
  {
    id: "12",
    title: "WALL-E",
    year: 2008,
    genres: ["Animation", "Sci-Fi", "Family"],
    duration: "1h 38m",
    rating: 8.4,
    votes: "1.2M",
    director: "Andrew Stanton",
    writer: "Andrew Stanton, Jim Reardon",
    releaseDate: "June 27, 2008",
    studio: "Pixar / Disney",
    synopsis: "In the distant future, a small waste-collecting robot inadvertently embarks on a space journey that will ultimately decide the fate of mankind.",
    poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&sig=walle",
    fallbackColor: "linear-gradient(135deg, #172554 0%, #14532d 100%)",
    youtubeId: "8-_9n521LJA",
    cast: [
      { name: "Ben Burtt", character: "WALL-E (voice)", initial: "BB" },
      { name: "Elissa Knight", character: "EVE (voice)", initial: "EK" },
      { name: "Jeff Garlin", character: "Captain (voice)", initial: "JG" }
    ],
    featured: false,
    trending: false,
    topRated: true
  },
  {
    id: "13",
    title: "Blade Runner 2049",
    year: 2017,
    genres: ["Sci-Fi", "Drama", "Thriller"],
    duration: "2h 44m",
    rating: 8.0,
    votes: "650K",
    director: "Denis Villeneuve",
    writer: "Hampton Fancher, Michael Green",
    releaseDate: "October 6, 2017",
    studio: "Alcon Entertainment / Warner Bros.",
    synopsis: "Thirty years after the events of the first film, a new blade runner, LAPD Officer K (Ryan Gosling), unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard (Harrison Ford), a former LAPD blade runner who has been missing for 30 years.",
    poster: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600",
    fallbackColor: "linear-gradient(135deg, #1e1b4b 0%, #581c87 100%)",
    youtubeId: "gCcx8MXUM3I",
    cast: [
      { name: "Ryan Gosling", character: "Officer K", initial: "RG" },
      { name: "Harrison Ford", character: "Rick Deckard", initial: "HF" },
      { name: "Ana de Armas", character: "Joi", initial: "AA" },
      { name: "Sylvia Hoeks", character: "Luv", initial: "SH" }
    ],
    featured: false,
    trending: true,
    topRated: false
  },
  {
    id: "14",
    title: "The Shawshank Redemption",
    year: 1994,
    genres: ["Drama"],
    duration: "2h 22m",
    rating: 9.3,
    votes: "2.9M",
    director: "Frank Darabont",
    writer: "Stephen King, Frank Darabont",
    releaseDate: "September 23, 1994",
    studio: "Castle Rock Entertainment",
    synopsis: "Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.",
    poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=600&sig=shawshank",
    fallbackColor: "linear-gradient(135deg, #090d16 0%, #1e293b 100%)",
    youtubeId: "PLl99DlL6b4",
    cast: [
      { name: "Tim Robbins", character: "Andy Dufresne", initial: "TR" },
      { name: "Morgan Freeman", character: "Ellis Boyd 'Red' Redding", initial: "MF" },
      { name: "Bob Gunton", character: "Warden Norton", initial: "BG" }
    ],
    featured: false,
    trending: false,
    topRated: true
  },
  {
    id: "15",
    title: "Past Lives",
    year: 2023,
    genres: ["Romance", "Drama"],
    duration: "1h 45m",
    rating: 7.9,
    votes: "110K",
    director: "Celine Song",
    writer: "Celine Song",
    releaseDate: "June 2, 2023",
    studio: "A24",
    synopsis: "Nora and Hae Sung, two deeply connected childhood friends, are wrest apart after Nora's family emigrates from South Korea. Two decades later, they are reunited in New York for one fateful week as they confront notions of destiny, love, and the choices that make a life.",
    poster: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&sig=pastlives",
    fallbackColor: "linear-gradient(135deg, #172554 0%, #311042 100%)",
    youtubeId: "kA244xewEhI",
    cast: [
      { name: "Greta Lee", character: "Nora", initial: "GL" },
      { name: "Teo Yoo", character: "Hae Sung", initial: "TY" },
      { name: "John Magaro", character: "Arthur", initial: "JM" }
    ],
    featured: false,
    trending: true,
    topRated: false
  }
];

// 2. Application State Management
const STATE = {
  activeView: "home",
  watchlist: new Set(),
  reviews: {}, // movie_id -> [ { author, rating, text, date } ]
  activeFilters: {
    search: "",
    genres: new Set(),
    minRating: 0,
    minYear: 1970
  },
  currentStarRating: 0
};

// Initialize State from LocalStorage
function initLocalStorage() {
  const savedWatchlist = localStorage.getItem("cineverse_watchlist");
  if (savedWatchlist) {
    try {
      const arr = JSON.parse(savedWatchlist);
      STATE.watchlist = new Set(arr);
    } catch (e) {
      console.error("Failed to parse watchlist", e);
    }
  }

  const savedReviews = localStorage.getItem("cineverse_reviews");
  if (savedReviews) {
    try {
      STATE.reviews = JSON.parse(savedReviews);
    } catch (e) {
      console.error("Failed to parse reviews", e);
    }
  } else {
    // Inject some seed reviews so the details page isn't totally barren at first
    STATE.reviews = {
      "1": [
        { author: "Cosmo_Cinephile", rating: 10, text: "An absolute masterpiece of the 21st century. The score by Hans Zimmer gives me goosebumps every single time. Visually breathtaking and emotionally grounding.", date: "6/12/2026" },
        { author: "NolanFan99", rating: 9, text: "Incredibly ambitious, combining hard physics with a beautiful story about a father and daughter. Some audio mixing is a bit loud but it adds to the intensity.", date: "6/20/2026" }
      ],
      "4": [
        { author: "GothamKnight", rating: 10, text: "Heath Ledger's performance is legendary. The screenplay keeps you at the edge of your seat. It changed the superhero genre forever.", date: "5/04/2026" }
      ],
      "5": [
        { author: "Ghibli_Lover", rating: 10, text: "Miyazaki's animation is pure poetry. Every frame is hand-drawn magic. The atmosphere, characters, and soundtrack are timeless.", date: "6/18/2026" }
      ]
    };
    saveReviews();
  }
  updateWatchlistBadge();
}

function saveWatchlist() {
  localStorage.setItem("cineverse_watchlist", JSON.stringify(Array.from(STATE.watchlist)));
  updateWatchlistBadge();
}

function saveReviews() {
  localStorage.setItem("cineverse_reviews", JSON.stringify(STATE.reviews));
}

function updateWatchlistBadge() {
  const counts = document.querySelectorAll("#nav-watchlist-count");
  counts.forEach(el => {
    el.textContent = STATE.watchlist.size;
  });
}

// 3. UI Helpers
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.style.background = "var(--bg-secondary)";
  toast.style.border = "1px solid var(--border-color)";
  toast.style.padding = "0.75rem 1.25rem";
  toast.style.borderRadius = "var(--border-radius-sm)";
  toast.style.color = "var(--text-primary)";
  toast.style.boxShadow = "var(--shadow-md)";
  toast.style.display = "flex";
  toast.style.alignItems = "center";
  toast.style.gap = "0.75rem";
  toast.style.fontSize = "0.9rem";
  toast.style.animation = "fadeIn 0.25s ease-out";
  toast.style.borderLeft = type === "success" ? "4px solid var(--color-success)" : "4px solid var(--color-primary)";

  const icon = document.createElement("i");
  icon.className = type === "success" ? "fa-solid fa-circle-check" : "fa-solid fa-circle-info";
  icon.style.color = type === "success" ? "var(--color-success)" : "var(--color-primary)";
  
  const text = document.createElement("span");
  text.textContent = message;

  toast.appendChild(icon);
  toast.appendChild(text);
  container.appendChild(toast);

  // Auto-remove
  setTimeout(() => {
    toast.style.animation = "fadeOut 0.3s ease-in forwards";
    toast.addEventListener("animationend", () => {
      toast.remove();
    });
  }, 3000);
}

// Custom CSS animation for toast fadeout dynamically added if needed, 
// though we can also just remove it instantly or handle it in styles.css.
// In styles.css, we'll write a quick keyframe if not present, but simple JS transition works.

// Generate Movie Card DOM Element
function createMovieCard(movie) {
  const card = document.createElement("div");
  card.className = "movie-card";
  card.dataset.id = movie.id;

  const inWatchlist = STATE.watchlist.has(movie.id);
  const avgRating = getAverageRating(movie);

  card.innerHTML = `
    <div class="card-img-wrapper">
      <img src="${movie.poster}" alt="${movie.title}" class="card-img" onerror="this.onerror=null; this.src=''; this.style.background='${movie.fallbackColor}'; this.parentNode.style.display='flex'; this.parentNode.style.alignItems='center'; this.parentNode.style.justifyContent='center'; this.parentNode.innerHTML += '<div style=\\'' + 'position:absolute;text-align:center;padding:1rem;font-weight:700;font-size:1.1rem;line-height:1.2;\\' + '>' + '${movie.title.replace(/'/g, "\\'")}' + '</div>';">
      <div class="card-rating-badge">
        <i class="fa-solid fa-star"></i> ${avgRating.toFixed(1)}
      </div>
      <button class="card-watchlist-btn ${inWatchlist ? 'in-watchlist' : ''}" title="${inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}" data-watchlist-id="${movie.id}">
        <i class="${inWatchlist ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
      </button>
      <div class="card-play-btn" title="View details">
        <i class="fa-solid fa-circle-info"></i>
      </div>
      <div class="card-overlay">
        <div class="card-genre-tags">
          ${movie.genres.slice(0, 2).map(g => `<span class="card-genre-tag">${g}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="card-info">
      <h3 class="card-title">${movie.title}</h3>
      <div class="card-meta">
        <span>${movie.year}</span>
        <span>${movie.duration}</span>
      </div>
    </div>
  `;

  // Attach card interaction events
  const watchlistBtn = card.querySelector(".card-watchlist-btn");
  watchlistBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleWatchlist(movie.id);
  });

  card.addEventListener("click", () => {
    openMovieModal(movie.id);
  });

  return card;
}

// Get Average Rating including user submitted ones
function getAverageRating(movie) {
  const baseRating = movie.rating;
  const userReviews = STATE.reviews[movie.id] || [];
  if (userReviews.length === 0) return baseRating;

  // Weighted average: we assume baseRating is backed by 10 historical ratings
  const baseWeight = 10;
  const userWeight = userReviews.length;
  const totalUserScore = userReviews.reduce((sum, rev) => sum + rev.rating, 0);

  return ((baseRating * baseWeight) + totalUserScore) / (baseWeight + userWeight);
}

// Watchlist toggle handler
function toggleWatchlist(movieId) {
  const movie = MOVIE_DB.find(m => m.id === movieId);
  if (!movie) return;

  if (STATE.watchlist.has(movieId)) {
    STATE.watchlist.delete(movieId);
    showToast(`Removed "${movie.title}" from Watchlist`, "info");
  } else {
    STATE.watchlist.add(movieId);
    showToast(`Added "${movie.title}" to Watchlist`, "success");
  }

  saveWatchlist();
  
  // Re-render currents lists to ensure synchronization
  renderWatchlistGrid();
  renderRecommendations();
  
  // Sync Browse catalog and carousel button icons
  document.querySelectorAll(`[data-watchlist-id="${movieId}"]`).forEach(btn => {
    const isIn = STATE.watchlist.has(movieId);
    btn.classList.toggle("in-watchlist", isIn);
    btn.title = isIn ? "Remove from Watchlist" : "Add to Watchlist";
    const icon = btn.querySelector("i");
    if (icon) {
      icon.className = isIn ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";
    }
  });

  // Sync Modal watchlist button if open
  const modalToggleBtn = document.getElementById("modal-watchlist-toggle-btn");
  if (modalToggleBtn && modalToggleBtn.dataset.currentMovieId === movieId) {
    updateModalWatchlistButton(movieId);
  }
}

// Navigation Handling
function setupNavigation() {
  const navLinks = document.querySelectorAll("nav a, header button.watchlist-btn, .logo");
  
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      
      const targetView = link.getAttribute("data-view") || (link.classList.contains("logo") ? "home" : null);
      if (!targetView) return;

      switchView(targetView);
    });
  });

  // Listen for hash changes to navigate directly
  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.substring(1);
    const validViews = ["home", "browse", "watchlist", "recommendations"];
    if (validViews.includes(hash)) {
      switchView(hash);
    }
  });

  // Load from hash initially if present
  const initialHash = window.location.hash.substring(1);
  if (initialHash) {
    switchView(initialHash);
  }
}

function switchView(viewName) {
  STATE.activeView = viewName;
  window.location.hash = viewName;

  // Toggle active class on links
  document.querySelectorAll("nav a").forEach(link => {
    const dataView = link.getAttribute("data-view");
    link.classList.toggle("active", dataView === viewName);
  });

  // Toggle sections
  document.querySelectorAll(".view-section").forEach(sec => {
    const secId = sec.id.replace("view-", "");
    sec.classList.toggle("active", secId === viewName);
  });

  // Custom renders upon entering specific views
  if (viewName === "watchlist") {
    renderWatchlistGrid();
  } else if (viewName === "recommendations") {
    renderRecommendations();
  } else if (viewName === "browse") {
    renderCatalogGrid();
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Handle scroll event for sticky header blur
window.addEventListener("scroll", () => {
  const header = document.getElementById("main-header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// 4. Renderers

// Render Home Carousels
function renderHomeView() {
  const trendingContainer = document.getElementById("trending-carousel");
  const topRatedContainer = document.getElementById("top-rated-carousel");

  if (!trendingContainer || !topRatedContainer) return;

  trendingContainer.innerHTML = "";
  topRatedContainer.innerHTML = "";

  const trendingMovies = MOVIE_DB.filter(m => m.trending);
  const topRatedMovies = MOVIE_DB.filter(m => m.topRated);

  trendingMovies.forEach(movie => {
    trendingContainer.appendChild(createMovieCard(movie));
  });

  topRatedMovies.forEach(movie => {
    topRatedContainer.appendChild(createMovieCard(movie));
  });

  // Initialize Featured Spotlight (Hero Section)
  const featured = MOVIE_DB.find(m => m.featured) || MOVIE_DB[0];
  setupHeroSection(featured);
}

function setupHeroSection(movie) {
  const heroTitle = document.getElementById("hero-title");
  const heroRating = document.getElementById("hero-rating-val");
  const heroYear = document.getElementById("hero-year");
  const heroDuration = document.getElementById("hero-duration");
  const heroGenre = document.getElementById("hero-genre");
  const heroOverview = document.getElementById("hero-overview");
  const heroBg = document.getElementById("hero-background");
  const detailsBtn = document.getElementById("hero-details-btn");
  const watchlistBtn = document.getElementById("hero-watchlist-btn");

  if (!heroTitle) return;

  heroTitle.textContent = movie.title;
  heroRating.textContent = getAverageRating(movie).toFixed(1);
  heroYear.textContent = movie.year;
  heroDuration.textContent = movie.duration;
  heroGenre.textContent = movie.genres.join(" / ");
  heroOverview.textContent = movie.synopsis;
  
  // Try loading unsplash poster or absolute hero banner
  heroBg.style.backgroundImage = `url('${movie.poster}')`;

  // Attach interactive click actions
  detailsBtn.onclick = () => openMovieModal(movie.id);

  // Watchlist check
  const updateHeroWatchlistBtn = () => {
    const isWatchlisted = STATE.watchlist.has(movie.id);
    watchlistBtn.innerHTML = isWatchlisted 
      ? `<i class="fa-solid fa-check"></i> In Watchlist`
      : `<i class="fa-solid fa-plus"></i> Add to Watchlist`;
    watchlistBtn.className = isWatchlisted ? "btn btn-secondary" : "btn btn-primary";
  };
  
  updateHeroWatchlistBtn();
  watchlistBtn.onclick = () => {
    toggleWatchlist(movie.id);
    updateHeroWatchlistBtn();
  };
}

// Horizontal Carousels Controls
function setupCarouselScrolling() {
  const setups = [
    { left: "trending-left-btn", right: "trending-right-btn", container: "trending-carousel" },
    { left: "top-rated-left-btn", right: "top-rated-right-btn", container: "top-rated-carousel" }
  ];

  setups.forEach(setup => {
    const btnLeft = document.getElementById(setup.left);
    const btnRight = document.getElementById(setup.right);
    const container = document.getElementById(setup.container);

    if (!container || !btnLeft || !btnRight) return;

    btnLeft.addEventListener("click", () => {
      container.scrollBy({ left: -600, behavior: "smooth" });
    });

    btnRight.addEventListener("click", () => {
      container.scrollBy({ left: 600, behavior: "smooth" });
    });
  });
}

// Render Browse Grid with filters
function renderCatalogGrid() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  grid.innerHTML = "";

  // Apply filters
  const filtered = MOVIE_DB.filter(movie => {
    // Search text check
    const query = STATE.activeFilters.search.toLowerCase().trim();
    const matchesSearch = query === "" || 
      movie.title.toLowerCase().includes(query) ||
      movie.director.toLowerCase().includes(query) ||
      movie.genres.some(g => g.toLowerCase().includes(query)) ||
      movie.cast.some(c => c.name.toLowerCase().includes(query));

    // Genre filter check
    const matchesGenres = STATE.activeFilters.genres.size === 0 || 
      Array.from(STATE.activeFilters.genres).every(g => movie.genres.includes(g));

    // Rating filter check
    const matchesRating = getAverageRating(movie) >= STATE.activeFilters.minRating;

    // Year filter check
    const matchesYear = movie.year >= STATE.activeFilters.minYear;

    return matchesSearch && matchesGenres && matchesRating && matchesYear;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-circle-question"></i>
        <h3>No movies matched your selection</h3>
        <p>Try resetting some filters, sliders, or look for a different genre.</p>
        <button class="btn btn-secondary" id="reset-catalog-filters-btn">Reset All Filters</button>
      </div>
    `;
    const resetBtn = document.getElementById("reset-catalog-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetAllFilters);
    }
  } else {
    // Sort catalog by Rating descending
    filtered.sort((a, b) => getAverageRating(b) - getAverageRating(a));
    filtered.forEach(movie => {
      grid.appendChild(createMovieCard(movie));
    });
  }
}

// Render Watchlist View
function renderWatchlistGrid() {
  const grid = document.getElementById("watchlist-grid");
  const emptyState = document.getElementById("watchlist-empty-state");
  if (!grid) return;

  grid.innerHTML = "";

  if (STATE.watchlist.size === 0) {
    grid.style.display = "none";
    emptyState.style.display = "block";
  } else {
    grid.style.display = "grid";
    emptyState.style.display = "none";

    const watchlisted = MOVIE_DB.filter(m => STATE.watchlist.has(m.id));
    watchlisted.forEach(movie => {
      grid.appendChild(createMovieCard(movie));
    });
  }
}

// Render Smart Recommendations
function renderRecommendations() {
  const grid = document.getElementById("recommendations-grid");
  const emptyState = document.getElementById("recommendations-empty-state");
  const introText = document.getElementById("rec-intro-text");
  if (!grid) return;

  grid.innerHTML = "";

  // 1. Gather reference genres from watchlisted movies & highly-rated reviews
  const tasteGenres = {};
  
  STATE.watchlist.forEach(id => {
    const m = MOVIE_DB.find(x => x.id === id);
    if (m) {
      m.genres.forEach(g => {
        tasteGenres[g] = (tasteGenres[g] || 0) + 1;
      });
    }
  });

  Object.keys(STATE.reviews).forEach(id => {
    const m = MOVIE_DB.find(x => x.id === id);
    const reviews = STATE.reviews[id];
    // Find if user left reviews above rating 6
    const hasGoodReview = reviews.some(r => r.rating >= 6); 
    if (m && hasGoodReview) {
      m.genres.forEach(g => {
        tasteGenres[g] = (tasteGenres[g] || 0) + 2; // Weight highly-rated reviews double!
      });
    }
  });

  // Calculate top genres
  const sortedTastes = Object.entries(tasteGenres).sort((a, b) => b[1] - a[1]);

  if (sortedTastes.length === 0) {
    grid.style.display = "none";
    emptyState.style.display = "block";
    introText.style.display = "none";
    return;
  }

  grid.style.display = "grid";
  emptyState.style.display = "none";
  introText.style.display = "block";

  const topGenres = sortedTastes.slice(0, 2).map(x => x[0]);
  introText.innerHTML = `Based on your interest in <span>${topGenres.join(" and ")}</span>, CineVerse suggests these top picks for your taste profile:`;

  // Find candidate movies: not in watchlist, and matching at least one top genre
  const candidates = MOVIE_DB.filter(m => {
    const notWatchlisted = !STATE.watchlist.has(m.id);
    const matchesGenre = m.genres.some(g => topGenres.includes(g));
    return notWatchlisted && matchesGenre;
  });

  if (candidates.length === 0) {
    // If no candidate exists, fall back to showing other top rated movies not watchlisted
    const fallbackList = MOVIE_DB.filter(m => !STATE.watchlist.has(m.id))
      .sort((a,b) => getAverageRating(b) - getAverageRating(a))
      .slice(0, 4);

    if (fallbackList.length === 0) {
      grid.innerHTML = `<div class="no-results"><i class="fa-solid fa-heart-circle-check"></i><p>You have watchlisted every single movie on our list! Magnificent cinema coverage!</p></div>`;
    } else {
      fallbackList.forEach(m => {
        grid.appendChild(createMovieCard(m));
      });
    }
  } else {
    // Score candidates based on genre overlap weight & rating
    const scored = candidates.map(m => {
      let score = getAverageRating(m);
      m.genres.forEach(g => {
        if (topGenres.includes(g)) {
          score += (tasteGenres[g] * 0.5); // Add genre match bonus
        }
      });
      return { movie: m, score };
    });

    // Sort scored candidates
    scored.sort((a, b) => b.score - a.score);
    const recommended = scored.slice(0, 6).map(x => x.movie);

    recommended.forEach(movie => {
      grid.appendChild(createMovieCard(movie));
    });
  }
}

// 5. Sidebar Filter System Setup
function setupFilters() {
  const searchInput = document.getElementById("search-input");
  const ratingFilter = document.getElementById("rating-filter");
  const ratingVal = document.getElementById("rating-filter-val");
  const yearFilter = document.getElementById("year-filter");
  const yearVal = document.getElementById("year-filter-val");
  const clearBtn = document.getElementById("clear-filters-btn");
  const genreContainer = document.getElementById("genre-filters-container");

  if (!searchInput) return;

  // Extract all unique genres from database
  const allGenres = new Set();
  MOVIE_DB.forEach(movie => movie.genres.forEach(g => allGenres.add(g)));

  // Generate Genre buttons
  genreContainer.innerHTML = "";
  allGenres.forEach(genre => {
    const btn = document.createElement("button");
    btn.className = "genre-btn";
    btn.innerHTML = `<span>${genre}</span> <i class="fa-solid fa-plus" style="font-size: 0.75rem;"></i>`;
    btn.dataset.genre = genre;

    btn.addEventListener("click", () => {
      const active = STATE.activeFilters.genres;
      if (active.has(genre)) {
        active.delete(genre);
        btn.classList.remove("active");
        btn.querySelector("i").className = "fa-solid fa-plus";
      } else {
        active.add(genre);
        btn.classList.add("active");
        btn.querySelector("i").className = "fa-solid fa-xmark";
      }
      renderCatalogGrid();
    });

    genreContainer.appendChild(btn);
  });

  // Search Input change
  searchInput.addEventListener("input", (e) => {
    STATE.activeFilters.search = e.target.value;
    renderCatalogGrid();
  });

  // Rating range change
  ratingFilter.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value);
    STATE.activeFilters.minRating = val;
    ratingVal.textContent = val === 0 ? "Any Rating" : `${val.toFixed(1)}+ Stars`;
    renderCatalogGrid();
  });

  // Year range change
  yearFilter.addEventListener("input", (e) => {
    const val = parseInt(e.target.value);
    STATE.activeFilters.minYear = val;
    yearVal.textContent = val === 1970 ? "All Eras" : `${val}s & Newer`;
    renderCatalogGrid();
  });

  // Clear filters
  clearBtn.addEventListener("click", resetAllFilters);
}

function resetAllFilters() {
  STATE.activeFilters.search = "";
  STATE.activeFilters.genres.clear();
  STATE.activeFilters.minRating = 0;
  STATE.activeFilters.minYear = 1970;

  // Reset inputs
  document.getElementById("search-input").value = "";
  
  const ratingRange = document.getElementById("rating-filter");
  ratingRange.value = 0;
  document.getElementById("rating-filter-val").textContent = "Any Rating";

  const yearRange = document.getElementById("year-filter");
  yearRange.value = 1970;
  document.getElementById("year-filter-val").textContent = "All Eras";

  // Reset genre tags classes
  document.querySelectorAll(".genre-btn").forEach(btn => {
    btn.classList.remove("active");
    btn.querySelector("i").className = "fa-solid fa-plus";
  });

  renderCatalogGrid();
}

// 6. Modal Populating and Interaction Logic
function openMovieModal(movieId) {
  const movie = MOVIE_DB.find(m => m.id === movieId);
  if (!movie) return;

  const modal = document.getElementById("movie-modal");
  const bannerBg = document.getElementById("modal-banner-bg");
  const posterImg = document.getElementById("modal-poster-img");
  const title = document.getElementById("modal-title-text");
  const rating = document.getElementById("modal-rating-val");
  const year = document.getElementById("modal-year-text");
  const duration = document.getElementById("modal-duration-text");
  const genre = document.getElementById("modal-genre-text");
  const synopsis = document.getElementById("modal-synopsis-text");
  const director = document.getElementById("modal-director-text");
  const writer = document.getElementById("modal-writer-text");
  const releaseDate = document.getElementById("modal-release-date-text");
  const studio = document.getElementById("modal-studio-text");
  const castList = document.getElementById("modal-cast-list");
  
  const watchlistBtn = document.getElementById("modal-watchlist-toggle-btn");
  watchlistBtn.dataset.currentMovieId = movieId;

  // Populate basic text
  title.textContent = movie.title;
  rating.textContent = getAverageRating(movie).toFixed(1);
  year.textContent = movie.year;
  duration.textContent = movie.duration;
  genre.textContent = movie.genres.join(" / ");
  synopsis.textContent = movie.synopsis;
  director.textContent = movie.director;
  writer.textContent = movie.writer;
  releaseDate.textContent = movie.releaseDate;
  studio.textContent = movie.studio;

  // Set Background Banner & Poster
  bannerBg.style.backgroundImage = `url('${movie.poster}')`;
  posterImg.src = movie.poster;
  posterImg.alt = `${movie.title} Poster`;

  // Fallback for poster error inside modal
  posterImg.onerror = () => {
    posterImg.onerror = null;
    posterImg.src = "";
    posterImg.style.background = movie.fallbackColor;
  };

  // Setup Watchlist toggle in Modal
  updateModalWatchlistButton(movieId);

  // Set Cast list
  castList.innerHTML = "";
  movie.cast.forEach(actor => {
    const item = document.createElement("div");
    item.className = "cast-member";
    item.innerHTML = `
      <div class="cast-avatar-placeholder">${actor.initial}</div>
      <div class="cast-member-info">
        <span class="cast-name">${actor.name}</span>
        <span class="cast-character">${actor.character}</span>
      </div>
    `;
    castList.appendChild(item);
  });

  // Setup YouTube Trailer elements
  setupTrailerEmbed(movie);

  // Setup Review inputs resets
  resetReviewForm();

  // Populate Reviews List
  renderReviewsList(movieId);

  // Open the Modal overlay
  modal.classList.add("open");
  document.body.style.overflow = "hidden"; // disable scroll
}

function updateModalWatchlistButton(movieId) {
  const watchlistBtn = document.getElementById("modal-watchlist-toggle-btn");
  const isIn = STATE.watchlist.has(movieId);
  watchlistBtn.className = `modal-watchlist-btn ${isIn ? 'in-watchlist' : ''}`;
  watchlistBtn.querySelector("span").textContent = isIn ? "Remove from Watchlist" : "Add to Watchlist";
  watchlistBtn.querySelector("i").className = isIn ? "fa-solid fa-check" : "fa-solid fa-bookmark";
}

// Trailer Player setup
function setupTrailerEmbed(movie) {
  const trailerBtn = document.getElementById("modal-trailer-btn");
  const trailerIframe = document.getElementById("modal-trailer-iframe");
  const trailerThumb = document.getElementById("modal-trailer-thumb");

  // Show placeholder, hide active player
  trailerBtn.style.display = "flex";
  trailerIframe.style.display = "none";
  trailerIframe.src = ""; // Clear existing video

  // Set thumbnail placeholder
  trailerThumb.src = movie.poster;

  // Setup click to play
  trailerBtn.onclick = () => {
    trailerBtn.style.display = "none";
    trailerIframe.style.display = "block";
    trailerIframe.src = `https://www.youtube.com/embed/${movie.youtubeId}?autoplay=1`;
  };
}

function closeMovieModal() {
  const modal = document.getElementById("movie-modal");
  const trailerIframe = document.getElementById("modal-trailer-iframe");
  
  modal.classList.remove("open");
  document.body.style.overflow = ""; // enable scroll
  
  // Clear trailer player
  trailerIframe.src = "";
  
  // Sync page lists if average rating changed from reviews
  renderHomeView();
  renderCatalogGrid();
  renderWatchlistGrid();
}

// 7. Modal Review Form & Interactive Stars
function setupModalReviewEvents() {
  const closeBtn = document.getElementById("modal-close-btn");
  const overlay = document.getElementById("movie-modal");
  const watchlistToggleBtn = document.getElementById("modal-watchlist-toggle-btn");
  const starContainer = document.getElementById("star-rating-selector");
  const starCountVal = document.getElementById("star-rating-count-val");
  const reviewForm = document.getElementById("modal-review-form");

  // Close triggers
  closeBtn.addEventListener("click", closeMovieModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closeMovieModal();
    }
  });

  // Watchlist Toggle
  watchlistToggleBtn.addEventListener("click", () => {
    const id = watchlistToggleBtn.dataset.currentMovieId;
    if (id) toggleWatchlist(id);
  });

  // Interactive Stars selectors
  const stars = starContainer.querySelectorAll(".star-input");
  
  stars.forEach((star, idx) => {
    // Click lock
    star.addEventListener("click", () => {
      const val = idx + 1;
      STATE.currentStarRating = val;
      updateStarsState(val);
      starCountVal.textContent = `${val}/10 Stars`;
    });

    // Hover effect
    star.addEventListener("mouseenter", () => {
      const val = idx + 1;
      updateStarsState(val);
    });

    // Mouse leave restores locked state
    starContainer.addEventListener("mouseleave", () => {
      updateStarsState(STATE.currentStarRating);
    });
  });

  // Review submission
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = watchlistToggleBtn.dataset.currentMovieId;
    if (!id) return;

    const username = document.getElementById("review-username-input").value.trim();
    const text = document.getElementById("review-text-input").value.trim();
    const rating = STATE.currentStarRating;

    if (rating === 0) {
      showToast("Please choose a star rating before publishing", "info");
      return;
    }

    // Append to list of reviews
    if (!STATE.reviews[id]) {
      STATE.reviews[id] = [];
    }

    const today = new Date();
    const dateStr = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;

    STATE.reviews[id].push({
      author: username,
      rating: rating,
      text: text,
      date: dateStr
    });

    saveReviews();
    showToast("Review published successfully!", "success");

    // Clear form inputs
    resetReviewForm();

    // Re-render
    renderReviewsList(id);
    document.getElementById("modal-rating-val").textContent = getAverageRating(MOVIE_DB.find(m => m.id === id)).toFixed(1);
  });
}

function updateStarsState(ratingValue) {
  const starContainer = document.getElementById("star-rating-selector");
  const stars = starContainer.querySelectorAll(".star-input");

  stars.forEach((star, idx) => {
    if (idx < ratingValue) {
      star.className = "fa-solid fa-star star-input active";
    } else {
      star.className = "fa-regular fa-star star-input";
    }
  });
}

function resetReviewForm() {
  STATE.currentStarRating = 0;
  updateStarsState(0);
  document.getElementById("star-rating-count-val").textContent = "Rate it";
  document.getElementById("review-username-input").value = "";
  document.getElementById("review-text-input").value = "";
}

function renderReviewsList(movieId) {
  const container = document.getElementById("modal-reviews-list");
  if (!container) return;

  container.innerHTML = "";

  const list = STATE.reviews[movieId] || [];

  if (list.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding: 2rem; color: var(--text-secondary);"><i class="fa-regular fa-comment-dots" style="font-size: 2rem; margin-bottom: 0.5rem; display: block; color: var(--text-muted);"></i>No reviews yet. Be the first to share your thoughts!</div>`;
    return;
  }

  // Show newest reviews first
  const reversed = [...list].reverse();

  reversed.forEach(rev => {
    const el = document.createElement("div");
    el.className = "review-item";
    
    // Build star icons string
    let starsHtml = "";
    for (let i = 1; i <= 10; i++) {
      if (i <= rev.rating) {
        starsHtml += `<i class="fa-solid fa-star"></i>`;
      } else {
        starsHtml += `<i class="fa-regular fa-star"></i>`;
      }
    }

    el.innerHTML = `
      <div class="review-header">
        <span class="review-author">${rev.author}</span>
        <span class="review-stars">${starsHtml}</span>
      </div>
      <p class="review-text">${rev.text}</p>
      <div class="review-date">Published ${rev.date}</div>
    `;

    container.appendChild(el);
  });
}

// 8. Bootstrap Application
function initApp() {
  initLocalStorage();
  setupNavigation();
  setupCarouselScrolling();
  setupFilters();
  setupModalReviewEvents();

  // Initial renders
  renderHomeView();
  renderCatalogGrid();
  renderWatchlistGrid();
  renderRecommendations();
}

// Start everything when DOM is ready
document.addEventListener("DOMContentLoaded", initApp);
