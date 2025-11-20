
from nltk.chat.util import Chat, reflections

pairs = [
    [
        r"hi|hello|hey|greetings",
        ["Hi there! I'm AnxietyBuddy. How are you feeling today?", "Hello! I'm here to listen. What's on your mind?"]
    ],
    [
        r"how are you",
        ["I'm just a bot, but I'm here for you! How are *you* doing?", "I'm ready to listen and help. How are you feeling?"]
    ],
    [
        r"(.*) name (.*)",
        ["I'm AnxietyBuddy, your virtual supportive companion."]
    ],
    [
        r"(.*) anxious|anxiety (.*)",
        ["I hear you. Anxiety can be really tough. Want to try a quick breathing exercise?", "It's okay to feel anxious. You are safe. Tell me more about what's making you feel this way."]
    ],
    [
        r"(.*) panic|panicking (.*)",
        ["Take a deep breath. You are safe. Try the 5-4-3-2-1 grounding technique: Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.", "I'm here with you. Focus on your breathing. Inhale for 4 seconds, hold for 7, exhale for 8."]
    ],
    [
        r"(.*) sad|depressed|down (.*)",
        ["I'm sorry you're feeling this way. It's okay not to be okay. Do you want to talk about it?", "Sending you virtual hugs. Remember, feelings are temporary. I'm here to listen."]
    ],
    [
        r"(.*) tired|sleep (.*)",
        ["Sleep is so important for mental health. Have you tried a wind-down routine?", "Racing thoughts can make sleep hard. Maybe try writing them down or listening to calming music."]
    ],
    [
        r"(.*) help (.*)",
        ["I'm here to support you. We can talk, or I can suggest some coping strategies. What do you need right now?", "You're not alone. If you're in immediate danger, please contact emergency services or a crisis hotline."]
    ],
    [
        r"quit|bye|exit",
        ["Take care of yourself! I'm always here if you need to chat.", "Goodbye for now. Remember to be kind to yourself."]
    ],
    [
    r"breathing|breath|box breathing",
    ["Sure, let's do a box breathing exercise. Inhale for 4 seconds, hold for 4, exhale for 4, hold for 4. Ready?"]
],
[
    r"journal|write|diary",
    ["Would you like to write a journal entry? You can type it and I'll reflect on it."]
],
[
    r"mood|how am i feeling|track mood",
    ["You can select a mood from the options above, or tell me how you feel and I'll respond."]
],
[
        r"(.*)",
        ["I'm listening. Tell me more.", "I understand. Go on.", "How does that make you feel?", "I'm here for you."]
    ]
]

chat = Chat(pairs, reflections)
if __name__ == "__main__":
    print("Welcome to AnxietyBuddy! Type 'quit' to exit.")
    while True:
        user_input = input('> ')
        if user_input.lower() == 'quit':
            break

        
        response = chat.respond(user_input)
        if response:
            print(response)
        else:
            print("I'm not sure I understand. Can you rephrase that?")
