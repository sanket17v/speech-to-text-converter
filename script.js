// Check browser support
if (!("webkitSpeechRecognition" in window)) {
    alert("Your browser doesn't support Speech Recognition. Try Chrome!");
} else {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-IN"; // default language

    const startStopBtn = document.getElementById("startStopBtn");
    const output = document.getElementById("output");
    const copyBtn = document.getElementById("copyBtn");
    const clearBtn = document.getElementById("clearBtn");

    let listening = false;

    // 🎙️ Start or stop listening
    startStopBtn.onclick = () => {
        if (!listening) {
            recognition.start();
            listening = true;
            startStopBtn.textContent = "🛑 Stop Listening";
            startStopBtn.classList.add("listening");
        } else {
            recognition.stop();
            listening = false;
            startStopBtn.textContent = "🎙️ Start Listening";
            startStopBtn.classList.remove("listening");
        }
    };

    // 📝 When user speaks
    recognition.onresult = (event) => {
        let text = "";
        for (let i = 0; i < event.results.length; i++) {
            text += event.results[i][0].transcript;
        }
        output.innerHTML = `<p>${text}</p>`;
    };

    // 📋 Copy text
    copyBtn.onclick = () => {
        const text = output.innerText;
        if (!text || text === "Your speech will appear here...") {
            alert("No text to copy!");
            return;
        }
        navigator.clipboard.writeText(text);
        alert("Text copied!");
    };

    // 🧹 Clear text
    clearBtn.onclick = () => {
        output.innerHTML = "<p>Your speech will appear here...</p>";
    };
}
