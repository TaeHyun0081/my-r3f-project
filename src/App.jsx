import { useMemo, useState } from 'react'
import Scene from './components/Scene'
import UIControls from './components/UIControls'
import { INGREDIENT_MAP } from './data/ingredients'

function App() {
  const [stack, setStack] = useState([])
  const [draggingIngredient, setDraggingIngredient] = useState(null)
  const [isCompleted, setIsCompleted] = useState(false)

  const addIngredientToStack = (type) => {
    const ingredient = INGREDIENT_MAP[type]

    if (!ingredient) {
      return
    }

    setStack((prev) => [
      ...prev,
      {
        id: `${type}-${crypto.randomUUID()}`,
        ...ingredient,
      },
    ])
    setIsCompleted(false)
  }

  const handleComplete = () => {
    if (stack.length === 0) {
      return
    }

    setIsCompleted(true)
  }

  const handleReset = () => {
    setStack([])
    setDraggingIngredient(null)
    setIsCompleted(false)
  }

  const stackLabels = useMemo(() => stack.map((item) => item.label), [stack])

  return (
    <div className="app-shell">
      <Scene
        stack={stack}
        draggingIngredient={draggingIngredient}
        setDraggingIngredient={setDraggingIngredient}
        addIngredientToStack={addIngredientToStack}
        isCompleted={isCompleted}
      />
      <UIControls
        stackLabels={stackLabels}
        onComplete={handleComplete}
        onReset={handleReset}
      />
    </div>
  )
}

export default App
