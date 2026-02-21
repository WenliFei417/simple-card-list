const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

//I made the server listen on a configurable port, defaulting to 5001, because 5000 was already in use on my machine.
const PORT = process.env.PORT || 5001;

app.use(express.json());

//implement the CORS config
//I configured CORS to allow the React frontend running on port 3000 to communicate with the backend server on port 5001, since browsers block cross-origin requests by default.
app.use(
  cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    methods: ['GET', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

//products array
let products = [
    { id: 1, name: 'Product 1', description: 'description 1', price: 100, imageUrl: '' },
    { id: 2, name: 'Product 2', description: 'description 2', price: 200, imageUrl: '' },
    { id: 3, name: 'Product 3', description: 'description 3', price: 300, imageUrl: '' },
    { id: 4, name: 'Product 4', description: 'description 4', price: 150, imageUrl: '' },
    { id: 5, name: 'Product 5', description: 'description 5', price: 500, imageUrl: '' },
    { id: 6, name: 'Product 6', description: 'description 6', price: 50, imageUrl: '' },
];

//function to generate a url for getting a random image from picsum
const fetchImageUrl = () => {
    return `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`;
};

//implement the get api for getting products
//When the frontend sends a GET request to /api/products, the server returns the list of products with randomly generated image URLs in JSON format.
app.get('/api/products', (req, res) => {
    const productsWithImages = products.map((p) => ({
        ...p,
        imageUrl: fetchImageUrl(),
    }));

    return res.json(productsWithImages);
});

//implement the delete api for deleting a product by Id
app.delete('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);

    //I added basic input validation and return a 400 error if the id is not a valid number.
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'Invalid product id' });
    }
    
    //I delete an item by filtering the in-memory array and reassigning it.
    const beforeCount = products.length;
    products = products.filter((p) => p.id !== id);

    //“If the array length doesn’t change after filtering, it means the product id didn’t exist, so I return a 404
    if (products.length === beforeCount) {
        return res.status(404).json({ message: 'Product not found' });
    }

    //After a successful delete, I return a small JSON response confirming the deleted id.
    return res.json({ message: 'Deleted', id });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
