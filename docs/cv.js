const interrupteurMode = document.querySelector("#interrupteur-mode");

if (interrupteurMode) {
    const textesMode = document.querySelectorAll("[data-serieux][data-gamifie]");

    function appliquerModeCv() {
        const mode = interrupteurMode.checked ? "gamifie" : "serieux";
        document.body.dataset.mode = mode;

        textesMode.forEach((element) => {
            element.textContent = element.dataset[mode];
        });
    }

    interrupteurMode.addEventListener("change", appliquerModeCv);
}
