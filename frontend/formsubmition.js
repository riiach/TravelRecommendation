document.getElementById('contact-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const responseMsg = document.getElementById('response');
    
    const apiURL = 
        (window.location.hostname === "localhost"
            ? "http://localhost:5000/contactus"
            : "https://travelrecommendation-tl40.onrender.com/contactus"
        ).trim();

    try {
        const res = await fetch(apiURL, {
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({ name, email, message })
        });

        const data = await res.json();

        if (res.ok) {
            responseMsg.textContent = "Message sent!";
            responseMsg.style.color = "#444444";
        } else {
            responseMsg.textContent = "Failed to send. Please try again.";
            responseMsg.style.color = "red";
        }
    } catch (err) {
        console.error(err);
        responseMsg.textContent = "Error. Please refresh the page and try again.";
        responseMsg.style.color = "red";
    }
});