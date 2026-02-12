import Filter from "../../ui/Filter";

function DashboardFilter() {
  return (
    <Filter
      filterField="last"
      options={[
        { value: "7", label: "近7天" },
        { value: "30", label: "近30天" },
        { value: "90", label: "近90天" },
      ]}
    />
  );
}

export default DashboardFilter;
