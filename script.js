const input = document.querySelector('.box-search input');
const button = document.querySelector('.box-search button');
const movieList = document.getElementById('movie-list');
const movieCard = document.getElementById('movie-card');
const titleEl = document.getElementById('title');
const yearGenreEl = document.getElementById('year-genre');
const plotEl = document.getElementById('plot');
const actorsEl = document.getElementById('actors');
const closeCardBtn = document.getElementById('close-card');

const API_KEY = "9a70370f";

// ค้นหา List หนังและแสดงเป็น Horizontal Scroll
async function searchMovies() {
    const query = input.value.trim();
    if (!query) {
        alert("พิมพ์ชื่อหนังก่อนกดค้นหา");
        return;
    }

    try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
        const data = await res.json();

        console.log(data)
         console.log(data.Search)

        movieList.innerHTML = ""; // ล้าง list ก่อน

        if (data.Response === "False") {
            alert("หาหนังไม่เจอ");
            return;
        }

        console.log(data.Search)

        data.Search.forEach(movie => {
            const item = document.createElement('div');
            item.classList.add('movie-item');
            item.innerHTML = `<img src="${movie.Poster !== "N/A" ? movie.Poster : ''}" alt="${movie.Title}">`;
            // item.addEventListener('click', () => showDetails(movie.imdbID));
            movieList.appendChild(item);

        });
        console.log(movieList)

    } catch (err) {
        console.error(err);
        // alert("เชื่อมต่อไม่ได้");
    }
}

// แสดงรายละเอียดเมื่อคลิกรายการ
async function showDetails(imdbID) {
    try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`);
        const data = await res.json();

        console.log(data)



        movieCard.style.display = "block";
        titleEl.textContent = data.Title;
        yearGenreEl.textContent = `${data.Year} | ${data.Genre}`;
        plotEl.textContent = data.Plot;
        actorsEl.textContent = data.Actors;

    } catch (err) {
        console.error(err);
        // alert("เชื่อมต่อไม่ได้");
    }
}

// ปิด Card
closeCardBtn.addEventListener('click', () => {
    movieCard.style.display = "none";
});

// Event search
button.addEventListener('click', searchMovies);
input.addEventListener('keypress', e => {
    if (e.key === 'Enter') {
        e.preventDefault();
        searchMovies();
    }
});

let scrollInterval;

function startAutoScroll() {
    const scrollContainer = movieList;
    let scrollAmount = 0;
    let step = 2; // ปรับความเร็วการเลื่อน (px ต่อ frame)

    clearInterval(scrollInterval); // เคลียร์ interval เก่า
    scrollInterval = setInterval(() => {
        scrollAmount += step;
        scrollContainer.scrollLeft = scrollAmount;

        // ถ้าเลื่อนถึงขอบขวา ให้กลับไปขอบซ้าย
        if (scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
            scrollAmount = 0;
        }
    }, 20); // 20ms ต่อการเลื่อน 1 step
}

// หลังจากสร้างรายการหนังเสร็จ
data.Search.forEach(movie => {
    const item = document.createElement('div');
    item.classList.add('movie-item');
    item.innerHTML = `<img src="${movie.Poster !== "N/A" ? movie.Poster : ''}" alt="${movie.Title}">`;
    item.addEventListener('click', () => showDetails(movie.imdbID));
    movieList.appendChild(item);
});

// เริ่ม Auto Scroll
startAutoScroll();

// หยุดเมื่อ hover
movieList.addEventListener('mouseenter', () => clearInterval(scrollInterval));
movieList.addEventListener('mouseleave', startAutoScroll);

