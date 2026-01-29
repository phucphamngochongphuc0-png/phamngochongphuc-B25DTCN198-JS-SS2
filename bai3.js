// Viết chương trình JavaScript có chức năng quản lý sách theo thể loại trong thư viện. Cụ thể:
// Khai báo các biến để lưu trữ thông tin về sách, bao gồm: tên sách, thể loại sách, và tình trạng sách (có sẵn hay đã mượn).
// Lấy dữ liệu về sách từ người dùng thông qua phương thức prompt().
// Kiểm tra và phân loại sách theo thể loại, sau đó in thông báo thích hợp:
// Nếu thể loại sách là "Khoa học" hoặc "Lịch sử", kiểm tra xem sách có còn sẵn trong thư viện không:
// Nếu có, in ra "Sách này có sẵn trong thư viện".
// Nếu không, in ra "Sách đã được mượn".
// Nếu thể loại là "Văn học" hoặc "Truyện", in ra thông báo "Sách này có thể đọc giải trí".
 let ten_sach = prompt("Nhập tên sách:");
 let the_loai_sach = prompt("Nhập thể loại sách:").toLowerCase();
 let tinh_trang_sach = prompt("Nhập tình trạng sách:").toLowerCase();

 if(the_loai_sach == "Khoa học" || the_loai_sach == "Lịch sử"){
    if(tinh_trang_sach == "có sẵn"){
        console.log("Sách này có sẵn trong thư viện");
    }else{
        console.log("Sách đã được mượn");
    }
 
 }else if(the_loai_sach == "Văn học" || the_loai_sach == "Truyện"){
    console.log("Sách này có thể đọc giải trí");
 
 }else{
    console.log("Thể loại sách không hợp lệ");
 }