const API_KEY = "9a70370f";

const input = document.querySelector('.box-search input');
const button = document.querySelector('button');
const movieTrack = document.getElementById("movie-track");
const movieDetail = document.getElementById("movie-detail");

// ตั้งค่าข้อความเริ่มต้น
movieDetail.innerHTML = "<p>ค้นหาชื่อหนังเพื่อเริ่มต้น</p>";

// ค้นหา List หนังและแสดงเป็น Horizontal Scroll
async function searchMovies() {
    const query = input.value.trim();
    if (!query) {
        alert("พิมพ์ชื่อหนังก่อนกดค้นหา");
        return;
    }

    movieTrack.innerHTML = "<p style='color:white;'>กำลังค้นหา...</p>";

    try {

        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`;
        const res = await fetch(url);
        const data = await res.json();

        movieTrack.innerHTML = ""; // ล้าง list ก่อน

        if (data.Response === "False") {
            movieTrack.innerHTML = "<p style='color:white;'>หาหนังไม่เจอ กรุณาลองชื่ออื่น</p>";
            movieDetail.innerHTML = "<p>ค้นหาชื่อหนังเพื่อเริ่มต้น</p>";
            return;
        }

        // รูปภาพสำรองแบบว่างเปล่า 1x1 GIF (Base64)
        const EMPTY_IMAGE_URL = "images/notfound.jpg?v=1";

        // วนลูปจาก data.Search โดยตรง (ทุกเรื่อง)
        data.Search.forEach(movie => {

            // ใช้ Placeholder ที่ว่างเปล่า ถ้า Poster เป็น "N/A"
            const poster = (movie.Poster && movie.Poster !== "N/A")
                ? movie.Poster
                : EMPTY_IMAGE_URL;

            const item = document.createElement("div");
            item.className = "movie-item";

            item.innerHTML = `
                <img src="${poster}" alt="${movie.Title}" onerror="this.onerror=null; this.src='images/notfound.jpg';">
                <p>${movie.Title} (${movie.Year})</p>
            `;

            // ** คลิกเพื่อดึงรายละเอียด **
            item.addEventListener("click", () => showDetails(movie.imdbID));

            movieTrack.appendChild(item);
        });

        // หลังจากค้นหาเสร็จ ให้คลิกหนังเรื่องแรก (ไม่จำเป็นต้องกรอง)
        if (data.Search.length > 0) {
            showDetails(data.Search[0].imdbID);
        }

    } catch (error) {
        movieTrack.innerHTML = "<p style='color:white;'>เชื่อมต่อไม่ได้ หรือเกิดข้อผิดพลาด</p>";
        console.error("Error during search:", error);
    }
}


// แสดงรายละเอียดเมื่อคลิกรายการ
async function showDetails(imdbID) {
    movieDetail.innerHTML = "<p>กำลังดึงรายละเอียด...</p>"; // แสดง Loading
    try {
        // เพิ่ม &plot=full เพื่อดึงเรื่องย่อแบบเต็ม
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`;
        const res = await fetch(url);
        const movie = await res.json();

        if (movie.Response === "False") {
            movieDetail.innerHTML = "<p>ไม่สามารถดึงรายละเอียดหนังได้</p>";
            return;
        }

        // รูปภาพสำรองแบบมีข้อความ (สำหรับส่วน Detail ด้านบน)
        const DETAIL_PLACEHOLDER = "https://via.placeholder.com/150x225/333333/FFFFFF?text=No+Image";

        // ใช้ Placeholder สำหรับส่วนแสดงรายละเอียดด้านบน หากมีปัญหา
        const poster = movie.Poster !== "N/A"
            ? movie.Poster
            : DETAIL_PLACEHOLDER;

        // ** แสดงผลรายละเอียดใน movieDetail **
        movieDetail.innerHTML = `
            <div class="detail-content">
                <img src="${poster}" alt="${movie.Title}" class="detail-poster"onerror="this.onerror=null; this.src='images/notfound.jpg';">
                <div class="detail-text">
                    <h2>${movie.Title} (${movie.Year})</h2>
                    <p><strong>แนวหนัง:</strong> ${movie.Genre}</p>
                    <p><strong>คะแนน IMDB:</strong> ${movie.imdbRating}</p>
                    <p><strong>นักแสดง:</strong> ${movie.Actors}</p>
                    <p><strong>เรื่องย่อ:</strong> ${movie.Plot}</p>
                </div>
            </div>
        `;

    } catch (error) {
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