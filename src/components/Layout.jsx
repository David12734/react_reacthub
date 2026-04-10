import SideFooter from "./SideFooter";
import TopNav from "./TopNav";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <SideFooter />
      <TopNav />

      
      {/* offset left for sidebar, bottom padding on mobile for bottom nav */}
      <main className="md:ml-16 pt-14 pb-20 md:pb-0 min-h-screen">
        <div className="p-4 md:p-6">{children}</div>
      </main>
    </div>
  );
}
