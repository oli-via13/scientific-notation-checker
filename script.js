// ===== CEK NOTASI ILMIAH =====
function checkScientific() {

    // ambil input dari user
    var input = document.getElementById("inputNumber").value;

    // ambil tempat hasil
    var result = document.getElementById("resultText");
    var convert = document.getElementById("convertText");

    // pola sederhana (cek ada "x 10^")
    var isScientific = input.includes("x 10^");

    // ===== JIKA NOTASI ILMIAH =====
    if (isScientific) {
        result.innerHTML = "YES ✔";
        result.className = "result yes";
        convert.innerHTML = "";
    } 
    // ===== JIKA BUKAN =====
    else {
        result.innerHTML = "NO ✖";
        result.className = "result no";

        // ubah ke angka
        var number = Number(input);

        // cek apakah angka valid
        if (!isNaN(number)) {

            // kalau angka 0
            if (number == 0) {
                convert.innerHTML = "Convert: 0 x 10^0";
            } 
            else {
                // cari pangkat
                var exponent = Math.floor(Math.log10(Math.abs(number)));

                // cari angka depan
                var mantissa = number / Math.pow(10, exponent);

                // bulatkan 3 angka
                mantissa = mantissa.toFixed(2);

                // tampilkan hasil
                convert.innerHTML = "Convert: " + mantissa + " x 10^" + exponent;
            }

        } else {
            convert.innerHTML = "Input tidak valid";
        }
    }
}

// ===== FILE (SAVE) =====
function saveFile() {

    var input = document.getElementById("inputNumber").value;
    var result = document.getElementById("resultText").innerText;
    var convert = document.getElementById("convertText").innerText;

    var text = "";
    text += "=== Scientific Notation Checker ===\n\n";
    text += "Input: " + input + "\n";
    text += "Result: " + result + "\n";

    if (convert != "") {
        text += convert + "\n";
    }

    // buat file
    var blob = new Blob([text], { type: "text/plain" });

    // buat link download
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "hasil.txt";
    a.click();
}

// ===== EDIT =====
function copyText() {
    var input = document.getElementById("inputNumber");
    input.select();
    document.execCommand("copy");
}

function pasteText() {
    navigator.clipboard.readText().then(function(text) {
        document.getElementById("inputNumber").value = text;
    });
}

// ===== CLEAR =====
function clearAll() {
    document.getElementById("inputNumber").value = "";
    document.getElementById("resultText").innerHTML = "";
    document.getElementById("convertText").innerHTML = "";
}

// ===== ABOUT =====
function showAbout() {
    alert("Scientific Notation Checker\nTugas Teori Bahasa dan Otomata\nNama: Olivia Leony Thobias\nNIM: 241011060044");
}