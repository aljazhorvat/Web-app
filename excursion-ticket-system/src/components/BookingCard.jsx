function BookingCard({ booking, onEdit }) {
    return (
        
            <div className="booking-card">
                <h3>
                    {booking.customerName}
                    {" "}
                    {booking.customerSurname}
                </h3>
                <hr></hr>
                <span>{booking.ticketNumber}<hr></hr><br></br>{booking.excursion}</span>
                <button onClick={() => onEdit(booking)}> 
                    Edit
                </button>
            </div>
       
        
    );
}

export default BookingCard;