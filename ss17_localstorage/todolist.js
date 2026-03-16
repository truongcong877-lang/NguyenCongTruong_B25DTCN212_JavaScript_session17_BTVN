// Các chức năng cần làm
// 1. Hiện thị danh sách
// 2. Thêm công việc mới
// 3. Sửa tên công việc
// 4. Xoá cong việc
// 5. Đánh dáu hoàn thành công việc
// 6. Thống kê số lượng công việc hoàn thành

const mockData = [
    {
        id: 1,
        name: "Quết nhà",
        status: false,
    },
    {
        id: 2,
        name: "Giặt quần áo",
        status: true,
    },
];

// localStorage.setItem("Jobs: ", JSON.stringify(mockData));

const jobListElement = document.querySelector("#job-list");
const inputElement = document.querySelector("#input");
const buttonElement = document.querySelector("#button");
const footerElement = document.querySelector("#footer");

// Lấy danh sách công việc từ local
const jobs= JSON.parse(localStorage.getItem("jobs")) || [];

// Hàm render footer
const renderFooter = () => {
    if (jobs.length === 0) {
        footerElement.style.display = "none";
    } else if (caculatorJobComplete() < jobs.length) {
        footerElement.style.display = "block";
        footerElement.textContent = `Đã hoàn thành ${caculatorJobComplete()} / ${jobs.length} công việc`;
    } else if (caculatorJobComplete() === jobs.length) {
        footerElement.textContent = "Tất cả các công việc đã hoàn thành";
    }
}

// Hàm hiển thị danh sách công việc
const renderData = () => {
    if (jobs.length > 0) {
        let jobHTML = "";
    jobs.forEach((job, index) => {
        jobHTML += `
        <li>
          <input ${job.status ? "checked" : ""} type="checkbox" />
          ${
          job.status ? `<s>${job.name}</s>` : `<span>${job.name}</span>`
          }
          <button>Sửa</button>
          <button onclick = "handleDelete(${index})">Xoá</button>
        </li>
        `;
    });

    // Gắn chuỗi HTML vào giao diện
    jobListElement.innerHTML = jobHTML;

} else {
    // Hiểu thị thông tin "Chưa có công việc nào"
    jobListElement.innerHTML = "Chưa  có công việc nào";
}

// Tính toán số lượng công việc hoàn thành
renderFooter();

};

// Hàm thêm mới công việc
buttonElement.addEventListener("click", () => {
    // 1. Lấy dữ liệu từ người dùng 
    // 2. Validate dữ liệu
    if (inputElement.value){
        alert("Tên công việc không được để trống");
        return;
    };

    // 3. Tạo đối tượng công việc mới
    const newJob = {
        id: jobs.length + 1,
        name: inputElement.value,
        status: false,
    };

    // 4. Thêm dữ iệu vào trong mảng
    jobs.unshift(newJob);

    // 5. Đẩy mảng mới lên local 
    localStorage.setItem("jobs", JSON.stringify(jobs));

    // 6. Render lauh giao diện mới nhất
    renderData();
    // 7. Reset dữ liệu trong input
    inputElement.value = "";

});

// Hàm xoá công việc
const handleDelete = (index) => {
    // Hiển thị modal xác nhận xoá
    const isConfirm = confirm("Bạn có muốn xoá công việc này không?");

    if (isConfirm) {
        // Lọc phần tử cần xoá
        jobs.splice(index, 1);

        // Lưu lại dữ liệu lên local

        // Render lại dữ liệu
    }
}

// Hàm tính toán số ượng công việc hoàn thành
const caculatorJobComplete = () => {
    // Lọc ra các công việc đã hoàn thành
    const countJobComplete = jobs.fitter((job) => job.status);

    // Trả về số lượng công việc dã hoàn thành
    return countJobComplete;
}

renderData();