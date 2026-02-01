function mainpage() {
    window.location.href = "../html/mainpage.html";
}

function createTable() {
    let fileInput = document.getElementById("URL");
    if (fileInput.files.length > 0) {
        let file = fileInput.files[0];
        let reader = new FileReader();
        reader.onload = function (e) {
            localStorage.setItem("uploadedFile", e.target.result);
            window.location.href = "../html/first.html";
        };
        reader.readAsText(file);
    }
}














let popup = document.querySelector(".create");
let container = document.querySelector(".container-2");
let table = document.getElementById("table");
let sortby = document.querySelector(".sort-by");
let buttons = document.querySelector(".d-button");
let json;
let sortCount = 1;
let btnCount = 1;



















function show() {
    popup.classList.remove("hide");
    popup.classList.add("show");
    container.classList.add("blur");
}

function hide() {
    popup.classList.remove("show");
    popup.classList.add("hide");
    container.classList.remove("blur");
}

function refresh() {
    const data = localStorage.getItem("uploadedFile");
    if (!data) return;
    try {
        json = JSON.parse(data);
        renderTable();
    } catch (e) {
        console.error("Invalid JSON file");
    }
}















function sort() {
    buttons.style.display = "none";
    sortby.style.display = sortCount % 2 === 0 ? "none" : "block";
    sortCount++;
}
function download() {
    sortby.style.opacity = "0";
    buttons.style.display = btnCount % 2 === 0 ? "none" : "block";
    btnCount++;
}

function hidee() {
    buttons.style.display = btnCount % 2 === 0 ? "none" : "block";
    btnCount++;
}
















function sortBy(val) {
    if (!json) return;
    if (val === "A-Z") {
        json.sort((a, b) => (a.firstName || a.name || "").localeCompare(b.firstName || b.name || ""));
    } else if (val === "Z-A") {
        json.sort((a, b) => (b.firstName || b.name || "").localeCompare(a.firstName || a.name || ""));
    }
    renderTable();
}

function renderTable() {
    if (!json || json.length === 0) return;
    table.innerHTML = "";
    const keys = Object.keys(json[0] || {});

    const headRow = document.createElement("div");
    headRow.className = "row filter-row headd";
    let headHtml = "";
    keys.forEach(() => {
        headHtml += `<div><select class="filter-select" id="input1">
      <option value="">--No filter--</option>
      <option value="contains">Contains</option>
      <option value="not_contain">Does not contain</option>
      <option value="starts_with">Starts with</option>
      <option value="ends_with">Ends with</option>
      <option value="is">Is</option>
      <option value="is_not">Is not</option>
      <option value="in">In</option>
      <option value="not_in">Not in</option>
    </select></div>`;
    });
    headRow.innerHTML = headHtml;
    table.appendChild(headRow);

    const filterRow = document.createElement("div");
    filterRow.className = "row filter-row";
    let filterHtml = `<div class="no"><i class="fa-solid fa-filter" id="icon-3"></i></div>`;
    keys.forEach(() => {
        filterHtml += `<div><input type="text" oninput="applyFilter()" class="filter-input" id="input"></div>`;
    });
    filterRow.innerHTML = filterHtml;
    table.appendChild(filterRow);

    const headerRow = document.createElement("div");
    headerRow.className = "row-1";
    let headerHtml = `<div id="heading">S.NO</div>`;
    keys.forEach(k => headerHtml += `<div class="head">${k}</div>`);
    for (let a = 0; a < 10 + keys.length; a++) headerHtml += `<div class="head"></div>`;
    headerRow.innerHTML = headerHtml;
    table.appendChild(headerRow);





    json.forEach((item, i) => {
        const row = document.createElement("div");
        row.className = "row";
        let html = `<div class="no">${i + 1}</div>`;
        keys.forEach(k => html += `<div>${item[k] !== undefined ? item[k] : ""}</div>`);
        for (let k = 0; k < 10 + keys.length; k++) html += `<div></div>`;
        row.innerHTML = html;
        table.appendChild(row);
    });



    const total = json.length;
    for (let i = 0; i < total; i++) {
        const row = document.createElement("div");
        row.className = "row";
        let html = `<div class="no">${json.length + i + 1}</div>`;
        for (let j = 0; j < 20 + keys.length; j++) html += `<div></div>`;
        row.innerHTML = html;
        table.appendChild(row);
    }
}













