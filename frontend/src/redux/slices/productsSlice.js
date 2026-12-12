import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


//Async thunk to fetch products
export const fetchProductsByFilters = createAsyncThunk(
    'products/fetchByFilters',
    async ({ collection, size, color, gender, minPrice, maxPrice, sortBy, search, category, material, brand, limit }) => {
        const query = new URLSearchParams()
        if (collection) query.append('collection', collection);
        if (size) query.append('size', size);
        if (color) query.append('color', color);
        if (gender) query.append('gender', gender);
        if (minPrice) query.append('minPrice', minPrice);
        if (maxPrice) query.append('maxPrice', maxPrice);
        if (sortBy) query.append('sortBy', sortBy);
        if (search) query.append('search', search);
        if (category) query.append('category', category);
        if (material) query.append('material', material);
        if (brand) query.append('brand', brand);
        if (limit) query.append('limit', limit);

        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products?${query.toString()}`);
        return response.data;
    }
);

//Async thunk to fetch product details by ID
export const fetchProductDetails = createAsyncThunk(
    'products/fetchProductDetails',
    async (id) => {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/${id}`);
        return response.data;
    }
);

//Async thunk to update existing product
export const updateProduct = createAsyncThunk(
    'products/updateProduct',
    async ({ id, productData }) => {
        const response = await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/products/${id}`, productData,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('userToken')}`
                }
            }
        );
        return response.data;

    }
);

//Async thunk to fetch similar products
export const fetchSimilarProducts = createAsyncThunk(
    'products/fetchSimilarProducts',
    async ({ id }) => {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/similar/${id}`);

        return response.data;
    }
);

// // Async thunk to fetch best seller products
// export const fetchBestSellers = createAsyncThunk(
//     'products/fetchBestSellers',
//     async () => {
//         const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/best-sellers`);
//         return response.data;
//     }
// )


const productsSlice = createSlice({
    name: 'products',
    initialState: {
        products: [],
        
        selectedProduct: null,
        similarProducts: [],
        // Separate flags so the product list, the product page and the
        // "you may also like" row can each show their own skeleton.
        loading: true,
        error: null,
        listRequestId: null,
        detailsLoading: true,
        detailsError: null,
        similarLoading: true,
        similarError: null,
        filters: {
            category: "",
            size: "",
            color: "",
            gender: "",
            brand: "",
            minPrice: "",
            maxPrice: "",
            sortBy: "",
            search: "",
            material: "",
            collection: "",
        }
    },
    reducers: {
        setFilters: (state, action) => {
            state.filters = {
                ...state.filters,
                ...action.payload
            };
        },
        clearFilters: (state) => {
            state.filters = {
                category: "",
                size: "",
                color: "",
                gender: "",
                brand: "",
                minPrice: "",
                maxPrice: "",
                sortBy: "",
                search: "",
                material: "",
                collection: "",
            }
        }

    },
    extraReducers: (builder) => {
        builder
            // Only the latest request may update the list, so a slow response
            // from an earlier filter can't overwrite the current results.
            .addCase(fetchProductsByFilters.pending, (state, action) => {
                state.loading = true;
                state.error = null;
                state.listRequestId = action.meta.requestId;
            })
            .addCase(fetchProductsByFilters.fulfilled, (state, action) => {
                if (state.listRequestId !== action.meta.requestId) return;
                state.loading = false;
                state.products = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchProductsByFilters.rejected, (state, action) => {
                if (state.listRequestId !== action.meta.requestId) return;
                state.loading = false;
                state.error = action.error.message;
            })

            // Handle product details fetching
            .addCase(fetchProductDetails.pending, (state) => {
                state.detailsLoading = true;
                state.detailsError = null;
            })
            .addCase(fetchProductDetails.fulfilled, (state, action) => {
                state.detailsLoading = false;
                state.selectedProduct = action.payload;
            })
            .addCase(fetchProductDetails.rejected, (state, action) => {
                state.detailsLoading = false;
                state.detailsError = action.error.message;
            })
            // Handle product update
            .addCase(updateProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.loading = false;
                const updatedProduct = action.payload;
                const index = state.products.findIndex(product => product._id === updatedProduct._id);
                if (index !== -1) {
                    state.products[index] = updatedProduct;
                }

            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // Handle fetching similar products
            .addCase(fetchSimilarProducts.pending, (state) => {
                state.similarLoading = true;
                state.similarError = null;
            })
            .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
                state.similarLoading = false;
                state.similarProducts = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchSimilarProducts.rejected, (state, action) => {
                state.similarLoading = false;
                state.similarError = action.error.message;
            })
            // Handle fetching best seller products
        // .addCase(fetchBestSellers.pending, (state) => {
        //         state.loading = true;
        //         state.error = null;
        //     })
        // .addCase(fetchBestSellers.fulfilled, (state, action) => {
        //     state.loading = false;
        //     state.bestSellers = action.payload;
        // })
        // .addCase(fetchBestSellers.rejected, (state, action) => {
        //     state.loading = false;
        //     state.error = action.error.message;
        // })

}
        
    });
export const  { setFilters, clearFilters } = productsSlice.actions;
export default productsSlice.reducer;
