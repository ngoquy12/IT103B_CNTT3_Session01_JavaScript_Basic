// Khai báo biến: var, let, const
var userName = "Nguyễn Văn A";
console.log("username trước khi khai báo lại = ", userName);

// Khai báo lại giá trị (có)
var userName = "Lê Văn B";
console.log("username sau khi khai báo lại = ", userName);

// Gán lại giá trị (có)
userName = "Nguyễn Văn C";
console.log("userName sau khi gán lại giá trị: ", userName);

// Phạm vi (toàn cục)

// Hoisting (sử dụng biến trước khi khai báo, tuy nhiên giá trị là undefined)
age = 10;
console.log("age: ", age);
var age = 30;

// Nhược điểm: code khó bảo trì, khó kiểm soát được biến, khó phát hiện lỗi

// Từ năm 2015, JS phát hành phiên bản ES6 (thêm 2 từ khóa let và const)
let studentName = "Nguyễn Minh Nam";
console.log(studentName);

// Khai báo lại (không)
// let studentName = "Lê Văn A";

// Gán lại giá trị
studentName = "Lê Văn B";
console.log("studentName sau khi gán lại: ", studentName);

// Phạm vi (block) {}

// Hoisting (có) TDZ
// console.log(studentCode);
// let studentCode = "SV001";

// Từ khóa const
const PI = 3.14;

// Khai báo lại (không)

// Gán lại giá trị (không)

// Phạm vi (block)

// Hoisting (có và tương tự như let)

// Các kiểu dữ liệu cơ bản
// 1. Kiểu số
const firstNumber = 20;
const secondNumber = 30;

console.log("firstNumber = ", firstNumber);
console.log("secondNumber = ", secondNumber);
console.log("Kiểu dữ liệu của biến firstNumber: ", typeof firstNumber);

console.log(
  firstNumber + " + " + secondNumber + " = ",
  firstNumber + secondNumber,
);
console.log(
  firstNumber + " - " + secondNumber + " = ",
  firstNumber - secondNumber,
);
console.log(
  firstNumber + " * " + secondNumber + " = ",
  firstNumber * secondNumber,
);
console.log(
  firstNumber + " / " + secondNumber + " = ",
  firstNumber / secondNumber,
);
console.log(
  firstNumber + " % " + secondNumber + " = ",
  firstNumber % secondNumber,
);

// 2. Kiểu chuỗi
const email = "nva@gmail.com";
const address = "Thanh Xuân, Hà Nội";

// 1. Thao tác nối chuỗi
console.log("Email = " + email + " - " + "Địa chỉ = " + address);

// Template string (``)
console.log(`Email = ${email}, Address = ${address}`);

// 3. Kiểu boolean (true/false)
console.log(false);

// 4. Kiểu undefined
let gender;
console.log("gender: ", gender);

// 5. Kiểu null: Khi khai báo 1 biến, nếu chúng ta "chưa muốn hoặc không xác định
// trước được giá trị của biến đó" thì mặc định có thể gán là null
const user = null;

// 6. Kiểu NaN (Not a Number)
console.log("Kiểu dữ liệu của NaN: ", typeof NaN);
console.log("Result: ", 10 / "abc");

// Chuyển đổi dữ liệu

const mathScore = 10;
const historyScore = "8";

// 1. Chuyển đổi từ 1 chuỗi thành số
// console.log(Number(historyScore));
// console.log(parseInt(historyScore));
// console.log(+historyScore);

// 2. Chuyển đổi từ 1 số sang 1 chuỗi
// console.log(String(mathScore));
console.log(mathScore.toString());

// 3. Chuyển đổi Boolean
console.log(Boolean(1)); // true
console.log(Boolean(0)); // false
console.log(Boolean("")); // false
console.log(Boolean(false)); // false
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false

// Cơ chế nhập trong JS
// const myName = prompt("Nhập tên của bạn"); // Kiểu dữ liệu string hoặc null
// const myAge = +prompt("Nhập tuổi của bạn: ");

// // Cơ chế xuất trong JS
// alert(myName);
// alert(myAge);

// Cơ chế lựa chọn
const isConfirm = confirm("Bạn có xác nhận đăng xuất!");
console.log("isConfirm: ", isConfirm);
