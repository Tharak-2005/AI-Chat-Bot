// Configuration - GET YOUR FREE API KEY from: https://makersuite.google.com/app/apikey
const API_KEY = 'YOUR_GOOGLE_GEMINI_API_KEY_HERE'; // Replace with your key
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

// DOM Elements
const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearBtn');
const responseTimeSpan = document.getElementById('responseTime');
const featureBtns = document.querySelectorAll('.feature-btn');

// Add message to chat
function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'avatar';
    avatarDiv.textContent = isUser ? '👤' : '🤖';
    
    const textDiv = document.createElement('div');
    textDiv.className = 'text';
    textDiv.textContent = text;
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(textDiv);
    chatBox.appendChild(messageDiv);
    
    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
    
    // Add typing indicator for bot messages
    if (!isUser) {
        return messageDiv;
    }
}

// Show typing indicator
function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'message bot';
    indicator.id = 'typingIndicator';
    
    indicator.innerHTML = `
        <div class="avatar">🤖</div>
        <div class="text typing">
            <span class="dot"></span>
            <span class="dot"></span>
            <span class="dot"></span>
        </div>
    `;
    
    chatBox.appendChild(indicator);
    chatBox.scrollTop = chatBox.scrollHeight;
    return indicator;
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Get AI response using Google Gemini API
async function getAIResponse(userMessage) {
    const startTime = Date.now();
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: userMessage
                    }]
                }]
            })
        });
        
        const data = await response.json();
        
        if (data.candidates && data.candidates[0]) {
            const endTime = Date.now();
            const timeTaken = (endTime - startTime) / 1000;
            responseTimeSpan.textContent = `Response time: ${timeTaken.toFixed(2)}s`;
            
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('No response from AI');
        }
    } catch (error) {
        console.error('Error:', error);
        return "I apologize, but I'm having trouble connecting right now. Please check your API key or try again later.";
    }
}

// Handle user message
async function handleUserMessage() {
    const message = userInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, true);
    userInput.value = '';
    
    // Show typing indicator
    const indicator = showTypingIndicator();
    
    // Get AI response
    const aiResponse = await getAIResponse(message);
    
    // Remove typing indicator and add AI response
    removeTypingIndicator();
    addMessage(aiResponse, false);
}

// Event Listeners
sendBtn.addEventListener('click', handleUserMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleUserMessage();
    }
});

clearBtn.addEventListener('click', () => {
    chatBox.innerHTML = `
        <div class="message bot">
            <div class="avatar">🤖</div>
            <div class="text">Hello! I'm your AI assistant. How can I help you today?</div>
        </div>
    `;
    responseTimeSpan.textContent = 'Response time: --';
});

// Feature buttons
featureBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        userInput.value = btn.getAttribute('data-prompt');
        handleUserMessage();
    });
});

// Initialize with welcome message
window.onload = () => {
    console.log('AI Chatbot loaded successfully!');
    console.log('Get your FREE Google Gemini API key from: https://makersuite.google.com/app/apikey');
};