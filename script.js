let recognition;
let isVoiceActive = false;
let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];

function init() {
    loadChatHistory();
    if ('webkitSpeechRecognition' in window) {
        recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            document.getElementById('user-input').value = transcript;
            sendMessage();
        };
    }
}

function sendMessage() {
    const input = document.getElementById("user-input");
    let message = input.value.trim();
    
    if (message === "") return;

    addMessage("user", message);
    input.value = "";
    saveChatHistory('user', message);

    // Show typing indicator
    const typingIndicator = document.getElementById("typing-indicator");
    typingIndicator.style.display = "block";

    // API call to backend
    fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message })
    })
    .then(response => response.json())
    .then(data => {
        typingIndicator.style.display = "none";
        addMessage("bot", data.response);
        saveChatHistory('bot', data.response);
    })
    .catch(error => {
        typingIndicator.style.display = "none";
        console.error('Error:', error);
        addMessage("bot", "Sorry, server is down. Using fallback.");
        const fallback = getFallbackResponse(message);
        setTimeout(() => addMessage("bot", fallback), 500);
        saveChatHistory('bot', fallback);
    });
}

function addMessage(sender, text) {
    const chatBox = document.getElementById("chat-box");
    const msg = document.createElement("div");
    msg.className = `message ${sender}`;
    msg.innerText = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getFallbackResponse(input) {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes("hello") || lowerInput.includes("hi")) return "Hello! 👋";
    if (lowerInput.includes("how are you")) return "I am doing great!";
    if (lowerInput.includes("name")) return "I am Chatbot6!";
    if (lowerInput.includes("time")) return new Date().toLocaleTimeString();
    if (lowerInput.includes("joke")) return "Why do programmers hate bugs? Because they can't 'debug' life 😂";
    return "Sorry, I don't understand.";
}

function clearChat() {
    const chatBox = document.getElementById("chat-box");
    chatBox.innerHTML = "";
    chatHistory = [];
    localStorage.removeItem('chatHistory');
}

function toggleDarkMode() {
    document.body.classList.toggle('light');
    document.body.classList.toggle('dark');
}

function toggleVoice() {
    if (isVoiceActive) {
        recognition.stop();
        isVoiceActive = false;
        document.getElementById('voice-btn').textContent = '🎤';
    } else {
        recognition.start();
        isVoiceActive = true;
        document.getElementById('voice-btn').textContent = '⏹️';
    }
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function saveChatHistory(sender, text) {
    chatHistory.push({ sender, text });
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
}

function loadChatHistory() {
    chatHistory.forEach(msg => addMessage(msg.sender, msg.text));
}

window.onload = init;
