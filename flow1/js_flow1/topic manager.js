 // Mặc định ban đầu (nếu localStorage trống)
  const defaultTopics = [
    { value: "Animals", text: "Animals" },
    { value: "Plants", text: "Plants" }
  ];
  if (!localStorage.getItem("themChuDe")) {
    localStorage.setItem("themChuDe", JSON.stringify(defaultTopics));
  }

  function getTopics() {
    return JSON.parse(localStorage.getItem("themChuDe")) || [];
  }

  function saveTopics(topics) {
    localStorage.setItem("themChuDe", JSON.stringify(topics));
  }

  function renderFilterOptions() {
    const select = document.getElementById("filter-select");
    const topics = getTopics();
    select.innerHTML = '<option value="all">Tất cả chủ đề</option>';
    topics.forEach(topic => {
      const opt = document.createElement("option");
      opt.value = topic.value;
      opt.textContent = topic.text;
      select.appendChild(opt);
    });
  }

  function renderTopicList(filterValue = "all", searchValue = "") {
    const topicList = document.getElementById("topic-list");
    let topics = getTopics();

    // Áp dụng lọc
    if (filterValue !== "all") {
      topics = topics.filter(t => t.value === filterValue);
    }

    // Áp dụng tìm kiếm
    if (searchValue.trim()) {
      topics = topics.filter(t => t.text.toLowerCase().includes(searchValue.toLowerCase()));
    }

    topicList.innerHTML = "";

    if (topics.length === 0) {
      topicList.innerHTML = `<tr><td colspan="3" style="text-align:center">Không có chủ đề</td></tr>`;
      return;
    }

    topics.forEach((topic, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${topic.text}</td>
        <td>
          <button onclick="editTopic(${index})"><i class="fas fa-edit" style="color: #007bff; cursor: pointer;"></i></button>
          <button onclick="deleteTopic(${index})"><i class="fas fa-trash-alt" style="color: white; cursor: pointer;"></i></button>
        </td>
      `;
      topicList.appendChild(row);
    });
  }

  // Sửa hoặc thêm chủ đề
  let editIndex = -1;
  const topicForm = document.getElementById("topic-form");
  const topicInput = document.getElementById("topic-input");
  const addTopicBtn = document.getElementById("add-topic-btn");
  const cancelBtn = document.getElementById("cancel-btn");
  const filterSelect = document.getElementById("filter-select");
  const searchInput = document.getElementById("search-input");

  addTopicBtn.addEventListener("click", () => {
    topicForm.style.display = "flex";
    topicInput.value = "";
    topicInput.focus();
    addTopicBtn.style.display = "none";
  });

  cancelBtn.addEventListener("click", () => {
    topicForm.style.display = "none";
    addTopicBtn.style.display = "inline-block";
    editIndex = -1;
  });

  topicForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = topicInput.value.trim();
    if (!name) {
      Swal.fire("Vui lòng nhập tên chủ đề");
      return;
    }

    let topics = getTopics();

    if (topics.some((t, i) => t.text.toLowerCase() === name.toLowerCase() && i !== editIndex)) {
      Swal.fire("Chủ đề đã tồn tại!");
      return;
    }

    if (editIndex >= 0) {
      topics[editIndex] = { value: name, text: name };
      Swal.fire("Cập nhật thành công");
    } else {
      topics.push({ value: name, text: name });
      Swal.fire("Đã thêm chủ đề mới");
    }

    saveTopics(topics);
    renderTopicList(filterSelect.value, searchInput.value);
    renderFilterOptions();
    topicForm.style.display = "none";
    addTopicBtn.style.display = "inline-block";
    editIndex = -1;
  });

  window.editTopic = function(index) {
    const topics = getTopics();
    topicInput.value = topics[index].text;
    editIndex = index;
    topicForm.style.display = "flex";
    topicInput.focus();
    addTopicBtn.style.display = "none";
  };

  window.deleteTopic = function(index) {
    Swal.fire({
      title: "Xoá chủ đề?",
      text: "Bạn có chắc muốn xoá?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Xoá",
      cancelButtonText: "Huỷ"
    }).then((result) => {
      if (result.isConfirmed) {
        let topics = getTopics();
        topics.splice(index, 1);
        saveTopics(topics);
        renderTopicList(filterSelect.value, searchInput.value);
        renderFilterOptions();
        Swal.fire("Đã xoá!", "", "success");
      }
    });
  };

  // Xử lý tìm kiếm
  searchInput.addEventListener("input", () => {
    renderTopicList(filterSelect.value, searchInput.value);
  });

  // Xử lý lọc
  filterSelect.addEventListener("change", () => {
    renderTopicList(filterSelect.value, searchInput.value);
  });

  // Gọi khi tải trang
  renderTopicList();
  renderFilterOptions();


