const STORAGE_KEY = "bookings";

export function getBookings() {
    try {
        const savedBookings = localStorage.getItem(STORAGE_KEY);
        if (!savedBookings) return [];
        const bookings = JSON.parse(savedBookings);
        return Array.isArray(bookings) ? bookings : [];
    } catch (error) {
        console.error("Could not read saved bookings:", error);
        return [];
    }
}

function writeBookings(bookings) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
        return true;
    } catch (error) {
        console.error("Could not save bookings:", error);
        return false;
    }
}

export function saveBooking(booking) {
    const bookings = getBookings();
    if (bookings.some(item => item.ticketNumber === booking.ticketNumber)) return false;
    return writeBookings([...bookings, booking]);
}

export function getNextTicketNumber() {
    const highestNumber = getBookings().reduce((highest, booking) => {
        const number = Number(String(booking.ticketNumber || "").split("-").pop());
        return Number.isFinite(number) && number > highest ? number : highest;
    }, 0);
    return String(highestNumber + 1).padStart(4, "0");
}

export function updateBooking(updatedBooking) {
    const bookings = getBookings();
    if (!bookings.some(item => item.ticketNumber === updatedBooking.ticketNumber)) return false;
    return writeBookings(bookings.map(item =>
        item.ticketNumber === updatedBooking.ticketNumber ? updatedBooking : item
    ));
}

export function deleteBooking(ticketNumber) {
    return writeBookings(getBookings().filter(item => item.ticketNumber !== ticketNumber));
}

// Use the browser's local calendar date to match the date input.
function getLocalToday() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

// Dates from input[type="date"] are YYYY-MM-DD, so string comparison is safe.
export function getEffectiveBookingStatus(booking, today = getLocalToday()) {
    const status = booking.bookingStatus || "pending";

    // A cancelled booking must never become completed automatically.
    if (status === "cancelled" || status === "completed" || status === "pending") {
        return status;
    }

    if (booking.excursionDate && booking.excursionDate < today) {
        return "completed";
    }

    return status;
}

// Persist automatic completions so the status remains correct after a reload.
export function refreshBookingStatuses(bookings = getBookings()) {
    let changed = false;
    const refreshed = bookings.map(booking => {
        const nextStatus = getEffectiveBookingStatus(booking);
        const normalized = { ...booking, bookingStatus: nextStatus };
        if (nextStatus !== (booking.bookingStatus || "pending")) changed = true;
        return normalized;
    });

    if (changed) writeBookings(refreshed);
    return refreshed;
}
