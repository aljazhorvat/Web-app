export function getBookings() {
    return JSON.parse(localStorage.getItem('booking')) || [];
}

export function saveBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    localStorage.setItem('booking', JSON.stringify(bookings));
}

