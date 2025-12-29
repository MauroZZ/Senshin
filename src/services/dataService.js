// Removed static import of products.json
import cocktailsData from '../data/cocktails.json';
import storiesData from '../data/stories.json';
import distilleriesData from '../data/distilleries.json';

// Simulate network delay for other static data
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const MIN_DELAY = 300;

export const dataService = {
    getProducts: async () => {
        try {
            // Fetch from public folder which can be updated by PHP
            const response = await fetch('/data/products.json?t=' + new Date().getTime()); // Burst cache
            if (!response.ok) throw new Error('Failed to fetch products');
            return await response.json();
        } catch (error) {
            console.error('Error in dataService.getProducts:', error);
            return [];
        }
    },

    getProductById: async (id) => {
        try {
            const products = await dataService.getProducts();
            return products.find(p => p.id === id);
        } catch (error) {
            console.error('Error in dataService.getProductById:', error);
            return null;
        }
    },

    getCocktails: async () => {
        await delay(MIN_DELAY);
        return cocktailsData;
    },

    getStories: async () => {
        await delay(MIN_DELAY);
        return storiesData;
    },

    getDistilleries: async () => {
        await delay(MIN_DELAY);
        return distilleriesData;
    }
};
