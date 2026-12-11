export function getBookings() {
    const savedBookings = localStorage.getItem("bookings");

    if(savedBookings === null){
        return [];
    }

    try {
        const bookings = JSON.parse(savedBookings);
        if(!Array.isArray(bookings)){
            return [];
        }
        return bookings;
    } catch (error){
        console.error("Could not read saved bookings:", error);
        return [];
    }
}

export function saveBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    try{
        localStorage.setItem("bookings", JSON.stringify(bookings));
        return true;
    } catch(error){
        console.error("Could not save booking:");
        return false;
    }
}

export function getNextTicketNumber() {
    const bookings = getBookings();

    const highestNumber = bookings.reduce((highest, booking) => {
        const number = Number(
            String(booking.ticketNumber).split("-").pop()
        );

        return number > highest ? number : highest;
    }, 0);

    return String(highestNumber + 1).padStart(4, "0");
}

export function updateBooking(updatedBooking) {
    const bookings = getBookings();
    const updatedBookings = bookings.map(booking => {
        if (booking.ticketNumber === updatedBooking.ticketNumber) {
            return updatedBooking;
        }

        return booking;
    });

    try {
        localStorage.setItem(
            "bookings",
            JSON.stringify(updatedBookings)
        );
        return true;

    } catch (error) {
        console.error("Could not update booking:", error);
        return false;
    }
}        

export function deleteBooking(ticketNumber) {
    const bookings = getBookings();
    const updatedBookings = bookings.filter(
        booking => booking.ticketNumber !== ticketNumber
    );

    try {
        localStorage.setItem(
            "bookings",
            JSON.stringify(updatedBookings)
        );
        return true;
    } catch (error) {
        console.error("Could not delete booking:", error);
        return false;
    }
}