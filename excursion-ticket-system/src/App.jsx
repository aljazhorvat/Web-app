import { useState } from "react";

import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";

import { getBookings } from "./utils/storage";

import "./App.css";
import "./styles.css";

function App() {

    const [bookings, setBookings] = useState(
        () => getBookings()
    );
    const [selectedBooking, setSelectedBooking] = useState(null);

    function handleBookingSaved(newBooking) {
        setBookings(previousBookings => [
            ...previousBookings,
            newBooking
        ]);
    }

    function handleEditBooking(booking) {
        setSelectedBooking(booking);
    }
    console.log(selectedBooking);

    return (
        <div className="app">
            <header className="app-header">
                <div>
                    <h2>Excursion Manager</h2>
                    <p>Booking and ticket management</p>
                </div>
            </header>

            <main className="main-content">
                <h2>New booking</h2>
                <BookingForm
                    onBookingSaved={handleBookingSaved}
                    selectedBooking={selectedBooking}
                />
                <h2>Previous bookings</h2>
                <BookingList
                    bookings={bookings}
                    onEdit={handleEditBooking}
                />
            </main>
        </div>
    );
}

export default App;