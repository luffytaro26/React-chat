import Chat from './components/chat/Chat'
import Detail from './components/detail/Detail'
import List from './components/list/List'
import Login from './components/login/Login'
import Notification from './components/notification/Notification'
import './index.css'

function App() {
  const User = true

  return (
    <>
    <div className='container'>
      {User ?(<>
        <List />
    <Chat />
    <Detail />
        </>):(<Login />)
      }
      <Notification/>
    
    </div>
    
      
    </>
  )
}

export default App
