// Load footer.html
fetch("../../flow1/html_flow1/footer.html")
    .then(response => response.text())
    .then(data => {
        const footer = document.getElementById("footer");
        if (footer) footer.innerHTML = data;
    })
    .catch(error => console.error("Lỗi khi tải footer:", error));