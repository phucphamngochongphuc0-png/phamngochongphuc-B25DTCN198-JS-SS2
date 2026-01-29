
// Viết chương trình JavaScript có chức năng quản lý thông tin của một cuốn sách. Cụ thể:
// Khai báo các biến để lưu trữ thông tin về cuốn sách: tên sách, tác giả, và năm xuất bản.
// Lấy dữ liệu cho các biến này từ người dùng thông qua phương thức prompt().
// Sử dụng câu lệnh điều kiện để kiểm tra và in ra thông báo về cuốn sách. Cụ thể, chương trình sẽ:
// Kiểm tra xem năm xuất bản của sách có phải là năm hiện tại không. Nếu đúng, in ra thông báo "Đây là sách mới!".
// Nếu không, kiểm tra xem cuốn sách đã xuất bản trong vòng 5 năm qua. Nếu đúng, in ra "Sách khá mới".
// Nếu không thuộc hai trường hợp trên, in ra "Sách đã cũ".

let ten_sach = prompt("Nhập tên sách:");
let ten_tac_gia = prompt("Nhập tên tác giả:");
let nam_xuat_ban = Number(prompt("Nhập năm xuất bản:"));

if(nam_xuat_ban == 2026){
    console.log("Đây là sách mới!");
}else if(nam_xuat_ban >= 2021 && nam_xuat_ban <= 2026){
        console.log("Sách khá mới");
}else{
    console.log("Sách đã cũ");

}