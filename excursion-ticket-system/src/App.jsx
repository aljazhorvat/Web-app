
import BookingForm from "./components/BookingForm";
import "./styles.css";

function App() {
  return (
    <div className="app">

      <header className="app-header">
        <div>
          <h1>Excursion Manager</h1>
          <p>Booking and ticket management</p>
        </div>
      </header>

      <main className="main-content">

        <div className="page-heading">
          <h2>New booking</h2>
          <p>
            Enter customer and excursion information
            to create a ticket.
          </p>
        </div>

        <BookingForm />

      </main>

    </div>
  );
}

export default App;
