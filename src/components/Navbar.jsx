function Navbar() {
  return (
    <nav style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="font-bold text-xl text-gray-900">
              Koin<span className="text-primary">X</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-500 text-sm hover:text-primary">Dashboard</a>
            <a href="#" className="text-gray-500 text-sm hover:text-primary">Tax Reports</a>
            <a href="#" className="text-primary text-sm font-semibold border-b-2 border-primary pb-0.5">
              Tax Harvesting
            </a>
          </div>

          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
            U
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
