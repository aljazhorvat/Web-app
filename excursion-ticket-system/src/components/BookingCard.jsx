function BookingCard({ booking }) {
    return (
        <div className="booking-card">
            <h3>
                {booking.customerName}
                {" "}
                {booking.customerSurname}
            </h3>

            <span>{booking.ticketNumber}{"  "}<br></br>{booking.excursion}</span>
        </div>
    );
}

export default BookingCard;