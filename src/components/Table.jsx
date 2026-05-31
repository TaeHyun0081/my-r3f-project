import { RoundedBox } from '@react-three/drei'

function Table() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#f7e7c8" />
      </mesh>

      <RoundedBox args={[14, 0.55, 8]} radius={0.18} smoothness={4} position={[0, 0.3, 0]} receiveShadow castShadow>
        <meshStandardMaterial color="#e4b07a" />
      </RoundedBox>
    </group>
  )
}

export default Table
