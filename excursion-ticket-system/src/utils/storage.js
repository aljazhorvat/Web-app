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

