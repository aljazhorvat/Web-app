function BookingCard({ booking, onEdit }) {
    return (
        <button onClick={() => onEdit(booking)} className="invisible-button">
            <div className="booking-card">
                <h3>
                    {booking.customerName}
                    {" "}
                    {booking.customerSurname}
                </h3>
                <hr></hr>
                <span>{booking.ticketNumber}<hr></hr><br></br>{booking.excursion}</span>
            </div>
        </button>
    );
}

export default BookingCard;