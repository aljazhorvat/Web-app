const STATUS_LABELS = {
    pending: "Pending",
    confirmed: "Confirmed",
    rescheduled: "Rescheduled",
    completed: "Completed",
    cancelled: "Cancelled"
};

function BookingCard({ booking, onEdit }) {
    const status = booking.bookingStatus || "pending";
    const label = STATUS_LABELS[status] || "Pending";

    return (
        <button type="button" onClick={() => onEdit(booking)} className={`booking-card booking-card--${status}`}>
            <div className="booking-card-top">
                <span className="booking-ticket-number">{booking.ticketNumber}</span>
                <span className={`status-badge status-badge--${status}`}>{label}</span>
            </div>
            <h3>{booking.customerName} {booking.customerSurname}</h3>
            <p className="booking-excursion">{booking.excursionImageName || booking.excursion}</p>
            <div className="booking-card-details">
                <span><strong>Date:</strong> {booking.excursionDate || "Not set"}</span>
                <span><strong>Time:</strong> {booking.departureTime || "Not set"}</span>
                <span><strong>People:</strong> {booking.participants ?? "—"}</span>
            </div>
            <div className="booking-card-footer">
                <span>{booking.paymentStatus || "Payment not set"}</span>
                <strong>€{Number(booking.totalPrice || 0).toFixed(2)}</strong>
            </div>
            {booking.originalExcursionDate && booking.originalExcursionDate !== booking.excursionDate && (
                <p className="reschedule-note">Moved from {booking.originalExcursionDate}</p>
            )}
            <span className="booking-edit-hint">Select to view or edit</span>
        </button>
    );
}

export default BookingCard;
