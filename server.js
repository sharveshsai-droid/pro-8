async function submitForm() {
    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let mobile = document.getElementById("mobile").value;
    let complaint = document.getElementById("complaint").value;

    let response = await fetch("http://localhost:5000/submit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            address,
            mobile,
            complaint
        })
    });

    let data = await response.json();

    document.getElementById("output").innerText =
        "Thank you " + name + ". Complaint sent to " + data.department;

    nextStep(3);
}