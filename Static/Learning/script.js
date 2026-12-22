
document.addEventListener("DOMContentLoaded", function () {

    // Check JavaScript connection
    document.getElementById("jsStatus").textContent = "Working";

    // Test button
    const button = document.getElementById("testButton");

    button.addEventListener("click", function () {

        document.getElementById("result").textContent =
            "Congratulations! JavaScript is working perfectly!";

        button.textContent = "Test Successful!";

    });

});
