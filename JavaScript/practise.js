const booking = {
  customerName: "Aljaz Horvat",
  excursion: "Whale Watching",
  date: "2026-12-11",
  pricePerPerson: 50,
  participants: 11,
};

const totalPrice = booking.pricePerPerson * booking.participants;  

const output = () => {
    console.log("Customer:", booking.customerName);
    console.log("Excursion:", booking.excursion);
    console.log("Date:", booking.date);
    console.log("Total price:", totalPrice);
};

output();
