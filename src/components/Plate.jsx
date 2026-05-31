function Plate({ position }) {
  return (
    <group position={position}>
      <mesh receiveShadow castShadow position={[0, -0.06, 0]}>
        <cylinderGeometry args={[1.94, 1.94, 0.1, 56]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      <mesh receiveShadow castShadow position={[0, 0.02, 0]}>
        <cylinderGeometry args={[2.14, 2.04, 0.08, 56]} />
        <meshStandardMaterial color="#f1f6fb" />
      </mesh>

      <mesh position={[0, 0.07, 0]} receiveShadow>
        <cylinderGeometry args={[1.46, 1.52, 0.03, 56]} />
        <meshStandardMaterial color="#e6eef5" />
      </mesh>
    </group>
  )
}

export default Plate
