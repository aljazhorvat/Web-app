import { useState, useEffect } from "react";
import { generatePDF } from "../utils/generatePDF";
import {
    getBookings,
    saveBooking,
    getNextTicketNumber,
    updateBooking,
    deleteBooking
} from "../utils/storage";

function BookingForm({ onBookingSaved, onBookingUpdated, onBookingDeleted: onBookingDeletedFromParent, onCancelEdit, selectedBooking }) {
    const [formError, setFormError] = useState("");
    const [ticketNumber, setTicketNumber] = useState("");
    const [bookingStatus, setBookingStatus] = useState("pending");
    // PAYMENT
    const [paymentStatus, setPaymentStatus] = useState("unpaid");
    const [totalPrice, setTotalPrice] = useState("");
    const [deposit, setDeposit] = useState(0);
    // CUSTOMER
    const [customerName, setCustomerName] = useState("");
    const [customerSurname, setCustomerSurname] = useState("");
    const [customerEmail, setCustomerEmail] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");
    // EXCURSION DETAILS
    const [excursion, setExcursion] = useState("");
    const [excursionPicture, setExcursionPicture] = useState("");
    const [excursionDate, setExcursionDate] = useState("");
    const [departureTime, setDepartureTime] = useState("");
    const [participants, setParticipants] = useState("1");
    const [location, setLocation] = useState("");
    const [notes, setNotes] = useState("");

    useEffect(() => {
        if (!selectedBooking) return;

        setTicketNumber(selectedBooking.ticketNumber.split("-").pop());
        setCustomerName(selectedBooking.customerName);
        setCustomerSurname(selectedBooking.customerSurname);
        setCustomerEmail(selectedBooking.customerEmail);
        setCustomerPhone(selectedBooking.customerPhone);
        setExcursion(selectedBooking.excursion);
        setExcursionPicture(selectedBooking.excursionPicture || "");
        setExcursionDate(selectedBooking.excursionDate);
        setDepartureTime(selectedBooking.departureTime);
        setParticipants(String(selectedBooking.participants));
        setLocation(selectedBooking.location);
        setPaymentStatus(String(selectedBooking.paymentStatus));
        setTotalPrice(String(selectedBooking.totalPrice));
        setDeposit(String(selectedBooking.deposit));
        setNotes(selectedBooking.notes);
        setBookingStatus(selectedBooking.bookingStatus || "pending");
    }, [selectedBooking]);

    function resetForm() {
        setTicketNumber("");
        setPaymentStatus("unpaid");
        setBookingStatus("pending");
        setTotalPrice("");
        setDeposit(0);
        setCustomerName("");
        setCustomerSurname("");
        setCustomerEmail("");
        setCustomerPhone("");
        setExcursion("");
        setExcursionPicture("");
        setExcursionDate("");
        setDepartureTime("");
        setParticipants("1");
        setLocation("");
        setNotes("");
        setFormError("");
    }

    async function downloadTicket(booking) {
        if (booking.bookingStatus === "cancelled") {
            return true;
        }

        try {
            await generatePDF(booking);
            return true;
        } catch (error) {
            console.error("PDF generation failed:", error);
            return false;
        }
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const total = Number(totalPrice);
        const paid = Number(deposit);

        // Check payment amounts
        if (!Number.isFinite(total) || total < 0) {
            setFormError("Please enter a valid total price.");
            return;
        }

        if (!Number.isFinite(paid) || paid < 0) {
            setFormError("Please enter a valid deposit.");
            return;
        }

        if (paid > total) {
            setFormError("The deposit cannot be greater than the total price.");
            return;
        }

        // Check payment status
        if (paymentStatus === "paid" && paid !== total) {
            setFormError("For a paid booking, the deposit must equal the total price.");
            return;
        }

        if (paymentStatus === "partially-paid" && (paid <= 0 || paid >= total)) {
            setFormError("A partially paid booking must have a deposit between €0 and the total price.");
            return;
        }

        if (paymentStatus === "unpaid" && paid !== 0) {
            setFormError("An unpaid booking must have a deposit of €0.");
            return;
        }
        setFormError("");

        const finalTicketNumber = selectedBooking
            ? selectedBooking.ticketNumber
            : ticketNumber.trim() === ""
                ? `TNFT-${new Date().getFullYear()}-${getNextTicketNumber()}`
                : `TNFT-${new Date().getFullYear()}-${ticketNumber.trim().padStart(4, "0")}`;

        const selectedExcursion = document.querySelector(
            `#excursion-options option[value="${excursionPicture}"]`
        );

        const excursionImageName = selectedExcursion?.textContent.trim();

        const dateWasChanged = Boolean(
            selectedBooking && selectedBooking.excursionDate !== excursionDate
        );
        const nextBookingStatus = dateWasChanged && bookingStatus !== "cancelled"
            ? "rescheduled"
            : bookingStatus;

        const booking = {
            ticketNumber: finalTicketNumber,
            bookingStatus: nextBookingStatus,
            originalExcursionDate: selectedBooking?.originalExcursionDate ||
                (dateWasChanged ? selectedBooking.excursionDate : ""),
            rescheduleHistory: dateWasChanged
                ? [
                    ...(selectedBooking?.rescheduleHistory || []),
                    {
                        from: selectedBooking.excursionDate,
                        to: excursionDate,
                        changedAt: new Date().toISOString()
                    }
                ]
                : (selectedBooking?.rescheduleHistory || []),
            paymentStatus,
            totalPrice: total,
            deposit: paid,
            remainingPayment: total - paid,

            customerName,
            customerSurname,
            customerEmail,
            customerPhone,

            excursion,
            excursionImageName,
            excursionPicture,
            excursionDate,
            departureTime,
            participants: Number(participants),
            location,
            notes
        };

        console.log("Booking created:", booking);


        if (selectedBooking) {
            // UPDATE EXISTING BOOKING
            const updated = updateBooking(booking);

            if (!updated) {
                setFormError("Could not update booking. Please try again.");
                return;
            }

            const pdfGenerated = await downloadTicket(booking);

            onBookingUpdated(booking);
            resetForm();

            if (!pdfGenerated) {
                setFormError(
                    "Booking updated, but PDF generation failed. Please try again."
                );
            }

        } else {
            // CREATE NEW BOOKING
            const bookings = getBookings();

            const alreadyExists = bookings.some(
                existingBooking =>
                    existingBooking.ticketNumber === finalTicketNumber
            );

            if (alreadyExists) {
                setFormError("This ticket number already exists.");
                return;
            }

            const saved = saveBooking(booking);

            if (!saved) {
                setFormError("Could not save the booking. Please try again.");
                return;
            }

            const pdfGenerated = await downloadTicket(booking);

            onBookingSaved(booking);
            resetForm();

            if (!pdfGenerated) {
                setFormError(
                    "Booking saved, but PDF generation failed. Please try again."
                );
            }

        }
    }

    function onBookingDeleted() {
        if (window.confirm("Are you sure?")) {
            const deleted = deleteBooking(selectedBooking.ticketNumber);
            if (!deleted) {
                setFormError("Could not delete the booking. Please try again.");
                return;
            }
            onBookingDeletedFromParent?.(selectedBooking.ticketNumber);
            resetForm();
        } else {
            setFormError("Could not delete the booking. Please try again.");
        }

        return;

    }

    return (
        <form className="booking-form" onSubmit={handleSubmit}>
            <h3>
                {selectedBooking ? "Edit booking" : "New booking"}
            </h3>
            <div className="form-section">
                <h4>Ticket number</h4>
                <div className="form-grid">
                    <div className="ticket-number">
                        <label htmlFor="ticket-number">
                            Ticket number :
                        </label>
                        <input
                            type="number"
                            id="ticket-number"
                            min={1}
                            max={9999}
                            step={1}
                            value={ticketNumber}
                            onChange={(event) => setTicketNumber(event.target.value)}
                            readOnly={Boolean(selectedBooking)}
                        />
                    </div>
                    <div className="booking-status">
                        <span>Booking status : </span>
                        <select
                            id="booking-status"
                            value={bookingStatus}
                            onChange={(event) => setBookingStatus(event.target.value)}
                            required
                        >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="completed">Completed</option>
                            <option value="rescheduled">Rescheduled</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="form-section">
                <h4>Payment</h4>
                <div className="form-grid">
                    <div className="payment-status">
                        <span>Payment status : </span>
                        <select
                            id="payment-status"
                            value={paymentStatus}
                            onChange={(event) => setPaymentStatus(event.target.value)}
                            required
                        >
                            <option value="paid">Paid</option>
                            <option value="partially-paid">Partially paid</option>
                            <option value="unpaid">Unpaid</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="total-price">
                            Total price :
                        </label>
                        <input
                            type="number"
                            id="total-price"
                            placeholder="0"
                            step="0.01"
                            min="0"
                            value={totalPrice}
                            onChange={event => setTotalPrice(event.target.value)}
                            required
                        />
                        <span>€</span>
                    </div>

                    <div className="form-group">
                        <label htmlFor="deposit">
                            Deposit :
                        </label>
                        <input
                            type="number"
                            id="deposit"
                            min="0"
                            step="0.01"
                            value={deposit}
                            onChange={event => setDeposit(event.target.value)}
                        />
                        <span>€</span>
                    </div>
                </div>
            </div>

            <div className="form-section">
                <h4>Customer</h4>

                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="customer-name">
                            Customer name :
                        </label>
                        <input
                            type="text"
                            id="customer-name"
                            value={customerName}
                            onChange={(event) => setCustomerName(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="surname">
                            Customer surname :
                        </label>
                        <input
                            type="text"
                            id="surname"
                            value={customerSurname}
                            onChange={(event) => setCustomerSurname(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="customer-email">
                            Customer email :
                        </label>
                        <input
                            type="email"
                            id="customer-email"
                            placeholder="customer@example.com"
                            value={customerEmail}
                            onChange={(event) => setCustomerEmail(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="customer-phone">
                            Customer phone :
                        </label>
                        <input
                            type="tel"
                            id="customer-phone"
                            placeholder="+1 234 567 890"
                            value={customerPhone}
                            onChange={(event) => setCustomerPhone(event.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="form-section">
                <h4>Activity</h4>
                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="excursion">
                            Excursion :
                        </label>
                        <input
                            id="excursion"
                            value={excursion}
                            onChange={(event) => setExcursion(event.target.value)}
                            required
                        ></input>
                    </div>

                    <div className="form-group">
                        <label htmlFor="excursion-picture">
                            Experience picture :
                        </label>
                        <>
                            <input
                                id="excursion-picture"
                                list="excursion-options"
                                value={excursionPicture}
                                onChange={(event) => setExcursionPicture(event.target.value)}
                                required
                            ></input>
                            <datalist id="excursion-options">
                                <option value="accessible-diving-adventure-at-sea">Accessible Diving Adventure at Sea</option>
                                <option value="bahriyeli-yacht-and-playful-dolphins">Bahriyeli Yacht and Playful Dolphins</option>
                                <option value="camel-caravan-through-mountain-desert">Camel Caravan Through Mountain Desert</option>
                                <option value="catamaran-and-dolphins-at-sea">Catamaran and Dolphins at Sea</option>
                                <option value="champagne-toast-aboard-a-luxury-yacht">Champagne Toast Aboard a Luxury Yacht</option>
                                <option value="classical-rock-spotlight-spectacle">Classical Rock Spotlight Spectacle</option>
                                <option value="coastal-dirt-bike-adventure">Coastal Dirt Bike Adventure</option>
                                <option value="coastal-dust-trail-adventure">Coastal Dust Trail Adventure</option>
                                <option value="coastal-road-trip-adventure">Coastal Road Trip Adventure</option>
                                <option value="coastal-roadtrip-through-paradise">Coastal Roadtrip Through Paradise</option>
                                <option value="coastal-town-overlook-at-golden-hour">Coastal Town Overlook at Golden Hour</option>
                                <option value="diamant-glass-bottom-boat-adventure">Diamant Glass-Bottom Boat Adventure</option>
                                <option value="divers-and-turtle-beneath-blue-waters">Divers and Turtle Beneath Blue Waters</option>
                                <option value="dolphin-watching-yacht-adventure">Dolphin Watching Yacht Adventure</option>
                                <option value="excited-amphibious-cars-on-the-waves">Excited Amphibious Cars on the Waves</option>
                                <option value="flamenco-under-sunset-lights">Flamenco Under Sunset Lights</option>
                                <option value="forest-ropes-course-adventure">Forest Ropes Course Adventure</option>
                                <option value="giant-stride-beneath-mountain-waters">Giant Stride Beneath Mountain Waters</option>
                                <option value="glamorous-cabaret-under-neon-lights">Glamorous Cabaret Under Neon Lights</option>
                                <option value="glittering-cabaret-showgirl-spectacular">Glittering Cabaret Showgirl Spectacular</option>
                                <option value="golden-hour-atv-adventure">Golden Hour ATV Adventure</option>
                                <option value="heart-shaped-dive-at-the-shipwreck">Heart-Shaped Dive at the Shipwreck</option>
                                <option value="hiking-trails-and-volcanic-views">Hiking Trails and Volcanic Views</option>
                                <option value="jet-ski-adventure-along-rugged-cliffs">Jet Ski Adventure Along Rugged Cliffs</option>
                                <option value="jet-ski-race-along-mountainous-coastline">Jet Ski Race Along Mountainous Coastline</option>
                                <option value="joyful-amphibious-cars-racing-at-sea">Joyful Amphibious Cars Racing at Sea</option>
                                <option value="joyful-coastal-roadster-convoy">Joyful Coastal Roadster Convoy</option>
                                <option value="karting-club-tenerife-race-start">Karting Club Tenerife Race Start</option>
                                <option value="kayakers-above-turtle-below">Kayakers Above, Turtle Below</option>
                                <option value="luxury-picnic-aboard-fivestarboat">Luxury Picnic Aboard Fivestarboat</option>
                                <option value="luxury-yacht-cruise-above-the-blue">Luxury Yacht Cruise Above the Blue</option>
                                <option value="luxury-yacht-cruising-with-al-fresco-dining">Luxury Yacht Cruising with Al Fresco Dining</option>
                                <option value="luxury-yacht-day-at-the-resort">Luxury Yacht Day at the Resort</option>
                                <option value="luxury-yacht-dining-by-the-coast">Luxury Yacht Dining by the Coast</option>
                                <option value="luxury-yacht-feast-at-sea">Luxury Yacht Feast at Sea</option>
                                <option value="luxury-yacht-water-slide-adventure">Luxury Yacht Water Slide Adventure</option>
                                <option value="maroon-minibus-among-volcanic-peaks">Maroon Minibus Among Volcanic Peaks</option>
                                <option value="medieval-joust-beneath-heraldic-banners">Medieval Joust Beneath Heraldic Banners</option>
                                <option value="modern-powerboat-along-rugged-cliffs">Modern Powerboat Along Rugged Cliffs</option>
                                <option value="nautilus-encounter-beneath-the-dive-boat">Nautilus Encounter Beneath the Dive Boat</option>
                                <option value="ocean-fishing-adventure-with-marlin-and-tuna">Ocean Fishing Adventure with Marlin and Tuna</option>
                                <option value="riders-along-the-mountain-trail">Riders Along the Mountain Trail</option>
                                <option value="sailboat-and-dolphins-at-sea">Sailboat and Dolphins at Sea</option>
                                <option value="sky-experience-coastal-helicopter-tour">Sky Experience Coastal Helicopter Tour</option>
                                <option value="skyline-yacht-along-tenerife-coast">Skyline Yacht Along Tenerife Coast</option>
                                <option value="stargazers-beneath-the-milky-way">Stargazers Beneath the Milky Way</option>
                                <option value="sunny-coastal-parasailing-adventure">Sunny Coastal Parasailing Adventure</option>
                                <option value="sunny-coastal-tuk-tuk-adventure">Sunny Coastal Tuk-Tuk Adventure</option>
                                <option value="sunny-ocean-paddleboarding-duo">Sunny Ocean Paddleboarding Duo</option>
                                <option value="sunny-seaside-yacht-adventure">Sunny Seaside Yacht Adventure</option>
                                <option value="sunset-mustang-roadtrip-adventure">Sunset Mustang Roadtrip Adventure</option>
                                <option value="tandem-paragliding-over-teide-coast">Tandem paragliding over Teide coast</option>
                                <option value="tenerife-volcanic-road-collage">Tenerife Volcanic Road Collage</option>
                                <option value="thrilling-coastal-paramotor-adventure">Thrilling Coastal Paramotor Adventure</option>
                                <option value="thrilling-coastal-towable-adventures">Thrilling Coastal Towable Adventures</option>
                                <option value="thrilling-wildlife-park-adventures">Thrilling Wildlife Park Adventures</option>
                                <option value="tropical-waterpark-adventure-collage">Tropical Waterpark Adventure Collage</option>
                                <option value="ultimate-motocross-racing-montage">Ultimate Motocross Racing Montage</option>
                                <option value="vibrant-catamaran-cruise-with-dolphin">Vibrant Catamaran Cruise with Dolphin</option>
                                <option value="vibrant-flamenco-by-sunset-waters">Vibrant Flamenco by Sunset Waters</option>
                                <option value="vibrant-twin-ticket-waterpark-collage">Vibrant Twin Ticket Waterpark Collage</option>
                                <option value="vibrant-water-sports-adventure-collage">Vibrant Water Sports Adventure Collage</option>
                                <option value="viking-longship-adventure-at-sea">Viking Longship Adventure at Sea</option>
                                <option value="volcanic-off-road-adventure-collage">Volcanic Off-Road Adventure Collage</option>
                                <option value="yacht-above-dolphins-below">Yacht Above, Dolphins Below</option>
                                <option value="yacht-and-dolphins-off-the-volcanic-coast">Yacht and Dolphins off the Volcanic Coast</option>
                                <option value="yellow-submarine-coastal-adventure">Yellow Submarine Coastal Adventure</option>
                            </datalist>
                        </>
                    </div>

                    <div className="form-group">
                        <label htmlFor="date">
                            Excursion date :
                        </label>
                        <input
                            type="date"
                            id="date"
                            value={excursionDate}
                            onChange={event => setExcursionDate(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="time">
                            Departure time :
                        </label>
                        <input
                            type="time"
                            id="time"
                            value={departureTime}
                            onChange={event => setDepartureTime(event.target.value)}
                        />
                    </div>


                    <div className="form-group">
                        <label htmlFor="participants">
                            Number of people :
                        </label>
                        <input
                            type="number"
                            id="participants"
                            min="1"
                            value={participants}
                            onChange={event => setParticipants(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="location">
                            Location:
                        </label>
                        <input
                            type="text"
                            id="location"
                            placeholder="Enter location"
                            value={location}
                            onChange={event => setLocation(event.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="form-section">
                <h3>Additional information</h3>
                <label htmlFor="notes">
                    Booking notes :
                </label>
                <textarea
                    id="notes"
                    placeholder=" Important information"
                    rows="3"
                    value={notes}
                    onChange={event => setNotes(event.target.value)}
                />
            </div>

            {formError && (
                <p className="form-error" role="alert">
                    {formError}
                </p>
            )}
            <div className="form-actions">
                {selectedBooking && (
                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => {
                            onBookingDeleted();
                        }}
                    >
                        Delete Booking
                    </button>
                )}

                <span className="spacer"></span>

                {selectedBooking && (
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => {
                            resetForm();
                            onCancelEdit();
                        }}
                    >
                        Cancel editing
                    </button>
                )}

                {!selectedBooking && (
                    <button
                        type="button"
                        className="clear-button"
                        onClick={resetForm}
                    >
                        Clear form
                    </button>
                )}

                <span className="spacer"></span>

                <button type="submit" className="primary-button">
                    {selectedBooking ? "Update booking" : "Generate ticket"}
                </button>
            </div>

        </form>
    );
}

export default BookingForm;