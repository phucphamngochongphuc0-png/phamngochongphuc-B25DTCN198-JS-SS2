// bước 1 khai báo ngay các biến cần thiết
let user_name = nguyen vam a;
let role_name =  admin;
let balance = 1000;
let card_statues = true;
let expiration_date = 0;
let message_role:"";


// định nghũa các hàng số
const ADMIN = "admin";
const STUDENT = "student";
const GUEST = "guest";


// có 4 điều kiện dưới đây, hãy dùng ngay switch case


//1. Kiểm tra quyền truy cập dựa vào biến Vai trò (cần chuẩn hóa về chữ thường trước khi check):
//  Nếu là "admin": In ra "Chào Admin, bạn có toàn quyền hệ thống".

// - Nếu là "student": In ra "Chào sinh viên, bạn có thể mượn sách".

// - Nếu là "guest": In ra "Chào khách, bạn chỉ có thể đọc tại chỗ".

// - Trường hợp khác (default): In ra "Lỗi: Vai trò không hợp lệ!".


switch (role_name) {
    case ADMIN:
        let message_role:("Chào Admin, bạn có toàn quyền hệ thống");
        break;
    case STUDENT:
        console.log("Chào sinh viên, bạn có thể mượn sách");
       
        //2. Kiểm tra điều kiện mượn sách:
        // Người dùng CHỈ ĐƯỢC PHÉP mượn sách khi thỏa mãn các điều kiện sau:

        // - Tên người dùng không được để trống (Gợi ý: Kiểm tra Truthy/Falsy).

        // - Vai trò phải là "student" HOẶC "admin".

        // - Số dư tài khoản phải lớn hơn 0 VÀ Trạng thái thẻ phải là true (Hoạt động).

        // Nếu đủ điều kiện: In ra "ĐƯỢC PHÉP MƯỢN SÁCH".

        // Nếu không đủ điều kiện: In ra "YÊU CẦU BỊ TỪ CHỐI" và ghi rõ lý do (nếu có thể).
        if(user_name && balance > 0 && card_statues == true){
            console.log("ĐƯỢC PHÉP MƯỢN SÁCH");


            // Tính phí phạt trả muộn dựa vào số ngày quá hạn:
                // - Nếu số ngày <= 0: Không phạt. In ra "Cảm ơn bạn đã trả đúng hạn".

                // - Nếu số ngày từ 1 đến 5 ngày: Phạt 5.000đ/ngày.

                // - Nếu số ngày từ 6 đến 10 ngày: Phạt 10.000đ/ngày.

                // - Nếu số ngày > 10 ngày: Phạt 200.000đ (cố định) và in thêm cảnh báo "TÀI KHOẢN BỊ KHÓA".
            if(expiration_date <= 0){
                console.log("Cảm ơn bạn đã trả đúng hạn");
                
            }else if(expiration_date >= 1 && expiration_date <= 5){
                console.log("Phạt 5.000đ/ngày");
                console.log("Số tiền phạt: ", expiration_date * 5000);
            }else if(expiration_date >= 6 && expiration_date <= 10){
                console.log("Phạt 10.000đ/ngày");
                console.log("Số tiền phạt: ", expiration_date * 10000);
            }else{
                console.log("Số tiền phạt: 200.000đ", expiration_date * 200000);
                console.log("Tài khoản bị khóa");  
                
            }
                
            

        }else{
            if(!user_name){
                console.log(" LÍ DO YÊU CẦU BỊ TỪ CHỐI: Tên người dùng không được để trống");

            }else if(balance <= 0){
                console.log(" LÍ DO YÊU CẦU BỊ TỪ CHỐI: Số dư tài khoản phải lớn hơn 0");
            }else if(!card_statues){  
                console.log(" LÍ DO YÊU CẦU BỊ TỪ CHỐI: Trạng thái thẻ phải là true (Hoạt động)");
            }
            console.log("YÊU CẦU BỊ TỪ CHỐI. KHÔNG RÕ LÝ DO");
        }
         break;
    case GUEST:
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        break;
    default:
        console.log("Lỗi: Vai trò không hợp lệ!");
        break;
}

// Sử dụng console.log() và Template String để in ra kết quả với định dạng sau (chú ý các thông tin phải được xử lý đúng như yêu cầu trên):
//  		--- HỆ THỐNG MƯỢN TRẢ ---

// Người dùng: NGUYEN VAN A

// Quyền hạn: Chào sinh viên, bạn có thể mượn sách

// Kết quả mượn: ĐƯỢC PHÉP MƯỢN SÁCH

// Tình trạng trả sách: Quá hạn 7 ngày

// Tiền phạt: 70000 VNĐ
