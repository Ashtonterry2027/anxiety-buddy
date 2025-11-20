document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatWindow = document.getElementById('chat-window');
    const journalList = document.getElementById('journal-list');

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const message = userInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        userInput.value = '';

        // Show typing indicator
        showTypingIndicator();

        try {
            // Simulate a small delay for realism (optional, but feels better)
            const delayPromise = new Promise(resolve => setTimeout(resolve, 600));

            const fetchPromise = fetch('/get_response', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message: message })
            });

            // Wait for both the fetch and the delay
            const [response] = await Promise.all([fetchPromise, delayPromise]);
            const data = await response.json();

            removeTypingIndicator();
            addMessage(data.response, 'bot');
        } catch (error) {
            console.error('Error:', error);
            removeTypingIndicator();
            addMessage("Sorry, I'm having trouble connecting right now.", 'bot');
        }
    });

    function showTypingIndicator() {
        // Remove existing if any (cleanup)
        removeTypingIndicator();

        const typingDiv = document.createElement('div');
        typingDiv.classList.add('typing-container');
        typingDiv.id = 'typing-indicator';

        const avatarDiv = document.createElement('div');
        avatarDiv.classList.add('avatar');
        avatarDiv.textContent = 'AB';
        avatarDiv.style.background = '#e0f7fa';
        avatarDiv.style.color = '#006064';

        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('typing-bubble');

        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.classList.add('typing-dot');
            bubbleDiv.appendChild(dot);
        }

        typingDiv.appendChild(avatarDiv);
        typingDiv.appendChild(bubbleDiv);
        chatWindow.appendChild(typingDiv);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const existing = document.getElementById('typing-indicator');
        if (existing) {
            existing.remove();
        }
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);

        const avatarDiv = document.createElement('div');
        avatarDiv.classList.add('avatar');
        avatarDiv.textContent = sender === 'bot' ? '🤖' : 'You';

        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('bubble');
        bubbleDiv.textContent = text;

        if (sender === 'bot') {
            messageDiv.appendChild(avatarDiv);
            messageDiv.appendChild(bubbleDiv);
        } else {
            messageDiv.appendChild(bubbleDiv);
            messageDiv.appendChild(avatarDiv);
        }

        chatWindow.appendChild(messageDiv);
        scrollToBottom();
    }

    function scrollToBottom() {
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    // Mood Tracker Logic
    const moodButtons = document.querySelectorAll('.mood-btn');
    moodButtons.forEach(btn => {
        btn.addEventListener('click', async () => {
            const mood = btn.dataset.mood;

            // Visual feedback
            btn.style.transform = 'scale(0.9)';
            setTimeout(() => btn.style.transform = '', 150);

            // Add a system message or user message indicating mood
            // Let's just have the bot respond to it directly for now

            try {
                const response = await fetch('/track_mood', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ mood: mood })
                });

                const data = await response.json();
                addMessage(data.response, 'bot');
            } catch (error) {
                console.error('Error tracking mood:', error);
            }
        });
    });

    // --- Tools & Modals Logic ---
    const breatheBtn = document.getElementById('breathe-btn');
    const journalBtn = document.getElementById('journal-btn');
    const breathingModal = document.getElementById('breathing-modal');
    const journalModal = document.getElementById('journal-modal');
    const closeButtons = document.querySelectorAll('.close-modal');

    // Breathing Elements
    const breathingCircle = document.querySelector('.breathing-circle');
    const breathingText = document.getElementById('breathing-text');
    let breathingInterval;

    // Journal Elements
    const saveJournalBtn = document.getElementById('save-journal-btn');
    const journalEntry = document.getElementById('journal-entry');

    // Open Modals
    breatheBtn.addEventListener('click', () => {
        breathingModal.classList.remove('hidden');
        startBreathing();
    });

    journalBtn.addEventListener('click', () => {
        journalModal.classList.remove('hidden');
    });

    // Close Modals
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            breathingModal.classList.add('hidden');
            journalModal.classList.add('hidden');
            stopBreathing();
        });
    });

    // Breathing Logic (4-4-4 Box Breathing)
    function startBreathing() {
        // Reset
        breathingCircle.className = 'breathing-circle';
        breathingText.textContent = 'Get Ready...';

        setTimeout(() => {
            runBreathCycle();
            breathingInterval = setInterval(runBreathCycle, 12000); // 4+4+4 = 12s cycle
        }, 1000);
    }

    function runBreathCycle() {
        // Inhale (4s)
        breathingText.textContent = 'Inhale...';
        breathingCircle.className = 'breathing-circle inhale';

        setTimeout(() => {
            // Hold (4s)
            breathingText.textContent = 'Hold...';
            breathingCircle.className = 'breathing-circle hold';

            setTimeout(() => {
                // Exhale (4s)
                breathingText.textContent = 'Exhale...';
                breathingCircle.className = 'breathing-circle exhale';
            }, 4000);
        }, 4000);
    }

    function stopBreathing() {
        clearInterval(breathingInterval);
        breathingCircle.className = 'breathing-circle';
        breathingText.textContent = 'Inhale';
    }

    // Journal Logic
    // Load journal history from server
    async function loadJournalHistory() {
        try {
            const resp = await fetch('/journal_entries');
            const entries = await resp.json();
            journalList.innerHTML = '';
            entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).forEach(e => {
                const li = document.createElement('li');
                const time = new Date(e.timestamp).toLocaleString();
                li.innerHTML = `${e.entry}<span class="timestamp">(${time})</span>`;
                journalList.appendChild(li);
            });
        } catch (err) {
            console.error('Failed to load journal entries', err);
        }
    }

    saveJournalBtn.addEventListener('click', async () => {
        const text = journalEntry.value.trim();
        if (!text) return;

        // Close modal & clear input
        journalModal.classList.add('hidden');
        journalEntry.value = '';

        // Show a quick toast (optional)
        const toast = document.createElement('div');
        toast.textContent = '📝 Entry saved!';
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.right = '20px';
        toast.style.background = 'var(--primary-color)';
        toast.style.color = '#fff';
        toast.style.padding = '8px 12px';
        toast.style.borderRadius = '8px';
        toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);

        try {
            await fetch('/save_journal', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ entry: text })
            });
            // Refresh history list
            loadJournalHistory();
        } catch (error) {
            console.error('Error saving journal entry', error);
        }
    });

    // Load history on page load
    loadJournalHistory();

});
