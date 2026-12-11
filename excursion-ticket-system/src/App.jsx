import { useState } from "react";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import { getBookings, deleteBooking } from "./utils/storage";
import "./App.css";
import "./styles.css";

function App() {

    const [bookings, setBookings] = useState( () => getBookings() );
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

    function handleBookingUpdated(updatedBooking) {
        setBookings(previousBookings =>
            previousBookings.map(booking =>
                booking.ticketNumber === updatedBooking.ticketNumber
                    ? updatedBooking
                    : booking
            )
        );
        setSelectedBooking(null);
    }

    function handleBookingDeleted(ticketNumber){
        const success = deleteBookingDeleted(ticketNumber);

        if(!success){
            console.error("Could not delete booking");
            return;
        }

        setBookings(currentBookings => 
            currentBookings.filter(
                booking => booking.ticketNumber !== ticketNumber
            )
        );
        setSelectedBooking(null);
    }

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
                    onBookingUpdated={handleBookingUpdated}
                    onCancelEdit={() => setSelectedBooking(null)}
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