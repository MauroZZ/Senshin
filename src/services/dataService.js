import productsData from '../data/products.json';
import cocktailsData from '../data/cocktails.json';
import storiesData from '../data/stories.json';
import distilleriesData from '../data/distilleries.json';

// Simulate network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const MIN_DELAY = 300;

export const dataService = {
    getProducts: async () => {
        await delay(MIN_DELAY);
        return productsData;
    },

    getProductById: async (id) => {
        await delay(MIN_DELAY);
        return productsData.find(p => p.id === id);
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
