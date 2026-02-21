# Simple Card List Application

This is a simple full-stack card list application built with:

-   React (Frontend)
-   Material UI
-   Node.js + Express (Backend)

The app displays a list of products as cards. Each card shows:

-   Image
-   Name
-   Description
-   Price

Users can delete a product, and the deletion is handled by the backend.

------------------------------------------------------------------------

## How to Run

### 1. Start Backend

``` bash
cd StarterCode/backend
npm install
node index.js
```

Backend runs on:

http://localhost:5001

You can test the API:

http://localhost:5001/api/products

------------------------------------------------------------------------

### 2. Start Frontend

Open a new terminal:

``` bash
cd StarterCode/frontend
npm install
npm start
```

Frontend runs on:

http://localhost:3000

------------------------------------------------------------------------

## API Endpoints

### GET /api/products

Returns the product list.

### DELETE /api/products/:id

Deletes a product by id.

------------------------------------------------------------------------

## Notes

-   Product data is stored in memory.
-   Restarting the backend will reset the product list.
-   Images are generated using random Picsum URLs.

------------------------------------------------------------------------

Wenli Fei\
Software Engineering Assignment
