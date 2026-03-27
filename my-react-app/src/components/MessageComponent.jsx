import { use } from 'react'

function MessageComponent({ messagePromise }) {
  const message = use(messagePromise)

  return (
    <div className="card">
      <h2>Message Component</h2>
      <p className="description">
        Дані отримані з Promise за допомогою хука use().
      </p>
      <p className="message">{message}</p>
    </div>
  )
}

export default MessageComponent