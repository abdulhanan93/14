const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-black bg-opacity-50 text-white p-4 z-50 flex justify-center gap-6">
      <a href="#home" className="hover:underline">Home</a>
      <a href="#about" className="hover:underline">About</a>
      <a href="#works" className="hover:underline">Works</a>
      <a href="#contact" className="hover:underline">Contact</a>
    </nav>
  )
}
export default Navbar