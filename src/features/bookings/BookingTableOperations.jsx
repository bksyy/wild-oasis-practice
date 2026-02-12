import SortBy from "../../ui/SortBy";
import Filter from "../../ui/Filter";
import TableOperations from "../../ui/TableOperations";

function BookingTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="status"
        options={[
          { value: "all", label: "全部" },
          { value: "已退房", label: "退房" },
          { value: "已入住", label: "入住" },
          { value: "未确认", label: "未确认" },
        ]}
      />

      <SortBy
        options={[
          { value: "startDate-desc", label: "按日期排序 (最近)" },
          { value: "startDate-asc", label: "按日期排序 (最早)" },
          {
            value: "totalPrice-desc",
            label: "按价格排序 (从高到低)",
          },
          { value: "totalPrice-asc", label: "按数量排序 (从低到高)" },
        ]}
      />
    </TableOperations>
  );
}

export default BookingTableOperations;
