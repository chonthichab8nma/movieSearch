const apiKey = "9a70370f"; // <---- ใส่ API KEY ตรงนี้
const input = document.querySelector("input");
const searchBtn = document.querySelector("button");
const movieTrack = document.getElementById("movie-track");
const movieCard = document.getElementById("movie-card");

const titleEl = document.getElementById("title");
const ygEl = document.getElementById("year-genre");
const plotEl = document.getElementById("plot");
const actorsEl = document.getElementById("actors");
const closeCard = document.getElementById("close-card");

// ฟังก์ชันค้นหาหนัง
async function searchMovie() {
    const query = input.value.trim();
    if (!query) return;

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`;
    const res = await fetch(url);
    const data = await res.json();

    movieTrack.innerHTML = ""; // ล้างก่อน

    if (data.Response === "False") {
        movieTrack.innerHTML = "<p style='color:white;'>No movies found.</p>";
        return;
    }

    data.Search.forEach(movie => {
        const poster = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150?text=No+Image";
        
        const item = document.createElement("div");
        item.className = "movie-item";
        
        item.innerHTML = `
            <img src="${poster}" alt="${movie.Title}">
            <p>${movie.Title}</p>
        `;

        // คลิกแสดงรายละเอียด
        item.addEventListener("click", () => loadMovieDetail(movie.imdbID));

        movieTrack.appendChild(item);
    });
}

// ฟังก์ชันดึงรายละเอียดหนัง
async function loadMovieDetail(id) {
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${id}&plot=full`;
    const res = await fetch(url);
    const movie = await res.json();

    titleEl.textContent = movie.Title;
    ygEl.textContent = `${movie.Year} | ${movie.Genre}`;
    plotEl.textContent = movie.Plot;
    actorsEl.textContent = `Actors: ${movie.Actors}`;

    movieCard.style.display = "block";
}

// ปิดการ์ด
closeCard.addEventListener("click", () => {
    movieCard.style.display = "none";
});

// ปุ่มกดค้นหา
searchBtn.addEventListener("click", searchMovie);

// กด Enter เพื่อค้นหา
input.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        searchMovie();
    }
});

// เลื่อนอัตโนมัติ
setInterval(() => {
    movieTrack.scrollLeft += 2; 
    if (movieTrack.scrollLeft >= movieTrack.scrollWidth - movieTrack.clientWidth) {
        movieTrack.scrollLeft = 0;
    }
}, 30);
