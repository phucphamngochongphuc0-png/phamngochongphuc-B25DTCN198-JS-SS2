
// 2. Mô tả
// Viết chương trình JavaScript có chức năng quản lý sách mượn theo mức độ yêu thích của người mượn. Cụ thể:
// Khai báo các biến để lưu trữ thông tin về sách mượn, bao gồm: tên sách, tên người mượn, mức độ yêu thích (một giá trị từ 1 đến 5, với 1 là ít thích nhất và 5 là rất thích).
// Lấy dữ liệu từ người dùng về thông tin sách mượn thông qua phương thức prompt().
// Kiểm tra các điều kiện để xác định mức độ yêu thích của người mượn và in thông báo thích hợp:
// Nếu mức độ yêu thích là 5 hoặc 4, in ra "Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!".
// Nếu mức độ yêu thích là 3, in ra "Sách này khá ổn, có thể mượn".
// Nếu mức độ yêu thích là 2 hoặc 1, in ra "Sách này bạn có thể cân nhắc mượn lại sau".

let ten_sach = prompt("Nhập tên sách:");
let ten_nguoi_muon = prompt("Nhập tên người mượn:");
let muc_do_yeu_thich = Number(prompt("Nhập mức độ yêu thích (1-5):"));
if(muc_do_yeu_thich == 5 || muc_do_yeu_thich == 4){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");

}else if(muc_do_yeu_thich == 3){
    console.log("Sách này khá ổn, có thể mượn");
}else if(muc_do_yeu_thich == 2 || muc_do_yeu_thich == 1){
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
}else{
    console.log("Mức độ yêu thích không hợp lệ");   
}