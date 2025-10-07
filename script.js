 document.addEventListener('DOMContentLoaded', () => {

    console.log("Website is ready to fetch data!");

    // FAKE BACKEND DATA: This array of objects is our database simulation.
    // In a real application, this data would come from a server.
    const products = [
        {
            name: "Classic Crewneck Tee",
            price: "$25.00",
            imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800"
        },
        {
            name: "Slim Fit Denim Jeans",
            price: "$75.00",
            imageUrl: "https://images.unsplash.com/photo-1602293589914-9FF09f4da1c4?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800"
        },
        {
            name: "Utility Canvas Jacket",
            price: "$120.00",
            imageUrl: "https://images.unsplash.com/photo-1591047139829-d916b67ea7c7?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800"
        },
        {
            name: "Ribbed Knit Dress",
            price: "$80.00",
            imageUrl: "https://images.unsplash.com/photo-1595138130381-62a2a613063f?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800"
        }
    ];

    // Select the container where we will display the products
    const productGrid = document.querySelector('.product-grid');

    // Function to display products on the page
    function displayProducts() {
        // Clear any existing content in the grid
        productGrid.innerHTML = '';

        // Loop through each product in our data array
        products.forEach(product => {
            // For each product, create an HTML string for its card
            const productCardHTML = `
                <div class="product-card">
                    <img src="${product.imageUrl}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price}</p>
                </div>
            `;
            
            // Add the new card's HTML to the grid
            productGrid.innerHTML += productCardHTML;
        });
    }

    // Call the function to display the products when the page loads
    displayProducts();

});