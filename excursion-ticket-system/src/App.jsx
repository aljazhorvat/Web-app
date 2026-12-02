import { useState } from 'react'
import './App.css'
import BookingForm from './components/BookingForm'


function App() {
  return (
    <div>
      <h1>Excursion Ticket System</h1>
      <p>Welcome to the ticket generator.</p>
      <BookingForm />
    </div>
  )
}

export default App