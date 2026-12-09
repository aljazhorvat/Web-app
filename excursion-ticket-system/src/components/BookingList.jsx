import BookingCard from "./BookingCard";

function BookingList({ bookings }) {
    if (bookings.length === 0) {
        return <p>No bookings available.</p>;
    }
    return (
        <div className="booking-list">
            {bookings.map((booking) => (
                <BookingCard
                    key={booking.ticketNumber}
                    booking={booking}
                />
            ))}
        </div>
    );
}

export default BookingList;