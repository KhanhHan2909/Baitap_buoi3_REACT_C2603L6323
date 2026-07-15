import { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    title: '',
    price: '',
    image: '',
    description: 'default',
    category: 'default'
  });

  const loadData = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error, "error");
    }
  }

  const addProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const title = formData.get('title');
    const price = formData.get('price');
    const image = formData.get('image');

    try {
        const response = await axios.post("https://fakestoreapi.com/products", {
          title: newProduct.title,
          price: parseFloat(newProduct.price),
          image: newProduct.image,
          description: newProduct.description,
          category: newProduct.category
        });
        
        setProducts([response.data, ...products]);

        e.target.reset();

        alert("New product added successfully!");
      } catch (error) {
        alert("Failed to add new product.");
      }
  };

  useEffect(() => {
    loadData();
  }, []);

  const productRemove = (id) => {
    setProducts(products.filter(prod => prod.id !== id));
    alert("Product removed successfully!");
  };

  return(
    <div className="whole-page">
      <div className="products-show">
        {products.map((prod) => (
          <span className="product-card">
            <img src={prod.image}/>
            <label className="title">{prod.title}</label>
            <label className="price">{prod.price}</label>
            <button onClick={() => productRemove(prod.id)}>Remove</button>
          </span>
        ))}
      </div>
      <div className="add-product">
        <h2>Add new product</h2>
        <form onSubmit={addProduct} className="add-product-form">
          <div className="form-group">
            <label htmlFor="title">Product Name:</label>
            <input
              type="text"
              name="title"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="price">Price ($):</label>
            <input
              type="number"
              step="0.01"
              name="price"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="image">Image Link:</label>
            <input
              type="url"
              name="image"
              required
            />
          </div>
          <button type="submit" className="btn-submit">Add new product</button>
        </form>
      </div>
    </div>
  );
}

export default App
