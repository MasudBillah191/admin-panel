import CrudPage from "../components/CrudPage";

const fields = [
  { name: "name", label: "Category Name", required: true },
  { name: "description", label: "Description", required: true },
  { name: "status", label: "Status", required: true, options: ["Active", "Inactive"] }
];

function Categories() {
  return <CrudPage title="Categories" collectionName="categories" fields={fields} />;
}

export default Categories;
