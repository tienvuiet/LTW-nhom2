document.addEventListener("DOMContentLoaded", function () {
  let vocabList = JSON.parse(localStorage.getItem("vocabularies")) || [];
  let filteredList = null;
  let currentPage = 1;
  const totalPerPage = 5;
  let totalPages = 1;

  const tbody = document.getElementById("tbody");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnPages = document.querySelector(".btnPages");
  const inputSearch = document.getElementById("input-search");
  const sectionFilter = document.getElementById("input-section");

  const overlayAdd = document.getElementById("overlay-toggle");
  const overlayEdit = document.getElementById("edit-Form");

  const addForm = document.getElementById("addStudentForm");
  const editForm = document.getElementById("editStudentForm");

  const sectionSelectAdd = document.getElementById("studentSection");
  const sectionSelectEdit = document.getElementById("editSection");

  const newSectionAdd = document.getElementById("newSectionInput");
  const newSectionEdit = document.querySelector('#edit-Form #newSectionInput');

  const btnAdd = document.getElementById("btn-add-students");
  const btnCancelAdd = document.getElementById("cancelBtn");
  const btnCancelEdit = document.getElementById("edit-cancel");

  let editIndex = -1;

  function populateSectionFilter() {
    const vocabSections = vocabList.map((v) => v.section);
    const data = JSON.parse(localStorage.getItem("themChuDe")) || [];
    const sectionFromThemChuDe = data.map((item) => item.value);
    const allSections = [...new Set([...vocabSections, ...sectionFromThemChuDe])];

    sectionFilter.innerHTML = `<option value="">Tất cả chủ đề</option>`;
    sectionSelectAdd.innerHTML = `<option value="">Chọn chủ đề</option>`;
    sectionSelectEdit.innerHTML = `<option value="">Chọn chủ đề</option>`;

    allSections.forEach((section) => {
      const option = new Option(section, section);
      sectionFilter.appendChild(option.cloneNode(true));
      sectionSelectAdd.appendChild(option.cloneNode(true));
      sectionSelectEdit.appendChild(option.cloneNode(true));
    });
  }

  function renderRow(item, index) {
    const stt = (currentPage - 1) * totalPerPage + index + 1;
    return `
      <tr>
        <td>${stt}</td>
        <td>${item.jp}</td>
        <td>${item.meaning}</td>
        <td>${item.romaji}</td>
        <td>${item.section}</td>
        <td>
          <button onclick="editVocab(${item.id})"><i class="fas fa-edit" style="color: #007bff; cursor: pointer;"></i></button>
          <button onclick="confirmDelete(${item.id})"><i class="fas fa-trash-alt" style="color: red; cursor: pointer;"></i></button>
        </td>
      </tr>
    `;
  }

  function displayVocabs() {
    const data = filteredList || vocabList;
    totalPages = Math.ceil(data.length / totalPerPage) || 1;

    const pageData = data.slice((currentPage - 1) * totalPerPage, currentPage * totalPerPage);
    tbody.innerHTML = pageData.map((item, idx) => renderRow(item, idx)).join("");

    renderPagination();
    populateSectionFilter();
  }

  function renderPagination() {
    btnPages.innerHTML = "";

    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage <= 3) endPage = Math.min(5, totalPages);
    if (currentPage >= totalPages - 2) startPage = Math.max(totalPages - 4, 1);

    for (let i = startPage; i <= endPage; i++) {
      const btn = document.createElement("button");
      btn.textContent = i;
      btn.className = i === currentPage ? "btn-page active" : "btn-page";
      btn.addEventListener("click", () => {
        currentPage = i;
        displayVocabs();
      });
      btnPages.appendChild(btn);
    }

    btnPrev.disabled = currentPage === 1;
    btnNext.disabled = currentPage === totalPages;
  }

  btnPrev.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      displayVocabs();
    }
  });

  btnNext.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage++;
      displayVocabs();
    }
  });

  inputSearch.addEventListener("input", filterData);
  sectionFilter.addEventListener("change", filterData);

  function filterData() {
    const keyword = inputSearch.value.trim().toLowerCase();
    const section = sectionFilter.value;

    filteredList = vocabList.filter((vocab) => {
      const matchesKeyword =
        vocab.jp.toLowerCase().includes(keyword) ||
        vocab.meaning.toLowerCase().includes(keyword) ||
        vocab.romaji.toLowerCase().includes(keyword);
      const matchesSection = section === "" || vocab.section === section;
      return matchesKeyword && matchesSection;
    });

    currentPage = 1;
    displayVocabs();
  }

  btnAdd.addEventListener("click", () => {
    overlayAdd.style.display = "flex";
    addForm.reset();
    newSectionAdd.value = "";
  });

  btnCancelAdd.addEventListener("click", () => {
    overlayAdd.style.display = "none";
  });

  btnCancelEdit.addEventListener("click", () => {
    overlayEdit.style.display = "none";
  });

  addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const jp = document.getElementById("VocabularyWord").value.trim();
    const meaning = document.getElementById("VocabularyMeaning").value.trim();
    const romaji = document.getElementById("VocabularyRomaji").value.trim();
    const section = newSectionAdd.value.trim() || sectionSelectAdd.value;

    if (!jp || !meaning || !romaji || !section) return;

    const id = vocabList.length ? Math.max(...vocabList.map(v => v.id)) + 1 : 1;
    vocabList.push({ id, jp, meaning, romaji, section });
    localStorage.setItem("vocabularies", JSON.stringify(vocabList));

    overlayAdd.style.display = "none";
    filteredList = null;
    currentPage = Math.ceil(vocabList.length / totalPerPage);
    displayVocabs();
  });

  editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const jp = document.getElementById("editName").value.trim();
    const meaning = document.getElementById("editMeaning").value.trim();
    const romaji = document.getElementById("editRomaji").value.trim();
    const section = newSectionEdit.value.trim() || sectionSelectEdit.value;

    if (!jp || !meaning || !romaji || !section) return;

    const index = vocabList.findIndex(v => v.id === editIndex);
    if (index !== -1) {
      vocabList[index] = { id: editIndex, jp, meaning, romaji, section };
      localStorage.setItem("vocabularies", JSON.stringify(vocabList));
      overlayEdit.style.display = "none";
      displayVocabs();
    }
  });

  window.editVocab = function (id) {
    const vocab = vocabList.find(v => v.id === id);
    if (!vocab) return;

    editIndex = id;
    document.getElementById("editName").value = vocab.jp;
    document.getElementById("editMeaning").value = vocab.meaning;
    document.getElementById("editRomaji").value = vocab.romaji;
    sectionSelectEdit.value = vocab.section;
    newSectionEdit.value = "";

    overlayEdit.style.display = "flex";
  };

  window.confirmDelete = function (id) {
    Swal.fire({
      title: "Bạn có chắc chắn muốn xóa?",
      text: "Thao tác này sẽ xóa vĩnh viễn từ vựng.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (result.isConfirmed) {
        vocabList = vocabList.filter((v) => v.id !== id);
        localStorage.setItem("vocabularies", JSON.stringify(vocabList));
        displayVocabs();
      }
    });
  };

  displayVocabs(); // Initial load
});
