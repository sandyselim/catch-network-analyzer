
const uploadButton = document.getElementById("uploadButton");
const browseButton = document.getElementById("browseButton");
const uploadSection = document.getElementById("uploadSection");
const pcapInput = document.getElementById("pcapInput");
const fileName = document.getElementById("fileName");

function openFilePicker() {
    pcapInput.click();
}

uploadButton.addEventListener("click", () => {
    uploadSection.scrollIntoView({
        behavior: "smooth"
    });

    openFilePicker();
});

browseButton.addEventListener("click", openFilePicker);

pcapInput.addEventListener("change", () => {

    const file = pcapInput.files[0];

    if (!file) {
        return;
    }

    const validExtension = /\.(pcap|pcapng)$/i.test(file.name);

    if (!validExtension) {
        fileName.textContent = "Please select a PCAP or PCAPNG file.";
        pcapInput.value = "";
        return;
    }

    fileName.textContent = `Selected file: ${file.name}`;

    console.log("Selected capture:", file.name);
});

console.log("CATCH initialized successfully.");
