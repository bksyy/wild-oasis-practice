import TableOperations from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";

function CabinTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="discount"
        options={[
          { value: "all", label: "全部" },
          { value: "no-discount", label: "无折扣" },
          { value: "with-discount", label: "有折扣" },
        ]}
      />

      <SortBy
        options={[
          { value: "name-asc", label: "首字母顺序(A-Z)" },
          { value: "name-desc", label: "首字母顺序 (Z-A)" },
          { value: "regularPrice-asc", label: "价格 (从低到高)" },
          { value: "regularPrice-desc", label: "价格 (从高到低)" },
          { value: "maxCapacity-asc", label: "容纳人数 (从低到高)" },
          { value: "maxCapacity-desc", label: "容纳人数 (从高到低)" },
        ]}
      />
    </TableOperations>
  );
}

export default CabinTableOperations;
