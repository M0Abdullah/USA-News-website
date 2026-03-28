import axios from 'axios';

const BASE_URL = 'https://saurav.tech/NewsAPI/';

export const fetchTopHeadlines = async (country = 'us') => {
  try {
    const response = await axios.get(`${BASE_URL}top-headlines/category/general/${country}.json`);
    return response.data;
  } catch (error) {
    console.error('Error fetching top headlines:', error);
    throw error;
  }
};

export const fetchByCategory = async (category, country = 'us') => {
  try {
    const response = await axios.get(`${BASE_URL}top-headlines/category/${category}/${country}.json`);
    return response.data;
  } catch (error) {
    console.error('Error fetching by category:', error);
    throw error;
  }
};

export const fetchEverything = async () => {
  // The Saurav API proxy doesn't have a search/everything endpoint, 
  // but it does have specific feeds for sources like BBC News, CNN, etc.
  try {
    const response = await axios.get(`${BASE_URL}everything/bbc-news.json`);
    return response.data;
  } catch (error) {
    console.error('Error fetching everything:', error);
    throw error;
  }
};
