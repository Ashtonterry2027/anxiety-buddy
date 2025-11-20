# How to Use VS Code Debugger with Anxiety Buddy

## Quick Start

### Method 1: Using the Debugger (Recommended for Learning)

1. **Open the file you want to debug**
   - Open `chatbot.py` in VS Code

2. **Set a Breakpoint** (Optional but helpful)
   - Click in the left margin next to a line number (a red dot will appear)
   - Good places to try:
     - Line 10: `print("Welcome to AnxietyBuddy! Type 'quit' to exit.")`
     - Line 15: `print(chat.respond(user_input))`

3. **Start Debugging**
   - Press **F5** on your keyboard, OR
   - Click the "Run and Debug" icon in the left sidebar (bug icon), OR
   - Go to **Run → Start Debugging** from the menu

4. **Choose Your Configuration**
   - Select **"Python Debugger: Anxiety Buddy"** from the dropdown
   - This will run `chatbot.py` specifically

5. **Use the Debugger Controls**
   - When it hits a breakpoint, the program pauses
   - Use the toolbar at the top:
     - **Continue** (F5): Resume until next breakpoint
     - **Step Over** (F10): Execute current line and move to next
     - **Step Into** (F11): Go inside function calls
     - **Step Out** (Shift+F11): Exit current function
     - **Restart** (Cmd+Shift+F5): Restart debugging
     - **Stop** (Shift+F5): Stop debugging

6. **Inspect Variables**
   - While paused, hover over variables to see their values
   - Check the "Variables" panel on the left
   - See the "Call Stack" to understand where you are in the code

### Method 2: Quick Run Without Debugging

If you just want to run the chatbot without debugging:

1. **Open the Terminal** in VS Code (`` Ctrl+` `` or View → Terminal)

2. **Activate virtual environment and run**:
   ```bash
   source .venv/bin/activate
   python chatbot.py
   ```

3. **Interact with the chatbot**:
   - Type "hi" to get a greeting
   - Type "how are you" to get a response
   - Type "quit" to exit

## Understanding Your Launch Configurations

Your `launch.json` has 3 configurations:

### 1. Python Debugger: Current File
- **What it does**: Debugs whatever Python file you currently have open
- **When to use**: Testing random Python scripts

### 2. Python Debugger: Module
- **What it does**: Debugs a specific Python module by name
- **When to use**: Advanced use cases with installed packages

### 3. Python Debugger: Anxiety Buddy ⭐
- **What it does**: Always runs `chatbot.py` no matter what file is open
- **When to use**: When you want to debug your chatbot specifically

## Common Debugging Scenarios

### Scenario 1: "Why isn't my chatbot responding correctly?"

1. Set a breakpoint at line 15: `print(chat.respond(user_input))`
2. Start debugging (F5)
3. Type a message to the chatbot
4. When it pauses, hover over `user_input` to see what was typed
5. Step into the `chat.respond()` function to see how it processes input

### Scenario 2: "I want to see what's in the `pairs` variable"

1. Set a breakpoint at line 9: `chat = Chat(pairs, reflections)`
2. Start debugging (F5)
3. When paused, look at the Variables panel
4. Expand `pairs` to see all the conversation patterns

### Scenario 3: "The loop isn't working as expected"

1. Set a breakpoint at line 12: `user_input = input('> ')`
2. Start debugging (F5)
3. Each time you type something, the debugger will pause
4. Use "Step Over" (F10) to go through each line of the loop
5. Watch how variables change in the Variables panel

## Tips & Tricks

- **Conditional Breakpoints**: Right-click a breakpoint → Edit Breakpoint → Add condition
  - Example: Only pause when `user_input == "hi"`

- **Logpoints**: Like breakpoints but just log messages without pausing
  - Right-click line number → Add Logpoint

- **Debug Console**: While paused, you can type Python expressions to evaluate them
  - Example: Type `user_input.upper()` to see the input in uppercase

- **Watch Expressions**: Add expressions to monitor continuously
  - In the Debug sidebar, add to "Watch" section

## Keyboard Shortcuts Cheat Sheet

| Action | Mac | Windows/Linux |
|--------|-----|---------------|
| Start/Continue Debugging | F5 | F5 |
| Stop Debugging | Shift+F5 | Shift+F5 |
| Step Over | F10 | F10 |
| Step Into | F11 | F11 |
| Step Out | Shift+F11 | Shift+F11 |
| Toggle Breakpoint | F9 | F9 |
| Run Without Debugging | Ctrl+F5 | Ctrl+F5 |

## Important Notes

⚠️ **DO NOT try to run `launch.json` as a Python file**
- `launch.json` is a configuration file, not a Python program
- It tells VS Code *how* to run your Python files
- Always run your `.py` files, not `.json` files

✅ **What to run**:
- `chatbot.py` ← This is your program
- Any `.py` file

❌ **What NOT to run**:
- `launch.json` ← This is just configuration
- `.vscode/` folder contents

## Next Steps

1. Try setting a breakpoint in `chatbot.py`
2. Press F5 and select "Python Debugger: Anxiety Buddy"
3. Interact with your chatbot and watch the debugger in action!

Happy debugging! 🐛✨
