// Viết chương trình JavaScript có chức năng quản lý số lượng sách trong thư viện. Cụ thể:
// Khai báo các biến để lưu trữ số lượng sách trong thư viện.
// Lấy dữ liệu số lượng sách từ người dùng thông qua phương thức prompt().
// Sử dụng câu lệnh điều kiện để kiểm tra và in ra thông báo:
// Nếu số lượng sách ít hơn 10, in ra "Thư viện có ít sách".
// Nếu số lượng sách từ 10 đến 20, in ra "Thư viện có số lượng sách vừa đủ"
// Nếu số lượng sách lớn hơn 20, in ra "Thư viện có nhiều sách".

let so_luong_sach = Number(prompt("Nhập số lượng sách:"));

if(so_luong_sach < 10){
    console.log("Thư viện có ít sách");
}else if(so_luong_sach >= 10 && so_luong_sach <= 20){
    console.log("Thư viện có số lượng sách vừa đủ");
}else{
    console.log("Thư viện có nhiều sách");
}