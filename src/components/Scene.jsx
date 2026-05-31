import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, RoundedBox } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import Lights from './Lights'
import Table from './Table'
import Plate from './Plate'
import BurgerStack from './BurgerStack'
import IngredientMesh from './IngredientMesh'
import { INGREDIENTS } from '../data/ingredients'

const PLATE_CENTER = new THREE.Vector3(2.15, 0.68, 0)
const DROP_RADIUS = 2.35
const DRAG_HEIGHT = 2.6
const DRAG_PLANE_Y = 0.95

function IngredientTray({ onStartDrag }) {
  return (
    <group position={[-4.9, 0.6, 0]}>
      <RoundedBox args={[3.2, 0.25, 6.6]} radius={0.16} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#f7d8b9" />
      </RoundedBox>

      {INGREDIENTS.map((ingredient, index) => {
        const column = index % 2
        const row = Math.floor(index / 2)
        const position = [-0.78 + column * 1.56, 0.46, -1.95 + row * 1.9]

        return (
          <group
            key={ingredient.type}
            position={position}
            onPointerDown={(event) => {
              event.stopPropagation()
              onStartDrag(ingredient.type)
            }}
          >
            <mesh position={[0, 0.18, 0]} visible={false}>
              <cylinderGeometry args={[0.92, 0.92, 0.72, 24]} />
              <meshBasicMaterial transparent opacity={0} />
            </mesh>
            <IngredientMesh ingredient={ingredient} scale={0.66} />
          </group>
        )
      })}
    </group>
  )
}

function DragPreview({ ingredient, dragPosition }) {
  const bobRef = useRef(0)
  const groupRef = useRef()

  useFrame((_, delta) => {
    bobRef.current += delta * 3

    if (groupRef.current) {
      groupRef.current.position.x = dragPosition.x
      groupRef.current.position.z = dragPosition.z
      groupRef.current.position.y = DRAG_HEIGHT + Math.sin(bobRef.current) * 0.08
      groupRef.current.rotation.y += delta * 0.7
    }
  })

  if (!ingredient) {
    return null
  }

  return (
    <group ref={groupRef} position={[dragPosition.x, DRAG_HEIGHT, dragPosition.z]}>
      <IngredientMesh ingredient={ingredient} />
    </group>
  )
}

function DragController({
  draggingIngredient,
  setDraggingIngredient,
  addIngredientToStack,
}) {
  const { camera, gl, raycaster } = useThree()
  const latestDragRef = useRef(null)

  useEffect(() => {
    latestDragRef.current = draggingIngredient
  }, [draggingIngredient])

  useEffect(() => {
    if (!draggingIngredient) {
      return undefined
    }

    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -DRAG_PLANE_Y)
    const pointer = new THREE.Vector2()
    const worldPoint = new THREE.Vector3()

    const handlePointerMove = (event) => {
      const rect = gl.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(pointer, camera)
      raycaster.ray.intersectPlane(plane, worldPoint)

      setDraggingIngredient((prev) => {
        if (!prev) {
          return prev
        }

        return {
          ...prev,
          position: {
            x: THREE.MathUtils.clamp(worldPoint.x, -6.2, 5.6),
            z: THREE.MathUtils.clamp(worldPoint.z, -4.5, 4.5),
          },
        }
      })
    }

    const handlePointerUp = () => {
      const activeDrag = latestDragRef.current

      if (!activeDrag) {
        return
      }

      const distance = Math.hypot(
        activeDrag.position.x - PLATE_CENTER.x,
        activeDrag.position.z - PLATE_CENTER.z,
      )

      if (distance <= DROP_RADIUS) {
        addIngredientToStack(activeDrag.type)
      }

      setDraggingIngredient(null)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [addIngredientToStack, camera, draggingIngredient, gl, raycaster, setDraggingIngredient])

  return null
}

function SceneContent({
  stack,
  draggingIngredient,
  setDraggingIngredient,
  addIngredientToStack,
  isCompleted,
}) {
  const draggingData = useMemo(
    () => INGREDIENTS.find((item) => item.type === draggingIngredient?.type) ?? null,
    [draggingIngredient],
  )

  return (
    <>
      <color attach="background" args={['#fff4df']} />
      <fog attach="fog" args={['#fff4df', 10, 20]} />

      <Lights />
      <Table />
      <Plate position={PLATE_CENTER.toArray()} />
      <IngredientTray
        onStartDrag={(type) =>
          setDraggingIngredient({
            type,
            position: { x: -4.2, z: 0 },
          })
        }
      />
      <BurgerStack stack={stack} plateCenter={PLATE_CENTER} isCompleted={isCompleted} />
      <DragPreview ingredient={draggingData} dragPosition={draggingIngredient?.position ?? { x: 0, z: 0 }} />
      <DragController
        draggingIngredient={draggingIngredient}
        setDraggingIngredient={setDraggingIngredient}
        addIngredientToStack={addIngredientToStack}
      />
      <OrbitControls
        enabled={!draggingIngredient}
        target={[PLATE_CENTER.x, 1.02, PLATE_CENTER.z]}
        minDistance={7}
        maxDistance={13}
        minPolarAngle={0.6}
        maxPolarAngle={1.45}
      />
    </>
  )
}

function Scene(props) {
  return (
    <div className="canvas-wrap">
      <Canvas
        shadows
        camera={{ position: [6.8, 6.2, 8.8], fov: 42 }}
        gl={{ antialias: true }}
      >
        <SceneContent {...props} />
      </Canvas>
    </div>
  )
}

export default Scene
