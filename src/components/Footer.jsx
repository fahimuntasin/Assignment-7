export default function Footer() {
  return (
    <footer className="mt-20 bg-[#013220] text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-12 text-center sm:px-10">
        <h2 className="text-6xl font-bold text-white">KeenKeeper</h2>
        <p className="mx-auto mt-5 max-w-4xl text-sm text-white/70">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>

        <div className="mt-7">
          <h3 className="text-xl font-semibold sm:text-2xl">Social Links</h3>
          <div className="mt-4 flex items-center justify-center gap-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-900 shadow-sm">
              IG
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-900 shadow-sm">
              FB
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-900 shadow-sm">
              X
            </span>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#39a864] pt-6 text-left text-sm font-medium sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 KeenKeeper. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 sm:justify-end">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
