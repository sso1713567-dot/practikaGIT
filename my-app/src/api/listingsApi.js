import listings from '../store/listings';

// Получение объявлений
export async function getListings() {
  try {
    // Имитация запроса к API
    await new Promise((resolve) => setTimeout(resolve, 500));

    return listings;
  } catch (error) {
    console.log('Ошибка загрузки объявлений');
    return listings;
  }
}

// Получение одного объявления
export async function getListingById(id) {
  const allListings = await getListings();

  return allListings.find((item) => item.id === id);
}

// Поиск объявлений
export async function searchListings(query) {
  const allListings = await getListings();

  return allListings.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );
}