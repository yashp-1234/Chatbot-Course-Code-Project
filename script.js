// ==========================================
// Lecture 5: DOM Elements & Sending Messages
// ==========================================
// TODO (Lecture 5): Select #chat-messages, #chat-form, and #user-input using document.getElementById
// TODO (Lecture 5): Write a helper function addMessage(text, sender) that creates a <div class="message ...">
//                   ("user-message" or "bot-message") and appends it to #chat-messages
// TODO (Lecture 5): Add a "submit" event listener on #chat-form:
//                   - prevent default form submission
//                   - read and trim #user-input.value
//                   - call addMessage(userText, "user")
//                   - clear #user-input.value


// ==========================================
// Lecture 6: Simple if/else Bot Rules
// ==========================================
// TODO (Lecture 6): Create a getBotReply(userText) function using if/else statements
//                   (e.g., greetings like "hello", "help", or a default fallback)
// TODO (Lecture 6): Call addMessage(getBotReply(userText), "bot") after the user sends a message


// ==========================================
// Lecture 7: Movie & Series Catalog Search
// ==========================================
// TODO (Lecture 7): Update getBotReply(userText) to search the `catalog` array from catalog.js
//                   and return matching movie/series details (title, type, genre, year, description)


// ==========================================
// Lecture 8: Smarter Search & Extra Feature
// ==========================================
// TODO (Lecture 8): Update catalog search to handle partial titles and different capitalization
//                   (e.g., .toLowerCase() and .includes())
// TODO (Lecture 8): Add one simple extra feature (e.g., genre search, random recommendation, or clear chat)


// ==========================================
// Lecture 9: Connect to Gemini Backend
// ==========================================
// TODO (Lecture 9): Send userText to POST /api/chat using fetch() and display Gemini's reply
