import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import IngredientMesh from './IngredientMesh'

function AnimatedIngredient({ ingredient, positionY }) {
  const groupRef = useRef()

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.position.y = positionY + 0.55
    }
  }, [positionY])

  useFrame((_, delta) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.position.y += (positionY - groupRef.current.position.y) * Math.min(delta * 7, 1)
  })

  return (
    <group ref={groupRef}>
      <IngredientMesh ingredient={ingredient} />
    </group>
  )
}

function BurgerStack({ stack, plateCenter, isCompleted }) {
  const groupRef = useRef()
  const layerGap = 0.014

  const layers = useMemo(() => {
    let currentY = plateCenter.y + 0.135

    return stack.map((ingredient) => {
      const layer = {
        ...ingredient,
        y: currentY + ingredient.height / 2,
      }

      currentY += ingredient.height + layerGap
      return layer
    })
  }, [plateCenter.y, stack])

  useFrame((_, delta) => {
    if (!groupRef.current) {
      return
    }

    if (isCompleted) {
      groupRef.current.rotation.y += delta * 0.7
    } else {
      groupRef.current.rotation.y += (0 - groupRef.current.rotation.y) * Math.min(delta * 6, 1)
    }
  })

  return (
    <group ref={groupRef} position={[plateCenter.x, 0, plateCenter.z]}>
      {layers.map((ingredient) => (
        <AnimatedIngredient
          key={ingredient.id}
          ingredient={ingredient}
          positionY={ingredient.y}
        />
      ))}
    </group>
  )
}

export default BurgerStack
