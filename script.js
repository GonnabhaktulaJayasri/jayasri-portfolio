(function () {
    document.getElementById("year").textContent = new Date().getFullYear();

    var cards = document.querySelectorAll(".card");
    document.querySelectorAll(".filters button").forEach(function (b) {
        b.addEventListener("click", function () {
            document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
            var f = b.dataset.f;
            cards.forEach(function (c) { c.hidden = f !== "all" && c.dataset.cat.split(" ").indexOf(f) < 0; });
        });
    });

    var speech = document.getElementById("speech");
    var report = document.getElementById("report");
    var parts = report.querySelectorAll("dt, dd");
    var text = "chest x-ray, no acute findings, heart size is normal, no acute abnormality";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        speech.textContent = text; speech.classList.add("done"); return;
    }
    document.documentElement.classList.add("js");
    var i = 0;
    (function type() {
        if (i <= text.length) { speech.textContent = text.slice(0, i++); setTimeout(type, 38); return; }
        speech.classList.add("done");
        report.classList.add("scan");
        var n = 0;
        (function reveal() { if (n < parts.length) { parts[n++].classList.add("show"); setTimeout(reveal, 300); } })();
    })();
})();