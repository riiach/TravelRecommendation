document.getElementById('contact-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const responseMsg = document.getElementById('response');
    
    // Determine API URL based on environment
    const apiURL = 
        (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
            ? "http://localhost:5000/contactus"
            : "https://travelrecommendation-tl40.onrender.com/contactus"
        );

    console.log('Sending request to:', apiURL); // Debug log

    try {
        const res = await fetch(apiURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, message })
        });

        const data = await res.json();

        if (res.ok) {
            responseMsg.textContent = "Message sent successfully!";
            responseMsg.style.color = "#444444";
            // Clear form
            document.getElementById('contact-form').reset();
        } else {
            responseMsg.textContent = data.message || "Failed to send. Please try again.";
            responseMsg.style.color = "red";
        }
    } catch (err) {
        console.error('Fetch error:', err);
        responseMsg.textContent = "Network error. Please check your connection and try again.";
        responseMsg.style.color = "red";
    }
});