function search() {
    const val = document.querySelector(".search-bar input").value.toLowerCase();
    const rows = document.querySelectorAll(".row");
    rows.forEach(r => {
        if (r.className.includes("row-1") || r.className.includes("filter-row")) return;
        const cells = Array.from(r.children).map(c => c.textContent.toLowerCase());
        const show = cells.some(c => c.includes(val)) || val === "";
        r.style.display = show ? "flex" : "none";
    });
}

















function applyFilter() {
    let inputs = document.querySelectorAll(".filter-input");
    let selects = document.querySelectorAll(".filter-select");
    let rows = document.querySelectorAll(".row");

    rows.forEach(row => {
        if (row.classList.contains("row-1") || row.classList.contains("filter-row")) return;
        let show = true;

        inputs.forEach((input, index) => {
            let value = input.value.toLowerCase();
            let type = selects[index].value;
            let cell = row.children[index + 1];
            let text = cell.textContent.toLowerCase();

            if (type === "contains" && value && !text.includes(value)) show = false;
            if (type === "not_contain" && value && text.includes(value)) show = false;
            if (type === "starts_with" && value && !text.startsWith(value)) show = false;
            if (type === "ends_with" && value && !text.endsWith(value)) show = false;
            if (type === "is" && value && text !== value) show = false;
            if (type === "is_not" && value && text === value) show = false;
            if (type === "in" && value) {
                let values = value.split(",").map(v => v.trim());
                if (!values.includes(text)) show = false;
            }
            if (type === "not_in" && value) {
                let values = value.split(",").map(v => v.trim());
                if (values.includes(text)) show = false;
            }
        });
        row.style.display = show ? "flex" : "none";
    });
}










function toggleFilter() {
    const filters = document.querySelectorAll(".filter-row");
    filters.forEach(f => f.style.display = f.style.display === "none" ? "flex" : "none");
}

















function downloadText() {
    let rows = document.querySelectorAll("#table .row");
    if (rows.length === 0) return;
    let data = "";
    let colCount = rows[0].children.length;
    let widths = Array(colCount).fill(0);

    rows.forEach(row => {
        if (row.classList.contains("filter-row")) return;
        Array.from(row.children).forEach((cell, i) => {
            widths[i] = Math.max(widths[i], cell.textContent.trim().length);
        });
    });

    rows.forEach(row => {
        if (row.classList.contains("filter-row")) return;
        let line = "";
        Array.from(row.children).forEach((cell, i) => {
            let text = cell.textContent.trim();
            line += text.padEnd(widths[i] + 4, " ");
        });
        data += line + "\n";
    });

    let blob = new Blob([data], { type: "text/plain" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "table.txt";
    link.click();
}







function downloadPDF() {
    let rows = document.querySelectorAll("#table .row");
    if (rows.length === 0) return;
    rows = Array.from(rows).slice(0, json.length + 1);
    let data = "";
    let colCount = rows[0].children.length;
    let widths = Array(colCount).fill(0);

    rows.forEach(row => {
        if (row.classList.contains("filter-row")) return;
        Array.from(row.children).forEach((cell, i) => {
            widths[i] = Math.max(widths[i], cell.textContent.trim().length);
        });
    });

    rows.forEach(row => {
        if (row.classList.contains("filter-row")) return;
        let line = "";
        Array.from(row.children).forEach((cell, i) => {
            let text = cell.textContent.trim();
            line += text.padEnd(widths[i] + 4, " ");
        });
        data += line + "\n";
    });

    let win = window.open("", "", "height=700,width=900");
    win.document.write("<pre>" + data + "</pre>");
    win.document.close();
    win.print();
}

refresh();
