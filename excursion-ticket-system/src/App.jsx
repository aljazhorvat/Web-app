import './App.css'
import BookingForm from "./components/BookingForm";
import "./styles.css";

function App() {
  return (
    <div className="app">

      <header className="app-header">
        <div>
          <h2>Excursion Manager</h2>
          <p>Booking and ticket management</p>
        </div>
      </header>

      <main className="main-content">

        <div className="page-heading">
          <h2><br></br>New booking</h2>
        </div>

        <BookingForm />

      </main>

    </div>
  );
}

export default App;
