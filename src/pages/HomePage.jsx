import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setCategoryFilter, setCurrentPage } from '../redux/productSlice'; 
import { addToCart } from '../redux/cartSlice';

const PRODUCTS_PER_PAGE = 10; 

function HomePage() {
    const dispatch = useDispatch();
    
    const { 
        items, 
        categories, 
        loading, 
        error, 
        selectedCategory, 
        currentPage 
    } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProducts(100)); 
    }, [dispatch]);

    const filteredProducts = useMemo(() => {
        if (selectedCategory === 'All' || !selectedCategory) {
            return items;
        }
        return items.filter(product => product.category === selectedCategory);
    }, [items, selectedCategory]);

    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;

    const currentProducts = useMemo(() => {
        return filteredProducts.slice(startIndex, endIndex);
    }, [filteredProducts, startIndex, endIndex]);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    };

    const handleCategoryChange = (category) => {
        dispatch(setCategoryFilter(category));
    };

    const handlePageChange = (page) => {
        if (page > 0 && page <= totalPages) {
            dispatch(setCurrentPage(page));
        }
    };

    if (loading) return <div className="loading">Loading products...</div>;
    if (error) return <div className="error-message">Error: {error}</div>;

    return (
        <div className="home-page">
            <h2>Our Products</h2>

            <div className="filter-controls">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => handleCategoryChange(category)}
                        className={selectedCategory === category ? 'active' : ''}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="products-grid">
                {currentProducts.map((product) => (
                    <div key={product.id} className="product-card">
                        <img src={product.thumbnail} alt={product.title} />
                        <h3>{product.title}</h3>
                        <p>${product.price}</p>
                        <button onClick={() => handleAddToCart(product)}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
            
            {totalPages > 1 && (
                <div className="pagination-controls">
                    <button 
                        onClick={() => handlePageChange(currentPage - 1)} 
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>
                    
                    <span>Page {currentPage} of {totalPages}</span>

                    <button 
                        onClick={() => handlePageChange(currentPage + 1)} 
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default HomePage;