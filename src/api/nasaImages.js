import axios from 'axios';

const SEARCH_URL = 'https://images-api.nasa.gov/search';

export async function searchImages(query, page = 1) {
  const response = await axios.get(SEARCH_URL, {
    params: {
      q: query,
      media_type: 'image',
      page
    }
  });

  const items = response.data.collection.items || [];
  const totalHits = response.data.collection.metadata ? response.data.collection.metadata.total_hits : items.length;

  const results = items
    .filter((item) => item.data && item.data.length > 0 && item.links && item.links.length > 0)
    .map((item) => {
      const data = item.data[0];
      const thumbnail = item.links.find((link) => link.rel === 'preview') || item.links[0];

      return {
        nasaId: data.nasa_id,
        title: data.title,
        description: data.description,
        dateCreated: data.date_created,
        thumbnailUrl: thumbnail.href
      };
    });

  return { results, totalHits };
}

export async function getImageDetails(nasaId) {
  const response = await axios.get(`https://images-assets.nasa.gov/image/${nasaId}/collection.json`);
  const assetUrls = response.data || [];

  return assetUrls.filter((url) => url.match(/\.(jpg|jpeg|png)$/i));
}

// edge case
