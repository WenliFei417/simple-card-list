//I used React hooks for state and lifecycle, Axios for API calls, and Material UI components to build a responsive card layout.
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const ProductList = () => {
  //I keep the product list in React state, and I also track a loading flag so the UI can show a loading message while data is being fetched.
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  //implement the get products function
  //I fetch products from the backend API using Axios, store them in React state, and use try/catch/finally to handle errors and update the loading state properly.
  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  //implement the delete function
  const handleDelete = async (id) => {
    //Assume deletion will succeed to provide a faster user experience.
    setProducts((prev) => prev.filter((p) => p.id !== id));
    try {
      await axios.delete(`/api/products/${id}`);
    } catch (err) {
      console.error('Failed to delete product', err);
      await fetchProducts();
    }
  };

  //I use useEffect with an empty dependency array so the product list is fetched once when the page loads.
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Container
      maxWidth="md"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
      }}
    >
      <Grid container spacing={2} justifyContent="center">
        {loading && (
          <Grid item xs={12}>
            <Typography align="center">Loading...</Typography>
          </Grid>
        )}

        {!loading && products.length === 0 && (
          <Grid item xs={12}>
            <Typography align="center">No products.</Typography>
          </Grid>
        )}

        {products.map((p) => (
          <Grid item key={p.id} xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', position: 'relative' }}>
              <IconButton
                aria-label="delete"
                onClick={() => handleDelete(p.id)}
                sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}
              >
                <DeleteIcon />
              </IconButton>

              <CardMedia component="img" height="160" image={p.imageUrl} alt={p.name} />

              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {p.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {p.description}
                </Typography>
                <Typography variant="subtitle1">${p.price}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default ProductList;