import { Suspense } from 'react'
import MessageComponent from './components/MessageComponent'
import './index.css'

function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Привіт! Це повідомлення завантажене з Promise через use().')
    }, 2000)
  })
}

const messagePromise = getMessage()

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1>React use() + Suspense</h1>

        <Suspense fallback={<p className="loading">Завантаження повідомлення...</p>}>
          <MessageComponent messagePromise={messagePromise} />
        </Suspense>
      </div>
    </div>
  )
}

export default App