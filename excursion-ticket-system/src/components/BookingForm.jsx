
function BookingForm() {
  return (
    <form className="booking-form">

        <div className="form-section">
            <h2>Customer information</h2>

            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="customerName">
                        Customer name *
                    </label>
                    <input
                    type="text"
                    id="customerName"
                    placeholder="Enter customer name"
                    required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="phone">
                    Phone number *
                    </label>
                    <input
                    type="tel"
                    id="phone"
                    placeholder="+34 600 000 000"
                    required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">
                    Email address
                    </label>
                    <input
                    type="email"
                    id="email"
                    placeholder="customer@email.com"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="participants">
                    Number of participants *
                    </label>
                    <input
                    type="number"
                    id="participants"
                    min="1"
                    defaultValue="1"
                    required
                    />
                </div>
            </div>
        </div>

        <div className="form-section">
            <h2>Excursion details</h2>

            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="excursion">
                    Experience *
                    </label>
                    <select id="excursion" defaultValue="" required>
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
                    Excursion date *
                    </label>
                    <input
                    type="date"
                    id="date"
                    required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="time">
                    Departure time *
                    </label>
                    <input
                    type="time"
                    id="time"
                    required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="price">
                    Total price (€) *
                    </label>
                    <input
                    type="number"
                    id="price"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    required
                    />
                </div>
            </div>
        </div>

        <div className="form-section">
            <h2>Additional information</h2>

            <div className="form-group">
            <label htmlFor="notes">
                Booking notes
            </label>
            <textarea
                id="notes"
                placeholder="Any additional information..."
                rows="4"
            />
            </div>
        </div>

        <div className="form-actions">
            <button type="reset" className="secondary-button">
            Clear form
            </button>

            <button type="button" className="primary-button">
            Generate ticket
            </button>
        </div>

    </form>
  );
}

export default BookingForm;
