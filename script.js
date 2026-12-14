
// =====================================
// 1. แสดงวันและเวลาปัจจุบัน
// =====================================

function updateClock() {

    const clock = document.getElementById("clock");

    if (clock) {

        const now = new Date();

        clock.textContent = now.toLocaleString("th-TH", {
            dateStyle: "full",
            timeStyle: "medium"
        });

    }

}

// เรียกแสดงเวลาทันที
updateClock();

// อัปเดตเวลาทุก 1 วินาที
setInterval(updateClock, 1000);


// =====================================
// 2. ปุ่มทักทายเจ้าของเว็บไซต์
// =====================================

const greetingBtn = document.getElementById("greetingBtn");

if (greetingBtn) {

    greetingBtn.addEventListener("click", function () {

        alert(
            "สวัสดีครับ! ยินดีต้อนรับเข้าสู่เว็บไซต์ Portfolio ของภูวดล คุณวันดี (สลิก) 😊"
        );

    });

}


// =====================================
// 3. ปุ่มเปลี่ยน Dark Mode
// =====================================

const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        // เพิ่มหรือลบ class dark-mode
        document.body.classList.toggle("dark-mode");

        // เปลี่ยนข้อความบนปุ่ม
        if (document.body.classList.contains("dark-mode")) {

            darkModeBtn.textContent = "☀️ Light Mode";

        } else {

            darkModeBtn.textContent = "🌙 Dark Mode";

        }

    });

}


// =====================================
// 4. ปุ่มเลื่อนกลับไปด้านบน
// =====================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    // ตรวจสอบตำแหน่งการเลื่อนหน้าจอ
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            backToTop.style.display = "block";

        } else {

            backToTop.style.display = "none";

        }

    });

    // เมื่อคลิกปุ่มให้เลื่อนกลับด้านบน
    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
