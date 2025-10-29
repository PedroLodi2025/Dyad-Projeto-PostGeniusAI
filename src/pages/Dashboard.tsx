import { Chart } from "@/components/Chart";
import { Form } from "@/components/Form";
import { TableComponent } from "@/components/Table";

const Dashboard = () => {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <Chart />
        </div>
        <div className="col-span-3">
          <Form />
        </div>
        <div className="col-span-7">
          <TableComponent />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;