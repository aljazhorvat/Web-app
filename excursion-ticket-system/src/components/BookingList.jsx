import BookingCard from "./BookingCard";

function BookingList({ bookings, onEdit }) {
    if (bookings.length === 0) {
        return <p>No bookings available.</p>;
    }
    return (
        <div className="booking-list">
            {bookings.map((booking) => (
                <BookingCard
                    key={booking.ticketNumber}
                    booking={booking}
                    onEdit={onEdit}
                />
            ))}
        </div>

    );
}

export default BookingList;