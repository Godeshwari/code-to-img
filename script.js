// =============================
// Get Elements
// =============================

const editor = document.getElementById("editor");
const preview = document.querySelector("#preview code");

const fileName = document.getElementById("filename");
const previewFileName = document.getElementById("previewFileName");

const fontSize = document.getElementById("fontSize");
const padding = document.getElementById("padding");
const radius = document.getElementById("radius");
const shadow = document.getElementById("shadow");

const bg1 = document.getElementById("bg1");
const bg2 = document.getElementById("bg2");

const previewBg = document.querySelector(".preview-background");
const codeCard = document.getElementById("codeCard");

const exportBtn = document.querySelector(".export-btn");
const themeBtn = document.querySelector(".theme-btn");

const windowButtons = document.querySelectorAll(".window-buttons button");

// =============================
// Live Code Preview
// =============================

function updatePreview() {
    preview.textContent = editor.value;
}

editor.addEventListener("input", updatePreview);

// Initial Preview
updatePreview();

// =============================
// File Name
// =============================

fileName.addEventListener("input", () => {
    previewFileName.textContent = fileName.value || "script.js";
});

// =============================
// Font Size
// =============================

fontSize.addEventListener("input", () => {

    preview.style.fontSize = fontSize.value + "px";

});

// =============================
// Padding
// =============================

padding.addEventListener("input", () => {

    preview.style.padding = padding.value + "px";

});

// =============================
// Border Radius
// =============================

radius.addEventListener("input", () => {

    codeCard.style.borderRadius = radius.value + "px";

});

// =============================
// Shadow
// =============================

shadow.addEventListener("input", () => {

    codeCard.style.boxShadow =
        `0 20px ${shadow.value}px rgba(0,0,0,.45)`;

});

// =============================
// Background Gradient
// =============================

function updateBackground() {

    previewBg.style.background =
        `linear-gradient(135deg,
        ${bg1.value},
        ${bg2.value})`;

}

bg1.addEventListener("input", updateBackground);
bg2.addEventListener("input", updateBackground);

// Initial Gradient
updateBackground();

// =============================
// Window Buttons
// =============================

windowButtons.forEach(button => {

    button.addEventListener("click", () => {

        windowButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

    });

});

// =============================
// Dark / Light Mode
// =============================

let dark = true;

themeBtn.addEventListener("click", () => {

    if (dark) {

        document.body.style.background = "#EEF2FF";

        document.body.style.color = "#111";

        document.querySelector("header").style.background = "#ffffff";

        document.querySelector(".sidebar").style.background = "#ffffff";

        document.querySelectorAll(".card").forEach(card => {

            card.style.background = "#F8FAFC";
            card.style.color = "#111";

        });

        codeCard.style.background = "#ffffff";

        preview.parentElement.style.background = "#ffffff";

        preview.style.color = "#111";

        dark = false;

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }

    else {

        location.reload();

    }

});

// =============================
// Export PNG
// =============================

exportBtn.addEventListener("click", () => {

    if (typeof html2canvas === "undefined") {

        alert("Please include html2canvas library.");

        return;

    }

    html2canvas(codeCard, {

        backgroundColor: null,
        scale: 3

    }).then(canvas => {

        const link = document.createElement("a");

        link.download = "code-image.png";

        link.href = canvas.toDataURL();

        link.click();

    });

});

// =============================
// Keyboard Shortcut
// Ctrl + S = Export
// =============================

document.addEventListener("keydown", e => {

    if (e.ctrlKey && e.key === "s") {

        e.preventDefault();

        exportBtn.click();

    }

});