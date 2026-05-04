import rules from './Rules.js';


const messagesContainer = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

const defaultResponse = "Please contact our team for more details.";


function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'bot' ? 'bot-message' : 'user-message');
    messageDiv.textContent = text;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getBotResponse(input) {
    const lowerInput = input.toLowerCase();
    
    for (const rule of rules) {
        if (rule.keywords.some(keyword => lowerInput.includes(keyword))) {
            return rule.response;
        }
    }
    
    return defaultResponse;
}

function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    // user message
    addMessage(text, 'user');
    userInput.value = '';

    // set time out
    setTimeout(() => {
        const response = getBotResponse(text);
        addMessage(response, 'bot');
    }, 400);
}

sendBtn.addEventListener('click', handleSend);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSend();
    }
});

// welcome message
window.addEventListener('load', () => {
    setTimeout(() => {
        addMessage("Welcome! I'm your marketing assistant. Ask me about our services, pricing, offers, or contact details.", 'bot');
    }, 300);
});
