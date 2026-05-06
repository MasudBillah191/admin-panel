import CrudPage from "../components/CrudPage";

const fields = [
  { name: "customer", label: "Customer", required: true },
  { name: "product", label: "Product", required: true },
  { name: "quantity", label: "Quantity", type: "number", required: true },
  { name: "total", label: "Total", type: "number", currency: true, required: true },
  {
    name: "status",
    label: "Status",
    required: true,
    options: ["Pending", "Processing", "Delivered", "Cancelled"]
  }
];

function Orders() {
  return <CrudPage title="Orders" collectionName="orders" fields={fields} />;
}

export default Orders;
