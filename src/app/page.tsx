import TableTabs from "@/components/table/TableTabs";
import TokenTable from "@/components/table/TokenTable";
import TokenModal from "@/components/table/TokenModal";

export default function Home() {
  return (
    <div className="p-8">
      <TableTabs />
      <TokenTable />
      <TokenModal />
    </div>
  );
}

