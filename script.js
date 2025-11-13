document.addEventListener('DOMContentLoaded', () => {
    // अपनी UPI ID और नाम यहाँ डालें
    const upiId = '7070741415@ybl';
    const creatorName = 'Kundan'; // आप यहाँ अपना नाम या चैनल का नाम डाल सकते हैं
    
    // HTML Elements को प्राप्त करना
    const upiDonateButton = document.getElementById('upiDonateButton');
    const amountInput = document.getElementById('amount');
    const amountButtons = document.querySelectorAll('.amount-btn');

    // 1. पूर्व-निर्धारित राशि बटन (Preset Amount Buttons) को सेट करना
    amountButtons.forEach(button => {
        button.addEventListener('click', () => {
            amountInput.value = button.getAttribute('data-amount');
        });
    });

    // 2. दान बटन पर क्लिक होने पर UPI लिंक बनाना
    upiDonateButton.addEventListener('click', () => {
        let amount = amountInput.value;
        
        // सुनिश्चित करें कि राशि 1 से ज़्यादा हो
        if (amount === '' || parseFloat(amount) <= 0) {
            amount = '1'; // अगर राशि खाली हो या 0 हो, तो कम से कम ₹1 सेट करें (ताकि लिंक बने)
        }

        // UPI डीप-लिंक फ़ॉर्मेट बनाना (UPI Deep-Link Format)
        // note (tn) field में आप दान का उद्देश्य डाल सकते हैं
        const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(creatorName)}&am=${amount}&cu=INR&tn=${encodeURIComponent("Donation for Good Work")}`;
        
        // यूज़र को रीडायरेक्ट करें
        window.location.href = upiLink;
    });
});
