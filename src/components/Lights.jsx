function Lights() {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight
        position={[6, 10, 5]}
        intensity={1.25}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-5, 4, -2]} intensity={0.55} color="#ffd8b5" />
    </>
  )
}

export default Lights
