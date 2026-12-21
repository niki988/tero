window.formatTeroPrice = (value) => `${value.toFixed(2).replace(".", ",")} €`;

window.loadTeroCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem("teroCart"));
    if (!Array.isArray(savedCart)) return [];

    return savedCart.filter((item) => (
      item
      && window.teroProducts.some((product) => product.id === item.id)
      && Number.isInteger(item.quantity)
      && item.quantity > 0
    ));
  } catch {
    return [];
  }
};
