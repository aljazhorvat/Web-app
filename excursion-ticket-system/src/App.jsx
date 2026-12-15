import { useEffect, useMemo, useState } from "react";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import { getBookings, deleteBooking, refreshBookingStatuses } from "./utils/storage";
import "./App.css";
import "./styles.css";

function App() {
    const [bookings, setBookings] = useState(() => refreshBookingStatuses(getBookings()));
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    // Re-check dates when the user returns to the tab.
    useEffect(() => {
        function refreshStatuses() {
            setBookings(refreshBookingStatuses(getBookings()));
        }
        window.addEventListener("focus", refreshStatuses);
        document.addEventListener("visibilitychange", refreshStatuses);
        return () => {
            window.removeEventListener("focus", refreshStatuses);
            document.removeEventListener("visibilitychange", refreshStatuses);
        };
    }, []);

    function handleBookingSaved(newBooking) {
        setBookings(previous => [...previous, newBooking]);
    }

    function handleBookingUpdated(updatedBooking) {
        setBookings(previous => previous.map(booking =>
            booking.ticketNumber === updatedBooking.ticketNumber ? updatedBooking : booking
        ));
        setSelectedBooking(null);
    }

    function handleBookingDeleted(ticketNumber) {
        const success = deleteBooking(ticketNumber);
        if (!success) {
            window.alert("Could not delete the booking. Please try again.");
            return;
        }
        setBookings(previous => previous.filter(item => item.ticketNumber !== ticketNumber));
        setSelectedBooking(null);
    }

    const filteredBookings = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();
        return bookings.filter(booking => {
            const matchesStatus = statusFilter === "all" || (booking.bookingStatus || "pending") === statusFilter;
            const searchable = [
                booking.ticketNumber, booking.customerName, booking.customerSurname,
                booking.excursion, booking.excursionImageName
            ].join(" ").toLowerCase();
            return matchesStatus && searchable.includes(query);
        }).sort((a, b) => (a.excursionDate || "").localeCompare(b.excursionDate || ""));
    }, [bookings, searchTerm, statusFilter]);

    const counts = bookings.reduce((result, booking) => {
        const status = booking.bookingStatus || "pending";
        result[status] = (result[status] || 0) + 1;
        return result;
    }, {});

    return (
        <div className="app">
            <header className="app-header">
                <div>
                    <h1>Excursion Manager</h1>
                    <p>Booking and ticket management</p>
                </div>
            </header>

            <main className="main-content">
                <section className="dashboard-summary" aria-label="Booking summary">
                    <div className="summary-card"><span>Total bookings</span><strong>{bookings.length}</strong></div>
                    <div className="summary-card summary-confirmed"><span>Confirmed</span><strong>{counts.confirmed || 0}</strong></div>
                    <div className="summary-card summary-pending"><span>Pending</span><strong>{counts.pending || 0}</strong></div>
                    <div className="summary-card summary-completed"><span>Completed</span><strong>{counts.completed || 0}</strong></div>
                    <div className="summary-card summary-cancelled"><span>Cancelled</span><strong>{counts.cancelled || 0}</strong></div>
                    <div className="summary-card summary-rescheduled"><span>Rescheduled</span><strong>{counts.rescheduled || 0}</strong></div>
                </section>

                <section className="form-panel">
                    <h2>{selectedBooking ? "Edit booking" : "New booking"}</h2>
                    <BookingForm
                        onBookingSaved={handleBookingSaved}
                        onBookingUpdated={handleBookingUpdated}
                        onBookingDeleted={handleBookingDeleted}
                        onCancelEdit={() => setSelectedBooking(null)}
                        selectedBooking={selectedBooking}
                    />
                </section>

                <section className="bookings-panel">
                    <div className="bookings-heading">
                        <div>
                            <h2>Bookings</h2>
                            <p>{filteredBookings.length} booking{filteredBookings.length === 1 ? "" : "s"} shown</p>
                        </div>
                        <div className="booking-filters">
                            <input
                                type="search"
                                value={searchTerm}
                                onChange={event => setSearchTerm(event.target.value)}
                                placeholder="Search customer, ticket or activity"
                                aria-label="Search bookings"
                            />
                            <select value={statusFilter} onChange={event => setStatusFilter(event.target.value)} aria-label="Filter by booking status">
                                <option value="all">All statuses</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="rescheduled">Rescheduled</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>
                    <BookingList bookings={filteredBookings} onEdit={setSelectedBooking} />
                </section>
            </main>
        </div>
    );
}

export default App;
