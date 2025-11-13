document.addEventListener('DOMContentLoaded', () => {
    // अपनी UPI ID और नाम यहाँ डालें
    const upiId = '7070741415@ybl';
    const creatorName = 'Kundan'; // अपना नाम यहाँ डालें
    
    // HTML Elements को प्राप्त करना
    const upiDonateButton = document.getElementById('upiDonateButton');
    const amountInput = document.getElementById('amount');
    const amountButtons = document.querySelectorAll('.amount-btn');
    const qrCodeImage = document.getElementById('qrCodeImage'); // नया QR कोड इमेज एलिमेंट

    // QR कोड बनाने का फंक्शन
    function generateQrCode(amount) {
        // सुनिश्चित करें कि राशि 1 से ज़्यादा हो
        if (parseFloat(amount) <= 0 || amount === '') {
            amount = '1'; 
        }
        
        // UPI डीप-लिंक डेटा (QR कोड इसी लिंक को एम्बेड करेगा)
        let qrData = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(creatorName)}&am=${amount}&cu=INR&tn=${encodeURIComponent("Donation for Good Work")}`;
        
        // Google Chart API का उपयोग करके QR कोड इमेज बनाना
        const qrApiUrl = `https://chart.googleapis.com/chart?chs=200x200&cht=qr&chl=${encodeURIComponent(qrData)}`;
        
        qrCodeImage.src = qrApiUrl;
    }

    // 1. पूर्व-निर्धारित राशि बटन (Preset Amount Buttons) को सेट करना
    amountButtons.forEach(button => {
        button.addEventListener('click', () => {
            const amount = button.getAttribute('data-amount');
            amountInput.value = amount;
            generateQrCode(amount); // राशि बदलने पर QR कोड अपडेट करें
        });
    });

    // 2. जब राशि इनपुट फ़ील्ड बदलता है (मैनुअल इनपुट)
    amountInput.addEventListener('input', () => {
        generateQrCode(amountInput.value);
    });

    // 3. दान बटन पर क्लिक होने पर (पुराना UPI लिंक, जो अब भी मोबाइल पर काम कर सकता है)
    upiDonateButton.addEventListener('click', () => {
        let amount = amountInput.value || '1';
        const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(creatorName)}&am=${amount}&cu=INR&tn=${encodeURIComponent("Donation for Good Work")}`;
        window.location.href = upiLink; 
    });
    
    // 4. पेज लोड होने पर डिफ़ॉल्ट QR कोड बनाएं
    generateQrCode(amountInput.value || '500'); 
    
    // UPI ID कॉपी करने का ग्लोबल फ़ंक्शन
    window.copyUpiId = function() {
        navigator.clipboard.writeText(upiId).then(() => {
            alert("UPI ID कॉपी हो गई है: " + upiId + ". अब आप इसे अपने UPI ऐप में पेस्ट करके भुगतान कर सकते हैं।");
        }, (err) => {
             alert("कॉपी नहीं हो सका। कृपया इसे लिखकर पेस्ट करें: " + upiId);
        });
    }
});
