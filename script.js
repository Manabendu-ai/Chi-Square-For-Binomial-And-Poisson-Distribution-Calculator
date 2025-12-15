class ComputeKai {
    constructor(Xi, ObsFreq) {
        this.Xi = Xi;
        this.ObsFreq = ObsFreq;
        this.ef = [];
    }

    kaiSq() {
        let sum = 0;
        for (let i = 0; i < this.Xi; i++) {
            sum += ((this.ObsFreq[i] - this.ef[i]) ** 2) / this.ef[i];
        }
        return Number(sum.toFixed(4));
    }
}

class Binomial extends ComputeKai {
    constructor(Xi, ObsFreq, n, p, q, trials) {
        super(Xi, ObsFreq);
        this.n = n-1;      
        this.p = p;
        this.q = q;
        this.trials = trials; 
    }

    factorial(n) {
        return n <= 1 ? 1 : n * this.factorial(n - 1);
    }

    comb(n, r) {
        return this.factorial(n) / (this.factorial(r) * this.factorial(n - r));
    }

    computeEF() {
        this.ef = [];
        for (let i = 0; i < this.Xi; i++) {
            let px = this.trials * this.comb(this.n, i) * (this.p ** i) * (this.q ** (this.n - i));
            this.ef.push(Number(px.toFixed(4)));
        }
    }

    computeKaiSq() {
        this.computeEF();
        return { ef: this.ef, chiSq: this.kaiSq() };
    }
}


class PoissonDistribution extends ComputeKai {
    constructor(Xi, ObsFreq, trials) {
        super(Xi, ObsFreq);
        this.M = 0;
        this.trials = (trials === null || isNaN(trials)) ? this.sumF() : trials;
    }

    factorial(n) {
        return n <= 1 ? 1 : n * this.factorial(n - 1);
    }

    sumF() {
        return this.ObsFreq.reduce((a, b) => a + b, 0);
    }

    sumFX() {
        return this.ObsFreq.reduce((sum, freq, i) => sum + i * freq, 0);
    }

    computeM() {
        this.M = this.sumFX() / this.sumF();
    }

    computeEF() {
        this.computeM();
        this.ef = [];

        for (let i = 0; i < this.Xi; i++) {
            let px = (this.trials * Math.exp(-this.M) * (this.M ** i)) / this.factorial(i);
            this.ef.push(Number(px.toFixed(4)));
        }

        // Fix rounding mismatch
        let efSum = this.ef.reduce((a, b) => a + b, 0);
        let obsSum = this.sumF();
        let diff = obsSum - efSum;

        if (Math.abs(diff) > 1e-6) {
            this.ef[0] += diff / 2;
            this.ef[this.Xi - 1] += diff / 2;
        }
    }

    computeKaiSq() {
        this.computeEF();
        return { ef: this.ef, chiSq: this.kaiSq() };
    }
}

/*****************************************
 *  UI LOGIC
 *****************************************/

// Grab elements
const selectBox = document.getElementById("dist");
const binForm = document.getElementById("binForm");
const poiForm = document.getElementById("poiForm");
const binSection = document.getElementById("binomial");
const poiSection = document.getElementById("poisson");
const resultBox = document.getElementById("resultBox");
const resText = document.getElementById("res-text");

// Initial state
binSection.style.display = "none";
poiSection.style.display = "none";
resultBox.style.display = "none";

// Dropdown change – show/hide sections
selectBox.addEventListener("change", () => {
    const val = selectBox.value;
    if (val === "binomial") {
        binSection.style.display = "flex";
        poiSection.style.display = "none";
        resultBox.style.display = "none";
    } else if (val === "poisson") {
        poiSection.style.display = "flex";
        binSection.style.display = "none";
        resultBox.style.display = "none";
    } else {
        binSection.style.display = "none";
        poiSection.style.display = "none";
        resultBox.style.display = "none";
    }
});

// Helper: parse comma-separated numbers
function parseNumberList(str) {
    return str
        .split(",")
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .map(Number);
}

/*****************************************
 *  HANDLE BINOMIAL SUBMIT
 *****************************************/
binForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const Xi = Number(document.getElementById("xi_b").value);
    const Ofi = parseNumberList(document.getElementById("Ofi_b").value);
    const trials = Number(document.getElementById("trials_b").value);
    const n = Number(document.getElementById("n_b").value);
    const p = Number(document.getElementById("p_b").value);
    const q = 1 - p;

    if (!Xi || Ofi.length !== Xi || isNaN(trials) || isNaN(n) || isNaN(p)) {
        alert("Please enter valid values. Make sure Observed Frequencies count = Xi.");
        return;
    }

    const bi = new Binomial(Xi, Ofi, n, p, q, trials);
    const result = bi.computeKaiSq().chiSq;

    resText.innerHTML = "Computed X<sup>2</sup> (Binomial): " + result;
    resultBox.style.display = "flex";
});

/*****************************************
 *  HANDLE POISSON SUBMIT
 *****************************************/
poiForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const Xi = Number(document.getElementById("xi_p").value);
    const Ofi = parseNumberList(document.getElementById("Ofi_p").value);
    const trialsInput = document.getElementById("trials_p").value.trim();
    const trials = trialsInput === "" ? null : Number(trialsInput);

    if (!Xi || Ofi.length !== Xi) {
        alert("Please enter valid values. Make sure Observed Frequencies count = Xi.");
        return;
    }

    const poi = new PoissonDistribution(Xi, Ofi, trials);
    const result = poi.computeKaiSq().chiSq;

    resText.innerHTML = "Computed X<sup>2</sup> (Poisson): " + result;
    resultBox.style.display = "flex";
});
