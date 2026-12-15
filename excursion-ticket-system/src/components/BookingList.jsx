import BookingCard from "./BookingCard";

function BookingList({ bookings, onEdit }) {
    if (bookings.length === 0) {
        return <p className="empty-bookings">No bookings match your search.</p>;
    }

    return (
        <div className="booking-list">
            {bookings.map(booking => (
                <BookingCard key={booking.ticketNumber} booking={booking} onEdit={onEdit} />
            ))}
        </div>
    );
}

export default BookingList;
