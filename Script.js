
script.js

document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault(); // منع إعادة تحميل الصفحة عند الضغط على Submit

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;

    // تخزين البيانات مؤقتًا على المتصفح
    localStorage.setItem('BIA_name', name);
    localStorage.setItem('BIA_phone', phone);
    localStorage.setItem('BIA_email', email);

    // رسالة نجاح للطالب
    document.getElementById('successMsg').textContent = 
        "Thank you! You can now access the reviews.";

    // إعادة ضبط النموذج
    document.getElementById('signupForm').reset();
});