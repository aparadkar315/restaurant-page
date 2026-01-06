export function menuLoad() {
    const container = document.querySelector("#content");
    const menu = document.createElement("p");
    container.appendChild(menu);
    menu.textContent = `🍔 Burger Barn - Pricing (₹)

Burgers

Classic Barn Burger - ₹99

Cheeseburger Deluxe - ₹119

Double Stack - ₹159

BBQ Bacon Burger* - ₹169

Veggie Crunch Burger - ₹109


*Bacon can be chicken/veg bacon depending on location.


🍗 Chicken

Crispy Chicken Sandwich - ₹129

Spicy Chicken Sandwich - ₹139

Chicken Nuggets

6-piece - ₹99

10-piece - ₹149


Chicken Tenders

3-piece - ₹129

5-piece - ₹179


🍟 Sides

French Fries

Small - ₹69

Medium - ₹89

Large - ₹109

Cheese Fries - ₹129

Onion Rings - ₹119

Side Salad - ₹99


🌯 Wraps

Chicken Caesar Wrap - ₹139

Spicy Veggie Wrap - ₹119


🥤 Drinks

Soft Drinks

Small - ₹49

Medium - ₹69

Large - ₹89

Milkshakes - ₹129

Iced Tea / Lemon Iced Tea - ₹69

Bottled Water - ₹30


🍦 Desserts

Soft-Serve Cone - ₹49

Ice Cream Sundae - ₹79

Chocolate Chip Cookie - ₹39


⭐ Combo Deals

Burger Combo (Any burger + medium fries + medium drink) - + ₹99

Chicken Combo (Any chicken sandwich + fries + drink) - + ₹99

Kids Meal (Nuggets or veg burger, small fries, small drink) - ₹149
`;

}