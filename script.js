const fromText = document.querySelector(".from-text");
const toText = document.querySelector(".to-text");
const exchangeIcon = document.querySelector(".exchange");
const selectTag = document.querySelectorAll("select");
const icons = document.querySelectorAll(".row i");
const translateBtn = document.querySelector("button");

// countries.js lo unte ee block theesey
// Leka pote unchukondi
const countries = {
    "en": "English",
    "te": "Telugu",
    "hi": "Hindi",
    "ta": "Tamil"
};

selectTag.forEach((tag, id) => {
    for (let country_code in countries) {
        let selected = id == 0? country_code == "en"? "selected" : "" : country_code == "te"? "selected" : "";
        let option = `<option ${selected} value="${country_code}">${countries[country_code]}</option>`;
        tag.insertAdjacentHTML("beforeend", option);
    }
});

exchangeIcon.addEventListener("click", () => {
    let tempText = fromText.value;
    let tempLang = selectTag[0].value;
    fromText.value = toText.value;
    toText.value = tempText;
    selectTag[0].value = selectTag[1].value;
    selectTag[1].value = tempLang;
});

translateBtn.addEventListener("click", () => {
    let text = fromText.value.trim();
    if(!text) return;

    toText.value = ""; // First clear chey
    toText.setAttribute("placeholder", "Translating...");

    let translateFrom = selectTag[0].value;
    let translateTo = selectTag[1].value;
    let apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${translateFrom}|${translateTo}`;

    fetch(apiUrl)
  .then(res => res.json())
  .then(data => {
        toText.setAttribute("placeholder", "Translation");
        toText.value = data.responseData.translatedText;
    })
  .catch(error => {
        console.log(error); // Error console lo kanipistadi
        toText.setAttribute("placeholder", "Translation");
        toText.value = "API Error. Please try again later.";
    });
});

icons.forEach(icon => {
    icon.addEventListener("click", ({target}) => {
        if(target.id == "from-copy") {
            navigator.clipboard.writeText(fromText.value);
        } else if (target.id == "to-copy") {
            navigator.clipboard.writeText(toText.value);
        } else if (target.id == "from-volume") {
            let utterance = new SpeechSynthesisUtterance(fromText.value);
            utterance.lang = selectTag[0].value;
            speechSynthesis.speak(utterance);
        } else if (target.id == "to-volume") {
            let utterance = new SpeechSynthesisUtterance(toText.value);
            utterance.lang = selectTag[1].value;
            speechSynthesis.speak(utterance);
        }
    });
});