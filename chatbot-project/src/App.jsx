import { useState } from 'react'
import './App.css'
import {Chatbot} from 'supersimpledev'
import robotpic from './assets/robot.png'
import userpic from './assets/user.png'
function ChatInput({chatMessages, setChatMessages}) {
        const [inputText, setInputText] = useState('');
        
        function saveInputText(event){
          setInputText(event.target.value);
        }

        function sendMessage(){
           const newChatMessages= 
           [
            ...chatMessages,
            {
              message: inputText,
              sender: "user",
              id: crypto.randomUUID()
            }
          ]
          setChatMessages(newChatMessages);

          const response= Chatbot.getResponse(inputText)
          console.log(response); 
          setChatMessages([
            ...newChatMessages,
            {
              message: response,
              sender: "robot",
              id: crypto.randomUUID()
            }
          ]);

          setInputText(""); // clear input after sending
        }

        return(
          <div className="chat-input-container">
            <input 
              placeholder="send a message to chatbot"
              size="30"
              value={inputText}
              onChange={saveInputText}
              className="chat-input"
              
            /> 
            <button className ="send-button" onClick={sendMessage}>Send</button>
          </div>
        );
      }

      function ChatMessage({message, sender}){
        return(
          <div className={sender=== "user" ? "chat-msg-user":"chat-msg-robot"} >
            {sender==="robot" &&
              (<img src={robotpic} width="50"></img>)
            }<div className="chat-msg-text">
              {message}
            </div>
            {sender==="user" && 
              (<img src={userpic} width="50"></img>)
            }
          </div>
        );
      }

  function ChatMessages({chatMessages}){
      return(
        <div className="chat-messages-container">
          {chatMessages.map((chatmessage) => {
            return(
              <ChatMessage
                message={chatmessage.message}
                sender={chatmessage.sender}
                key={chatmessage.id}
              />
            );
          })}
        </div>
      );
}





function App(){
        const [chatMessages, setChatMessages] = useState([
          {message:"hello chatbot",sender:"user",id:"id1"},
          {message:"Hello! How can I help you?",sender:"robot",id:"id2"},
          {message:"can you get me todays date?",sender:"user",id:"id3"},
          {message:"today is september 27",sender:"robot",id:"id4"}
        ]);

        return (
          <div className="app-container">
            <ChatInput 
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
            />
            <ChatMessages chatMessages={chatMessages} />
          </div>
        );
      }

export default App
