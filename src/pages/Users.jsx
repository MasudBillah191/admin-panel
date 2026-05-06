import CrudPage from "../components/CrudPage";

const fields = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "role", label: "Role", required: true, options: ["Administrator", "Manager", "Staff"] },
  { name: "status", label: "Status", required: true, options: ["Active", "Inactive"] }
];

function Users() {
  return <CrudPage title="Users" collectionName="users" fields={fields} />;
}

export default Users;
