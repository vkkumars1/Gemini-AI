# Responsive AI Chat App 

**What is this app?**
This is a chat application where you can talk to Google's AI (Gemini) - like ChatGPT but built by you! The AI understands your questions and gives smart answers. Everything you chat about gets saved automatically.

## Video Walkthrough Script (Screen Share)

### What You'll See When You Open the App:

**"Okay, let me show you what this does - it's super simple!"**

1. **Left Side (Sidebar)**
   - Shows all your chat conversations
   - Click "New Chat" to start a new conversation
   - See the date when you created each chat
   - Can rename any chat by clicking on it
   - Can delete chats you don't want anymore

2. **Main Area (Chat Window)**
   - This is where conversations happen
   - Your messages appear on the RIGHT in blue/light color
   - AI's responses appear on the LEFT in gray/darker color
   - Every message shows the time (like "2 minutes ago")

3. **Bottom (Input Box)**
   - Type your question here
   - Press Enter to send
   - Or Shift+Enter if you want to write multiple lines
   - There's a send button if you prefer clicking


## How to Use 
### Step 1: Open the App
- Go to your app URL
- You'll see an empty chat
- Everything is ready to use

### Step 2: Type Your First Message
- Click in the text box at the bottom
- Type any question like:
  - "What is Python?"
  - "How do I make a cake?"
  - "Explain React to me"
- Press Enter or click the send button

### Step 3: AI Responds
- A loading animation appears ("AI is typing...")
- Within seconds, AI responds with your answer
- The answer appears on the left side
- Sometimes it has **bold text**, *italic text*, or even code examples

### Step 4: Keep Chatting
- Ask follow-up questions
- Have a full conversation
- Everything stays in this chat

### Step 5: Start New Chat
- Click "New Chat" button at top-left
- You'll see a fresh blank chat
- All your previous chats are still saved on the left

### Step 6: View Your Chats
- All chats saved automatically in the sidebar
- Click any chat to go back to it
- See the exact time each chat was created


## Cool Features Explained Simply

### 1. **Save Everything Automatically**
- Every message is saved instantly
- Close the app? Come back later? Everything is still there!
- Even if you refresh the page, nothing is lost
- Magic! It's called "localStorage"

### 2. **Rename Your Chats** 
- Want to rename a chat?
- Click on the chat name in the sidebar
- Type a new name
- Press Enter and done!

### 3. **Delete Old Chats** 
- Hover over any chat in the sidebar
- A trash icon appears
- Click it to delete that chat forever
- (Don't worry - you can't accidentally delete because it will ask first)

### 4. **Download Your Entire Chat** 
- See the "Download" button in the chat header?
- Click it and it saves your whole conversation as a file
- Opens on your computer with all messages, timestamps, everything
- Perfect if you want to save something important!

### 5. **Works on Phone Too** 
- The chat works on your phone
- Sidebar slides in as a menu when you tap the hamburger icon (≡)
- Text doesn't overlap - it stays clean
- Just as easy as on desktop

### 6. **AI Understands Formatting** 
- AI can write **bold**, *italic*, and `code`
- It can make lists and sections
- It can even write code that you can copy
- Really smart!

### 7. **Try Again if Something Goes Wrong** 
- Internet stops working?
- API has an issue?
- You'll see an error message
- Click "Retry" to try again instantly



**You need a Google AI Key (it's free!)**

1. Go to: https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key (long string of characters)
4. Create env variable file
5. **Add a NEW variable**
   - Name: `GEMINI_API_KEY`
   - Value: Paste your API key
6. Done! Refresh the app and it works
