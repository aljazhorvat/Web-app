export function getBookings() {
    const savedBookings = localStorage.getItem("bookings");
    if(savedbookings === null){
        return [];
    }
    return JSON.parse(savedBookings);
}

export function saveBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));
}

