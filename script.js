// Initial Values
let water = 80;
let electricity = 65;
let hospital = 45;
let school = 92;
let waste = 70;

// Update Dashboard Every 5 Seconds
setInterval(updateDashboard, 5000);

function updateDashboard() {

    // Random Values

    water = Math.floor(Math.random() * 101);
    electricity = Math.floor(Math.random() * 101);
    hospital = Math.floor(Math.random() * 60) + 1;
    school = Math.floor(Math.random() * 21) + 80;
    waste = Math.floor(Math.random() * 101);

    // Display Values

    document.getElementById("water").innerHTML = water + "%";
    document.getElementById("electricity").innerHTML = electricity + "%";
    document.getElementById("hospital").innerHTML = hospital + " / 60";
    document.getElementById("school").innerHTML = school + "%";
    document.getElementById("waste").innerHTML = waste + "%";

    // Road Condition

    let roadCondition;

    if (Math.random() > 0.7)
        roadCondition = "Needs Repair";
    else
        roadCondition = "Good";

    document.getElementById("road").innerHTML = roadCondition;

    // Notifications

    let notification = "";

    if (water < 30)
        notification = "🚨 Water level is very low.";

    else if (electricity > 90)
        notification = "⚠ High electricity usage detected.";

    else if (waste > 80)
        notification = "🗑 Waste bins are almost full.";

    else if (hospital > 55)
        notification = "🏥 Hospital occupancy is very high.";

    else if (school < 85)
        notification = "🏫 School attendance is below average.";

    else if (roadCondition == "Needs Repair")
        notification = "🛣 Road damage reported.";

    else
        notification = "✅ All village services are operating normally.";

    addNotification(notification);
}


// Add Notification

function addNotification(message) {

    let list = document.getElementById("notificationList");

    let item = document.createElement("li");

    item.innerHTML = message;

    list.prepend(item);

    // Keep only the latest 5 notifications

    if (list.children.length > 5)
        list.removeChild(list.lastChild);
}