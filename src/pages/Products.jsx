import CrudPage from "../components/CrudPage";

const fields = [
  { name: "name", label: "Product Name", required: true },
  {
    name: "category",
    label: "Category",
    required: true,
    options: ["Electronics", "Accessories", "Home Office"]
  },
  { name: "price", label: "Price", type: "number", currency: true, required: true },
  { name: "stock", label: "Stock", type: "number", required: true },
  { name: "status", label: "Status", required: true, options: ["Active", "Low Stock", "Inactive"] }
];

function Products() {
  return <CrudPage title="Products" collectionName="products" fields={fields} />;
}

export default Products;
