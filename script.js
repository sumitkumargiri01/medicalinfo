// DOM Elements
const startChatBtn = document.getElementById('startChat');
const startChatBtn2 = document.getElementById('startChat2');
const chatModal = document.getElementById('chatModal');
const closeBtn = document.querySelector('.close');
const sendMessageBtn = document.getElementById('sendMessage');
const messageInput = document.getElementById('messageInput');
const chatMessages = document.getElementById('chatMessages');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Open chat modal
startChatBtn.addEventListener('click', () => {
    chatModal.style.display = 'block';
    messageInput.focus();
});

startChatBtn2.addEventListener('click', () => {
    chatModal.style.display = 'block';
    messageInput.focus();
});

// Close chat modal
closeBtn.addEventListener('click', () => {
    chatModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === chatModal) {
        chatModal.style.display = 'none';
    }
});

// Send message function
function sendMessage() {
    const message = messageInput.value.trim();
    if (message === '') return;
    
    // Add user message to chat
    addMessage(message, 'user');
    
    // Clear input
    messageInput.value = '';
    
    // Simulate bot response after a delay
    setTimeout(() => {
        const botResponse = generateBotResponse(message);
        addMessage(botResponse, 'bot');
    }, 1000);
}

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`);
    
    const messageContent = document.createElement('div');
    messageContent.classList.add('message-content');
    messageContent.innerHTML = `<p>${text}</p>`;
    
    const messageTime = document.createElement('div');
    messageTime.classList.add('message-time');
    messageTime.textContent = getCurrentTime();
    
    messageDiv.appendChild(messageContent);
    messageDiv.appendChild(messageTime);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Get current time
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Generate bot response (simplified for demo)
function generateBotResponse(userMessage) {
    const lowerCaseMessage = userMessage.toLowerCase();
    
    // Simple keyword-based responses
    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
        return "Hello! I'm HealthAware AI, your virtual health assistant. How can I help you today?";
    } else if (lowerCaseMessage.includes('covid') || lowerCaseMessage.includes('coronavirus')) {
        return "COVID-19 is a respiratory illness caused by the SARS-CoV-2 virus. Common symptoms include fever, cough, and difficulty breathing. Prevention measures include vaccination, wearing masks, hand hygiene, and social distancing. Is there something specific about COVID-19 you'd like to know?";
    } else if (lowerCaseMessage.includes('flu') || lowerCaseMessage.includes('influenza')) {
        return "Influenza (flu) is a contagious respiratory illness caused by influenza viruses. Symptoms include fever, cough, sore throat, body aches, and fatigue. Annual vaccination is the best way to prevent the flu. Would you like more information about flu prevention or treatment?";
    } else if (lowerCaseMessage.includes('diabetes')) {
        return "Diabetes is a chronic disease that affects how your body turns food into energy. There are three main types: Type 1, Type 2, and gestational diabetes. Common symptoms include increased thirst, frequent urination, and unexplained weight loss. Management typically involves lifestyle changes and medication. What would you like to know about diabetes?";
    } else if (lowerCaseMessage.includes('heart') || lowerCaseMessage.includes('cardiovascular')) {
        return "Heart disease refers to several types of heart conditions, with coronary artery disease being the most common. Risk factors include high blood pressure, high cholesterol, smoking, and diabetes. Prevention involves a healthy diet, regular exercise, and avoiding tobacco. Would you like more specific information about heart disease?";
    } else if (lowerCaseMessage.includes('mental health') || lowerCaseMessage.includes('depression') || lowerCaseMessage.includes('anxiety')) {
        return "Mental health is important for overall well-being. Conditions like depression and anxiety are common and treatable. Symptoms of depression include persistent sadness and loss of interest, while anxiety involves excessive worry and fear. Treatment options include therapy, medication, and lifestyle changes. Remember, I'm an AI and not a substitute for professional medical advice.";
    } else if (lowerCaseMessage.includes('symptom')) {
        return "I understand you're asking about symptoms. To provide helpful information, could you specify which disease or condition you're concerned about? Please note that I cannot provide medical diagnoses, and you should consult a healthcare professional for personal medical advice.";
    } else if (lowerCaseMessage.includes('prevention') || lowerCaseMessage.includes('prevent')) {
        return "Prevention is key to maintaining good health! General preventive measures include regular handwashing, staying up-to-date on vaccinations, eating a balanced diet, getting regular physical activity, avoiding tobacco and excessive alcohol, and getting regular health check-ups. Is there a specific disease you'd like to learn about preventing?";
    } else if (lowerCaseMessage.includes('treatment') || lowerCaseMessage.includes('treat')) {
        return "Treatment options vary depending on the specific condition. They may include medications, lifestyle changes, therapy, or medical procedures. It's important to consult with healthcare professionals for personalized treatment plans. Could you specify which condition you're interested in learning about?";
    } else if (lowerCaseMessage.includes('thank')) {
        return "You're welcome! I'm happy to help with any health information you need. Is there anything else you'd like to know about diseases, symptoms, prevention, or general health?";
    } else if (lowerCaseMessage.includes('help')) {
        return "I'm here to help! You can ask me about various diseases, their symptoms, prevention methods, and general health information. For example, you could ask 'What are the symptoms of COVID-19?' or 'How can I prevent heart disease?' What would you like to know?";
    } else {
        return "I'm HealthAware AI, your virtual health assistant. I can provide information about various diseases, symptoms, prevention methods, and general health topics. Could you please be more specific about what health information you're looking for? Remember, I'm not a substitute for professional medical advice.";
    }
}

// Event listeners for sending messages
sendMessageBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Tab functionality
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});