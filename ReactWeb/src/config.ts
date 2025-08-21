export const config = {
  apiUrl: "http://localhost:4000",
};

export const currencyFormater = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
});
