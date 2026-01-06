export function contactLoad () {
    const container = document.querySelector("#content");
    const contact = document.createElement("p");
    container.appendChild(contact);
    contact.textContent = `Contact Us

📍 Address:
Burger Barn
123 Food Street, City Center
Mumbai, Maharashtra - 400001

📞 Phone:
+91 98765 43210

📧 Email:
contact@burgerbarn.in

🕒 Hours:
Monday - Sunday
10:00 AM - 11:00 PM

🌐 Website:
www.burgerbarn.in

📱 Social Media:
Instagram: @burgerbarn
Facebook: Burger Barn`;
}