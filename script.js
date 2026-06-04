// Global state
let isSimple = true;

// Elements
const simpleBtn = document.getElementById("simpleBtn");
const compoundBtn = document.getElementById("compoundBtn");
const title = document.getElementById("title");
const compoundType = document.getElementById("compoundType");

// Simple button click
simpleBtn.onclick = () => {
    isSimple = true;
    title.innerText = "Simple Interest";
    simpleBtn.classList.add("active");
    compoundBtn.classList.remove("active");
    compoundType.classList.add("hide");
};

// Compound button click
compoundBtn.onclick = () => {
    isSimple = false;
    title.innerText = "Compound Interest";
    compoundBtn.classList.add("active");
    simpleBtn.classList.remove("active");
    compoundType.classList.remove("hide");
};

function calculate() {
    const P = parseFloat(document.getElementById("principal").value) || 0;
    const R = parseFloat(document.getElementById("rate").value) || 0;
    const Y = parseFloat(document.getElementById("years").value) || 0;
    const M = parseFloat(document.getElementById("months").value) || 0;

    const interestType = document.getElementById("interestType").value;

    let time, rate, interest = 0, total = 0;

    if (interestType === "annual") {
        time = Y + M / 12;
        rate = R / 100;
    } else {
        time = Y * 12 + M;
        rate = R / 100;
    }

    // Simple Interest
    if (isSimple) {
        interest = P * rate * time;
        total = P + interest;
    }
    // Compound Interest
    else {
        const n = interestType === "annual"
            ? parseInt(compoundType.value)
            : 1;

        total = P * Math.pow(1 + rate / n, n * time);
        interest = total - P;
    }

    document.getElementById("pOut").innerText = P.toFixed(2);
    document.getElementById("iOut").innerText = interest.toFixed(2);
    document.getElementById("tOut").innerText = total.toFixed(2);
}
