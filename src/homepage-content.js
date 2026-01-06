import pic from "./image.jpg";


export function pageLoad() {
   const container = document.querySelector("#content");

    function createNewElement(parent,child) {
        const element = document.createElement(`${child}`);
        parent.appendChild(element);
        return element;
    }

    const imgContainer = createNewElement(container,"div");
    const image = createNewElement(imgContainer, "img");
    image.src = pic;
    image.alt = "Image of a Burger";
    
    const heading = createNewElement(container, "h1");
    heading.textContent = "Burger Barn";

    const para = createNewElement(container, "p");
    para.textContent = `Burger Barn is a quick-service restaurant serving fresh, tasty, and affordable food for everyone. We focus on classic burgers, crispy sides, and refreshing drinks made with quality ingredients and bold flavors.

Our menu is designed to offer something for all tastes, including vegetarian and chicken options, while keeping prices budget-friendly. Whether you’re grabbing a quick bite, hanging out with friends, or picking up a meal on the go, Burger Barn is all about fast service, great taste, and good value.

At Burger Barn, we believe good food doesn’t have to be complicated—just fresh, satisfying, and made right every time.`;

}

