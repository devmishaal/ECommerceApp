async function apiHandler(url,method) {
  try {
    const response = await fetch(url, method);
    const json = await response.json();
    // setProducts(json);
    // setFilteredProducts(json);
    return json;
  } catch (err) {
    console.error('Product fetch failed:', err);
  }
}

export default apiHandler;
