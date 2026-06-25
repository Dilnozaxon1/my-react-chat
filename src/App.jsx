import React, { useState } from 'react'
import User from './components/User'
import img from "./assets/images/images1.jpg"
import img2 from "./assets/images/quyoncha.png"



function App() {
  const [messages, setMessages] = useState([]);
  
  const sendMessages = (user, text) => {
    const newMessage = {
      id : Date.now(),
      user: user,
      text: text,
      time: new Date().toLocaleTimeString().slice(0,5),
      
    }

    setMessages(prev => [...prev, newMessage])
  }
  console.log(messages);
  const users = {
    Dilnoza : img2,
    Dilobar : img
  }



  return (
    <div className='users'>
      <User
        user="Dilnoza"
        img={img2}
        messages={messages}
        sendMessages={sendMessages}
        setMessages={setMessages}
        users={users}
      />
      <User
        user="Dilobar"
        img={img}
        messages={messages}
        sendMessages={sendMessages}
        setMessages={setMessages}
        users={users}
      />
    </div>
  )
}

export default App
