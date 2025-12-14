// Hàm tìm kiếm và lọc sách, được gọi khi có sự kiện 'onkeyup' trên ô input
function searchBooks() {
    // 1. Lấy giá trị nhập vào từ ô tìm kiếm
    const input = document.getElementById('searchInput');
    // Kiểm tra nếu không tìm thấy input, dừng hàm để tránh lỗi
    if (!input) {
        console.error("Lỗi: Không tìm thấy phần tử 'searchInput'");
        return;
    }
    
    // Chuyển từ khóa tìm kiếm sang chữ hoa để tìm kiếm không phân biệt chữ hoa/thường
    const filter = input.value.toUpperCase(); 

    // 2. Lấy tất cả các "thẻ sách" (phần tử <a> có class 'linksach')
    const bookLinks = document.getElementsByClassName('linksach');

    // 3. Lặp qua tất cả các thẻ sách để kiểm tra và lọc
    for (let i = 0; i < bookLinks.length; i++) {
        const currentBookLink = bookLinks[i];
        
        // Lấy tiêu đề sách, nằm trong <div class="tdesach"> bên trong thẻ <a>
        const bookTitleElement = currentBookLink.querySelector('.tdesach'); 
        
        if (bookTitleElement) {
            // Lấy nội dung tiêu đề sách
            const title = bookTitleElement.textContent || bookTitleElement.innerText;
            
            // 4. Kiểm tra xem tiêu đề sách có chứa từ khóa lọc không
            if (title.toUpperCase().indexOf(filter) > -1) {
                // Nếu khớp: Hiển thị thẻ sách
                currentBookLink.style.display = ""; 
            } else {
                // Nếu không khớp: Ẩn thẻ sách
                currentBookLink.style.display = "none";
            }
        }
    }
}