import { useState } from "react";

function BookingForm() {
    const [formError, setFormError] = useState("");
    // PAYMENT
    const [paymentStatus, setPaymentStatus] = useState("unpaid");
    const [totalPrice, setTotalPrice] = useState("");
    const [deposit, setDeposit] = useState(0);
    const remainingPayment = Number(totalPrice || 0) - Number(deposit || 0);
    // CUSTOMER
    const [customerName, setCustomerName] = useState("");
    const [customerSurname, setCustomerSurname] = useState("");
    const [customerEmail, setCustomerEmail] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");
    // EXCURSION DETAILS
    const [excursion, setExcursion] = useState("");
    const [excursionDate, setExcursionDate] = useState("");
    const [departureTime, setDepartureTime] = useState("");
    const [participants, setParticipants] = useState("1");
    const [location, setLocation] = useState("");

    const [notes, setNotes] = useState("");

   // console.log(customerName);
    //console.log(customerSurname);
    //console.log(excursion);
    //console.log(customerEmail);
    //console.log(customerPhone);

function resetForm() {
    // Payment
    setPaymentStatus("unpaid");
    setTotalPrice("");
    setDeposit(0);

    // Customer
    setCustomerName("");
    setCustomerSurname("");
    setCustomerEmail("");
    setCustomerPhone("");

    // Excursion
    setExcursion("");
    setExcursionDate("");
    setDepartureTime("");
    setParticipants("1");
    setLocation("");

    // Additional information
    setNotes("");

    // Errors
    setFormError("");
}

function handleSubmit(event) {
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

    // If all checks pass, remove the old error
    setFormError("");

    const booking = {
        paymentStatus,
        totalPrice: total,
        deposit: paid,
        remainingPayment: total - paid,

        customerName,
        customerSurname,
        customerEmail,
        customerPhone,

        excursion,
        excursionDate,
        departureTime,
        participants: Number(participants),
        location,
        notes
    };

    console.log("Booking created:", booking);
}

    return (
        <form className="booking-form" onSubmit={handleSubmit}>
                <h3>Excursion details</h3>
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
                            value = {customerName}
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
                            value = {customerSurname}
                            onChange = {(event) => setCustomerSurname(event.target.value)}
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
                            value = {customerEmail}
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
                            value = {customerPhone}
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
                            Experience :
                            </label>
                            <select 
                            id="excursion" 
                            value = {excursion}
                            onChange = {(event) => setExcursion(event.target.value)}
                            required
                            >
                                <option value="" disabled>
                                    Select an experience
                                </option>
                                <option value="whale-watching">
                                    Whale watching
                                </option>
                                <option value="boat-trip">
                                    Boat trip
                                </option>
                                <option value="private-tour">
                                    Private tour
                                </option>
                            </select>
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
                <button
                type="button"
                className="secondary-button"
                onClick={resetForm}
                >
                    Clear form
                </button>

                <span className="spacer"></span>
                
                <button type="submit" className="primary-button">
                Generate ticket
                </button>
            </div>

        </form>
    );
}

export default BookingForm;
