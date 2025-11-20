# Anxiety Buddy - AI Coding Agent Instructions

## Project Overview
**Anxiety Buddy** is a Python-based mental health support chatbot in early-stage development, designed to provide conversational support for users experiencing anxiety. The project uses NLTK for natural language processing and follows a pattern-based chatbot architecture.

**Current State**: Foundational setup phase with project scaffolding in place. The main implementation guide exists as `Sweet! 🎉 Being ahead of schedule gives .py` which contains setup instructions and a basic chatbot template.

## Architecture & Tech Stack

### Core Technologies
- **Language**: Python 3
- **NLP Framework**: NLTK (Natural Language Toolkit) - specifically `nltk.chat.util.Chat` and `reflections`
- **Development Environment**: VS Code with auto-formatting enabled
- **Containerization**: Dev container configured for Alpine Linux (`.devcontainer/devcontainer.json`)

### Project Structure
- **Root Level**:
  - `Anxiety Buddy.code-workspace` - VS Code workspace config
  - `Sweet! 🎉 Being ahead of schedule gives .py` - Implementation guide with basic chatbot template
  
- **Configuration** (`.vscode/`, `.devcontainer/`, `.github/`):
  - `.vscode/settings.json` - Editor settings (formatOnSave enabled)
  - `.devcontainer/devcontainer.json` - Alpine Linux dev container
  - `.github/copilot-instructions.md` - This file

## Critical Developer Workflows

### Setup & Installation
1. Install NLTK package:
   ```bash
   pip install nltk
   ```
2. No additional setup required - project is containerizable via dev container

### Running the Chatbot
The basic execution pattern (from implementation guide):
```python
import nltk
from nltk.chat.util import Chat, reflections

pairs = [
    ['hi', ['Hi, I\'m AnxietyBuddy! How can I help you?']],
    ['how are you', ['I\'m here for you, thanks for asking!']],
]

chat = Chat(pairs, reflections)
print("Welcome to AnxietyBuddy! Type 'quit' to exit.")
while True:
    user_input = input('> ')
    if user_input.lower() == 'quit':
        break
    print(chat.respond(user_input))
```
**Invocation**: `python <chatbot_script.py>` → interactive loop (exit with 'quit')

## Project Patterns & Conventions

### Chatbot Pattern Architecture
The NLTK Chat framework uses:
- **Pairs Structure**: `[input_pattern, [response1, response2, ...]]` tuples
  - Input patterns are regex patterns (case-insensitive by default)
  - Multiple response options for conversational variety
- **Reflections**: Built-in pronoun swapping (I ↔ you, me ↔ you, etc.) for natural follow-ups
  - Provided by `nltk.chat.util.reflections` dict
  
**Example Pattern**:
```python
['i am (.*)', [
    'Why are you \1?',
    'How long have you been \1?',
    'How do you feel about being \1?'
]]
```

### Code Style & Formatting
- Auto-format on save is enabled (`editor.formatOnSave: true` in `.vscode/settings.json`)
- Follow PEP 8 standards
- Code will be auto-formatted to maintain consistency

## Known Integration Points & Future Considerations

- **NLTK Dependency**: Core framework - understand pattern matching and reflections before expanding pairs
- **Mental Health Context**: Conversation pairs should be anxiety/mental-health focused (currently template only)
- **No External APIs/DBs Yet**: Project is self-contained; future versions may integrate logging, persistence, or ML models

## Immediate Development Focus
When adding features, prioritize:
1. **Expanding Conversation Pairs**: Add anxiety-specific patterns to `pairs` list
2. **Mental Health Accuracy**: Ensure responses are supportive without replacing professional help
3. **Pattern Testing**: Test regex patterns thoroughly as they're the core matching mechanism
