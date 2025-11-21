const API_KEY = "9a70370f";

const input = document.querySelector('.box-search input');
const button = document.querySelector('button');
const movietrack = document.getElementById("movie-track");
const movieDetail = document.getElementById("movie-detail");
// const movieList = document.getElementById('movie-list');
// const movieCard = document.getElementById('movie-card');
// const titleEl = document.getElementById('title');
// const yearGenreEl = document.getElementById('year-genre');
// const plotEl = document.getElementById('plot');
// const actorsEl = document.getElementById('actors');
// const closeCardBtn = document.getElementById('close-card');



// ค้นหา List หนังและแสดงเป็น Horizontal Scroll
// **แก้ไข 1: ต้องเป็น async function**
async function searchMovies() {
    const query = input.value.trim();
    if (!query) {
        alert("พิมพ์ชื่อหนังก่อนกดค้นหา");
        return;
    }
    
    // **แก้ไข 2: ใช้ movieTrack (T ใหญ่) เพื่อความสอดคล้องกับประกาศตัวแปร**
    movietrack.innerHTML = "<p style='color:white;'>กำลังค้นหา...</p>"; 

    try {
        
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`;
        const res = await fetch(url);
        const data = await res.json();

        // **แก้ไข 2: ใช้ movieTrack (T ใหญ่) เพื่อล้าง list**
        movietrack.innerHTML = ""; 

        if (data.Response === "False") {
            movietrack.innerHTML = "<p style='color:white;'>หาหนังไม่เจอ กรุณาลองชื่ออื่น</p>";
            movieDetail.innerHTML = "<p>ค้นหาชื่อหนังเพื่อเริ่มต้น</p>";
            return;
        }

        // 1. กรองข้อมูล: สร้างอาร์เรย์ใหม่ที่มีเฉพาะหนังที่มีโปสเตอร์จริง
        const moviesWithPosters = data.Search.filter(movie => movie.Poster !== "N/A");

        if (moviesWithPosters.length === 0) {
            movietrack.innerHTML = "<p style='color:white;'>ไม่พบหนังที่มีโปสเตอร์ที่ตรงกับคำค้นหา</p>";
            movieDetail.innerHTML = "<p>ค้นหาชื่อหนังเพื่อเริ่มต้น</p>";
            return;
        }

        // 2. วนลูปจากอาร์เรย์ที่ถูกกรองแล้ว (moviesWithPosters)
        moviesWithPosters.forEach(movie => {
            
            // 3. ใช้โปสเตอร์จริงได้เลย ไม่ต้องมีการตรวจสอบหรือ Placeholder
            const poster = movie.Poster; 

            const item = document.createElement("div");
            item.className = "movie-item";

            item.innerHTML = `
                <img src="${poster}" alt="${movie.Title}">
                <p>${movie.Title} (${movie.Year})</p>
            `;

            // ** คลิกเพื่อดึงรายละเอียด **
            item.addEventListener("click", () => showDetails(movie.imdbID));

            movietrack.appendChild(item); // **แก้ไข 2: ใช้ movieTrack (T ใหญ่)**
        });

        // 4. หลังจากค้นหาเสร็จ ให้คลิกหนังเรื่องแรกที่มีโปสเตอร์
        showDetails(moviesWithPosters[0].imdbID);
        
    } catch (error) { // **แก้ไข 5: เปลี่ยน err เป็น error**
        movietrack.innerHTML = "<p style='color:white;'>เชื่อมต่อไม่ได้ หรือเกิดข้อผิดพลาด</p>";
        console.error("Error during search:", error);
    }
}


// แสดงรายละเอียดเมื่อคลิกรายการ
async function showDetails(imdbID) {
    movieDetail.innerHTML = "<p>กำลังดึงรายละเอียด...</p>"; // แสดง Loading
    try {
        const url =`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`;
        const res = await fetch(url);
        const movie = await res.json();

        // console.log(data)



        //     movieCard.style.display = "block";
        //     titleEl.textContent = data.Title;
        //     yearGenreEl.textContent = `${data.Year} | ${data.Genre}`;
        //     plotEl.textContent = data.Plot;
        //     actorsEl.textContent = data.Actors;

        if (movie.Response === "False") {
            movieDetail.innerHTML = "<p>ไม่สามารถดึงรายละเอียดหนังได้</p>";
            return;
        }

        // ใช้ Placeholder หากไม่มีโปสเตอร์
        const poster = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150x225?text=No+Image";

        // ** แสดงผลรายละเอียดใน movieDetail **
        movieDetail.innerHTML = `
            <div class="detail-content">
                <img src="${poster}" alt="${movie.Title}" class="detail-poster">
                <div class="detail-text">
                    <h2>${movie.Title} (${movie.Year})</h2>
                    <p><strong>แนวหนัง:</strong> ${movie.Genre}</p>
                    <p><strong>คะแนน IMDB:</strong> ${movie.imdbRating}</p>
                    <p><strong>นักแสดง:</strong> ${movie.Actors}</p>
                    <p><strong>เรื่องย่อ:</strong> ${movie.Plot}</p>
                </div>
            </div>
        `;

    } catch (err) {
        movieDetail.innerHTML = "<p>เกิดข้อผิดพลาดในการดึงรายละเอียด</p>";
        console.error("Error fetching details:", error);
    }
}

// ** ตั้งค่า Event Listeners **

// ปุ่มกดค้นหา
button.addEventListener("click", searchMovies);

// กด Enter เพื่อค้นหา
input.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        searchMovies();
    }
});
// ปิด Card
// closeCardBtn.addEventListener('click', () => {
//     movieCard.style.display = "none";
// });

// Event search
// button.addEventListener('click', searchMovies);
// input.addEventListener('keypress', e => {
//     if (e.key === 'Enter') {
//         e.preventDefault();
//         searchMovies();
//     }
// });

// let scrollInterval;

// function startAutoScroll() {
//     const scrollContainer = movieList;
//     let scrollAmount = 0;
//     let step = 2; // ปรับความเร็วการเลื่อน (px ต่อ frame)

//     clearInterval(scrollInterval); // เคลียร์ interval เก่า
//     scrollInterval = setInterval(() => {
//         scrollAmount += step;
//         scrollContainer.scrollLeft = scrollAmount;

//         // ถ้าเลื่อนถึงขอบขวา ให้กลับไปขอบซ้าย
//         if (scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
//             scrollAmount = 0;
//         }
//     }, 20); // 20ms ต่อการเลื่อน 1 step
// }

// // หลังจากสร้างรายการหนังเสร็จ
// data.Search.forEach(movie => {
//     const item = document.createElement('div');
//     item.classList.add('movie-item');
//     item.innerHTML = `<img src="${movie.Poster !== "N/A" ? movie.Poster : ''}" alt="${movie.Title}">`;
//     item.addEventListener('click', () => showDetails(movie.imdbID));
//     movieList.appendChild(item);
// });

// // เริ่ม Auto Scroll
// startAutoScroll();

// // หยุดเมื่อ hover
// movieList.addEventListener('mouseenter', () => clearInterval(scrollInterval));
// movieList.addEventListener('mouseleave', startAutoScroll);

