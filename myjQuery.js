$(document).ready(function() {

    // 1. ฟังก์ชันแสดงวันและเวลาปัจจุบัน (อัปเดตทุกวินาที)
    function updateClock() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        $('#clock').text('วันและเวลาปัจจุบัน : ' + now.toLocaleDateString('th-TH', options));
    }
    updateClock();
    setInterval(updateClock, 1000);

    // 2. ปุ่มทักทายเจ้าของเว็บไซต์
    $('#greetingBtn').click(function() {
        alert('สวัสดีครับ! ยินดีต้อนรับสู่เว็บไซต์ Portfolio ของ ภูวดล คุณวันดี (สลิก) ครับ ⚽');
    });

    // 3. ปุ่มสลับโหมดสว่าง / โหมดมืด (Dark Mode)
    $('#darkModeBtn').click(function() {
        $('body').toggleClass('dark-mode');
        
        if ($('body').hasClass('dark-mode')) {
            $(this).text('☀️ Light Mode');
            $('body').css({
                'background-color': '#121212',
                'color': '#f5f5f5'
            });
            $('.box').css({
                'background-color': '#1e1e1e',
                'color': '#f5f5f5'
            });
        } else {
            $(this).text('🌙 Dark Mode');
            $('body').css({
                'background-color': '',
                'color': ''
            });
            $('.box').css({
                'background-color': '',
                'color': ''
            });
        }
    });

    // 4. ปุ่มกลับไปด้านบน (Back to Top)
    $(window).scroll(function() {
        if ($(this).scrollTop() > 200) {
            $('#backToTop').fadeIn();
        } else {
            $('#backToTop').fadeOut();
        }
    });

    $('#backToTop').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 500);
        return false;
    });

});