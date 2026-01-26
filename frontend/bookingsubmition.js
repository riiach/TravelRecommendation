document.getElementById("booking-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const bookingDate = document.getElementById("bookingDate").value;   // "YYYY-MM-DD"
  const bookingTimes = document.getElementById("bookingTimes").value; // JSON string like ["10:00","11:00"]

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const countryCode = document.getElementById("country-code").value;
  const phoneNum = document.getElementById("phoneNum").value;
  const message = document.getElementById("message").value;

  const responseMsg = document.getElementById("response");

  // validate date/time picked from calendar
  if (!bookingDate) {
    responseMsg.textContent = "Please choose a date first.";
    responseMsg.style.color = "red";
    return;
  }

  let timesArr = [];
  try {
    timesArr = JSON.parse(bookingTimes || "[]");
  } catch {
    timesArr = [];
  }

  if (!timesArr.length) {
    responseMsg.textContent = "Please choose at least one time slot.";
    responseMsg.style.color = "red";
    return;
  }

  // validate contact
  if (!countryCode || !phoneNum.trim()) {
    responseMsg.textContent = "Please select a country code and enter phone number.";
    responseMsg.style.color = "red";
    return;
  }

const apiURL = 
    (window.location.hostname === "localhost"
        ? "http://localhost:5000/contactus"
        : "https://travelrecommendation-tl40.onrender.com/booking"
    ).trim();

  try {
    const res = await fetch(apiURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingDate,
        bookingTimes: timesArr,
        name,
        email,
        countryCode,
        phoneNum,
        message,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      responseMsg.textContent = "Booking submitted!";
      responseMsg.style.color = "#444444";
      e.target.reset();
    } else {
      responseMsg.textContent = data.message || "Failed to send. Please try again.";
      responseMsg.style.color = "red";
    }
  } catch (err) {
    console.error(err);
    responseMsg.textContent = "Error. Please refresh the page and try again.";
    responseMsg.style.color = "red";
  }
});
