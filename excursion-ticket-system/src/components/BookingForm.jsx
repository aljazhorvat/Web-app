
function BookingForm() {
  return (
    <form className="booking-form">

        <div className="form-section">
            <h2>Excursion details</h2>

            <div className="form-grid">
                <p>Payment status : </p>
                <div className="form-group">
                    <label htmlFor="total-price">
                        Total price : 
                    </label>
                    <input
                        type="number"
                        id="total-price"
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                    />
                    <label htmlFor="total-price" className="currency">
                    €
                    </label>
                </div>    

                <div className="form-group">
                    <label htmlFor="deposit">
                        Deposit : 
                    </label>
                    <input
                        type="number"
                        id="deposit"
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                    />
                    <label htmlFor="deposit" className="currency">
                    €
                    </label>
                </div>

                <div className="form-group">
                    <label htmlFor="unpaid-amount">
                        Unpaid amount : 
                    </label>
                    <input
                        type="number"
                        id="unpaid-amount"
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                    />
                    <label htmlFor="unpaid-amount" className="currency">
                    €
                    </label>
                </div>
            </div>

            <div className="form-grid">
                <p>Activity : </p>
                <div className="form-group">
                    <label htmlFor="excursion">
                    Experience :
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
                    Excursion date :
                    </label>
                    <input
                    type="date"
                    id="date"
                    required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="time">
                    Departure time :
                    </label>
                    <input
                    type="time"
                    id="time"
                    required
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
                    defaultValue="1"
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
                    required
                    />
                </div>
            </div>
        </div>

        <div className="form-section">
            <h2>Additional information</h2>

            <div className="form-group">
                <label htmlFor="notes">
                    Booking notes :
                </label>
                <textarea
                    id="notes"
                    placeholder=" Important information"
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
