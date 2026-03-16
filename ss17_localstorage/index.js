// 1. Lưu dữ liệu lên localStorage
// Node: Dữ liệu được lưu trữ trên local buộc phải có dạng chuỗi
// Nếu dữ liệu được lưu trên local có dạng object, array thì "bắt buộc phải chuyển đổi về dạng JSON"
localStorage.setItem("userName", "Nguyễn Văn A");
localStorage.setItem("address", "Hà Nội, VN");
localStorage.setItem("age", 20);

const users = [
    {
        id: 1,
        name: "Nam",
    },
];

// Cách chuyển đổi dữ liệu từ kiểu JS sang JSON
console.log("users: ", JSON.stringify(users));

localStorage.setItem("users", JSON.stringify(users));

// Note: Nếu khi lưu dữ liệu mà bị trùng key nhưng khác value, thì JS sẽ lấy giá trị được khai báo sau
localStorage.setItem("age", 30);

// 2. Đọc dữ liệu từ localStorage
console.log("userName: ", localStorage.getItem("userName"));
console.log("ages: ", localStorage.getItem("ages")); //null do trên local không tồn tại key ages

// Chuyển đổi từ kiểu JSON sang kiểu dữ liệu JS
console.log("users: ", JSON.parse(localStorage.getItem("users"))); 

// 3. Xoá dữ liệu localStorage
localStorage.removeItem("age");
localStorage.removeItem("address");

// 4. Xoá tất cả dữ liệu khỏi localStorage
localStorage.clear();