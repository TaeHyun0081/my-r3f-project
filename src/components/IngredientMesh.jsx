import { useMemo } from 'react'
import * as THREE from 'three'

function hexToRgb(hex) {
  const value = hex.replace('#', '')
  const bigint = Number.parseInt(value, 16)

  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  }
}

function shiftColor(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const next = (value) => Math.max(0, Math.min(255, value + amount))
  return `rgb(${next(r)} ${next(g)} ${next(b)})`
}

function createFoodTexture(baseColor, kind) {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = baseColor
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const light = shiftColor(baseColor, 18)
  const dark = shiftColor(baseColor, -18)

  if (kind === 'bun') {
    for (let i = 0; i < 120; i += 1) {
      ctx.fillStyle = i % 3 === 0 ? light : dark
      ctx.globalAlpha = i % 3 === 0 ? 0.12 : 0.07
      ctx.beginPath()
      ctx.ellipse(
        Math.random() * 128,
        Math.random() * 128,
        3 + Math.random() * 8,
        2 + Math.random() * 4,
        Math.random() * Math.PI,
        0,
        Math.PI * 2,
      )
      ctx.fill()
    }
  }

  if (kind === 'patty') {
    for (let i = 0; i < 140; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? dark : light
      ctx.globalAlpha = 0.12
      ctx.fillRect(
        Math.random() * 128,
        Math.random() * 128,
        4 + Math.random() * 10,
        2 + Math.random() * 4,
      )
    }
  }

  if (kind === 'cheese') {
    const gradient = ctx.createLinearGradient(0, 0, 128, 128)
    gradient.addColorStop(0, light)
    gradient.addColorStop(1, dark)
    ctx.globalAlpha = 0.24
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)
  }

  if (kind === 'lettuce' || kind === 'tomato') {
    for (let i = 0; i < 18; i += 1) {
      ctx.strokeStyle = i % 2 === 0 ? light : dark
      ctx.globalAlpha = 0.16
      ctx.lineWidth = 2 + Math.random() * 2
      ctx.beginPath()
      ctx.moveTo(0, Math.random() * 128)
      ctx.bezierCurveTo(
        36 + Math.random() * 18,
        Math.random() * 128,
        82 + Math.random() * 18,
        Math.random() * 128,
        128,
        Math.random() * 128,
      )
      ctx.stroke()
    }
  }

  ctx.globalAlpha = 1

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1.2, 1.2)
  texture.needsUpdate = true
  return texture
}

function IngredientMaterial({ color, kind, roughness = 0.72 }) {
  const map = useMemo(() => createFoodTexture(color, kind), [color, kind])

  return (
    <meshStandardMaterial
      color={color}
      map={map}
      roughness={roughness}
      metalness={0.02}
    />
  )
}

function TopBunMesh({ ingredient, scale }) {
  const points = useMemo(
    () => [
      new THREE.Vector2(0, -ingredient.height / 2),
      new THREE.Vector2(ingredient.radius * 0.4, -ingredient.height / 2),
      new THREE.Vector2(ingredient.radius * 0.72, -ingredient.height / 2 + 0.002),
      new THREE.Vector2(ingredient.radius * 0.88, -ingredient.height / 2 + 0.01),
      new THREE.Vector2(ingredient.radius * 0.96, ingredient.height * 0.02),
      new THREE.Vector2(ingredient.radius * 0.98, ingredient.height * 0.14),
      new THREE.Vector2(ingredient.radius * 0.92, ingredient.height * 0.34),
      new THREE.Vector2(ingredient.radius * 0.76, ingredient.height * 0.54),
      new THREE.Vector2(ingredient.radius * 0.5, ingredient.height * 0.7),
      new THREE.Vector2(ingredient.radius * 0.22, ingredient.height * 0.8),
      new THREE.Vector2(0, ingredient.height * 0.82),
    ],
    [ingredient.height, ingredient.radius],
  )

  return (
    <mesh castShadow receiveShadow scale={scale}>
      <latheGeometry args={[points, 40]} />
      <IngredientMaterial color={ingredient.color} kind="bun" roughness={0.74} />
    </mesh>
  )
}

function IngredientMesh({ ingredient, scale = 1 }) {
  switch (ingredient.type) {
    case 'bunBottom':
      return (
        <mesh castShadow receiveShadow scale={scale}>
          <cylinderGeometry args={[ingredient.radius, ingredient.radius * 0.98, ingredient.height, 36]} />
          <IngredientMaterial color={ingredient.color} kind="bun" roughness={0.78} />
        </mesh>
      )

    case 'bunTop':
      return <TopBunMesh ingredient={ingredient} scale={scale} />

    case 'patty':
      return (
        <mesh castShadow receiveShadow scale={scale} rotation={[0.03, 0, -0.02]}>
          <cylinderGeometry args={[ingredient.radius, ingredient.radius * 0.94, ingredient.height, 36]} />
          <IngredientMaterial color={ingredient.color} kind="patty" roughness={0.88} />
        </mesh>
      )

    case 'cheese':
      return (
        <mesh castShadow receiveShadow scale={scale} rotation={[0.02, Math.PI / 4, -0.03]}>
          <boxGeometry args={[ingredient.radius * 1.5, ingredient.height, ingredient.radius * 1.5]} />
          <IngredientMaterial color={ingredient.color} kind="cheese" roughness={0.68} />
        </mesh>
      )

    case 'lettuce':
      return (
        <mesh
          castShadow
          receiveShadow
          scale={[scale * 1.02, scale * 0.12, scale * 1.02]}
          rotation={[0.1, 0.14, -0.08]}
        >
          <sphereGeometry args={[ingredient.radius, 22, 20]} />
          <IngredientMaterial color={ingredient.color} kind="lettuce" roughness={0.72} />
        </mesh>
      )

    case 'tomato':
      return (
        <mesh castShadow receiveShadow scale={scale} rotation={[0.02, 0.08, 0]}>
          <cylinderGeometry args={[ingredient.radius, ingredient.radius, ingredient.height, 36]} />
          <IngredientMaterial color={ingredient.color} kind="tomato" roughness={0.62} />
        </mesh>
      )

    default:
      return null
  }
}

export default IngredientMesh
