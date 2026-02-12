function calculateAge() {
    // Get the date of birth input value
    const dobInput = document.getElementById('dob').value;
    
    // Check if the input is empty or invalid
    if (!dobInput) {
        alert("Please enter a valid date of birth.");
        return;
    }

    const dob = new Date(dobInput);
    const currentDate = new Date();

    // Check if the date of birth is in the future
    if (dob > currentDate) {
        alert("Date of birth cannot be in the future.");
        return;
    }

    let years = currentDate.getFullYear() - dob.getFullYear();
    let months = currentDate.getMonth() - dob.getMonth();
    let days = currentDate.getDate() - dob.getDate();

    // Adjust months and years if the current date is before the birth date this year
    if (months < 0 || (months === 0 && days < 0)) {
        years--;
        months = (months + 12) % 12; // Ensure months is positive
    }

    // Adjust days if the current day is before the birth day this month
    if (days < 0) {
        // Get the number of days in the previous month
        const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days = lastMonth.getDate() - dob.getDate() + currentDate.getDate();
        months--; // Adjust month after borrowing days
    }

    // Display the result
    document.getElementById('ageResult').textContent = 
        `Your age is ${years} years, ${months} months, and ${days} days old.`;
}