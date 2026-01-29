// Viết chương trình JavaScript có chức năng quản lý sách dựa trên trạng thái của sách (có sẵn hoặc đã mượn) và năm xuất bản. Cụ thể:

// Khai báo các biến để lưu trữ thông tin về sách, bao gồm: tên sách, trạng thái sách (có sẵn hay đã mượn), và năm xuất bản.
// Lấy dữ liệu từ người dùng về thông tin sách thông qua phương thức prompt().
// Kiểm tra các điều kiện để đưa ra thông báo:
// Nếu sách có trạng thái là "có sẵn" và được xuất bản trong vòng 5 năm qua, in ra "Sách này mới và có sẵn để mượn".
// Nếu sách có trạng thái là "đã mượn" và xuất bản trong vòng 10 năm qua, in ra "Sách này đã mượn nhưng khá mới, có thể mượn lại sau".
// Nếu sách có trạng thái là "đã mượn" và xuất bản lâu hơn 10 năm, in ra "Sách này đã mượn và khá cũ".
// Nếu sách có trạng thái là "có sẵn" và xuất bản lâu hơn 5 năm, in ra "Sách này có sẵn nhưng đã lâu năm".

let ten_sach = prompt("Nhập tên sách:");
let trang_thai_sach = prompt("Nhập trạng thái sách:").toLowerCase();
let nam_xuat_ban = Number(prompt("Nhập năm xuất bản:"));

if(trang_thai_sach == "có sẵn" && nam_xuat_ban >= 2021 && nam_xuat_ban <= 2026){
    console.log("Sách này mới và có sẵn để mượn");
}else if(trang_thai_sach == "đã mượn" && nam_xuat_ban >= 2016 && nam_xuat_ban <= 2016){
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
}else if(trang_thai_sach == "đã mượn" && nam_xuat_ban < 2016){
    console.log("Sách này đã mượn và khá cũ");

}else if(trang_thai_sach == "có sẵn" && nam_xuat_ban < 2021 && nam_xuat_ban > 2016){
    console.log("Sách này có sẵn nhưng đã lâu năm");
}else{
    console.log("Thông tin sách không hợp lệ");
}