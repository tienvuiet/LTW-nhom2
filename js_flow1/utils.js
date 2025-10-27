// Load nav.html
fetch("../../flow1/html_flow1/nav.html")
    .then(response => response.text())
    .then(data => {
        const nav = document.getElementById("nav");
        if (nav) nav.innerHTML = data;
    })
    .catch(error => console.error("Lỗi khi tải nav:", error));

// Load footer.html
fetch("../../flow1/html_flow1/footer.html")
    .then(response => response.text())
    .then(data => {
        const footer = document.getElementById("footer");
        if (footer) footer.innerHTML = data;
    })
    .catch(error => console.error("Lỗi khi tải footer:", error));