export function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F7F9]">
      <div className="text-center">
        <h1 className="text-4xl text-[#2D2E2E] mb-4">404</h1>
        <p className="text-[#6B6C6E] mb-6">Page not found</p>
        <a
          href="/"
          className="px-6 py-3 bg-[#006D77] text-white rounded-lg hover:bg-[#005a63] transition-colors"
        >
          Return Home
        </a>
      </div>
    </div>
  );
}
