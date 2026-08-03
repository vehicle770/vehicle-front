import Sidebar from "@/components/layout/Sidebar";

export default function DealerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col bg-[#080808]">

      {/* Header */}

      <header className="h-16 shrink-0 border-b border-zinc-800 bg-[#0D0D0D] px-8 flex items-center">

        <h1 className="text-xl font-black italic tracking-widest uppercase">

          <span className="text-white">
            DRIVE
          </span>

          <span className="ml-2 text-[#F7B500]">
            MARKET
          </span>

        </h1>

      </header>

      {/* Content */}

      <div className="flex flex-1 overflow-hidden">

        <Sidebar />

        <main className="flex-1 overflow-y-auto">

          {children}

        </main>

      </div>

    </div>
  );
}