import listings from '../store/listings';

export function getListings() {
  return listings;
}

export function getListingById(id) {
  return listings.find((item) => item.id === id);
}

export function searchListings(query) {
  return listings.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );
}