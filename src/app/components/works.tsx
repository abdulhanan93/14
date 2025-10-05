const WorksSection = () => {
  const images = [
    "open AI.png",
    "git.png",
    "next js.jpg"
  ]
  return (
    <div className="min-h-screen bg-white px-8 py-16 text-center">
      <h2 className="text-4xl font-semibold mb-8">Our AI Works</h2>
      <div className="flex flex-wrap gap-6 justify-center">
        {images.map((src, i) => (
          <img key={i} src={src} alt={`AI Work ${i + 1}`} className="w-80 h-60 object-cover rounded shadow-lg" />
        ))}
      </div>
    </div>
  )
}
export default WorksSection
