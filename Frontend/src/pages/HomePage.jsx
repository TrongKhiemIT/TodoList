import AddTask from "@/components/AddTask";
import DateTimeFilter from "@/components/DateTimeFilter";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import StatsAndFilters from "@/components/StatsAndFilters";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";

function HomePage() {
  return (
    <div className="min-h-screen w-full bg-[#f5f5dc] relative">
      {/* Dreamy Sunset Gradient Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
        linear-gradient(180deg, 
          rgba(245,245,220,1) 0%, 
          rgba(255,223,186,0.8) 25%, 
          rgba(255,182,193,0.6) 50%, 
          rgba(147,112,219,0.7) 75%, 
          rgba(72,61,139,0.9) 100%
        ),
        radial-gradient(circle at 30% 20%, rgba(255,255,224,0.4) 0%, transparent 50%),
        radial-gradient(circle at 70% 80%, rgba(72,61,139,0.6) 0%, transparent 70%),
        radial-gradient(circle at 50% 60%, rgba(147,112,219,0.3) 0%, transparent 60%)
      `,
        }}
      />
      {/* Your Content/Components */}
      <div className="container pt-8 mx-auto relative z-10 max-w-200">
        <div className="w-full max-w-2xl p-6 mx-auto space-y-6 "></div>
        {/* Đầu trang */}
        <Header />
        {/* Tạo nhiệm vụ */}
        <AddTask />
        {/* Thống kê và bộ lọc */}
        <StatsAndFilters />
        {/* Danh sách nhiệm vụ */}
        <TaskList />
        {/* Phân trang và lọc theo ngày */}
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <TaskListPagination />
          <DateTimeFilter />
        </div>
        {/* Cuối trang */}
        <Footer />
      </div>
    </div>
  );
}

export default HomePage;
