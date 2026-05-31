export const INGREDIENTS = [
  {
    type: 'bunBottom',
    label: '아래 빵',
    color: '#e5ae67',
    height: 0.24,
    radius: 0.92,
  },
  {
    type: 'patty',
    label: '패티',
    color: '#956241',
    height: 0.16,
    radius: 0.78,
  },
  {
    type: 'cheese',
    label: '치즈',
    color: '#ffd84f',
    height: 0.06,
    radius: 0.82,
  },
  {
    type: 'lettuce',
    label: '양상추',
    color: '#78c85d',
    height: 0.1,
    radius: 0.78,
  },
  {
    type: 'tomato',
    label: '토마토',
    color: '#ef5b5b',
    height: 0.09,
    radius: 0.68,
  },
  {
    type: 'bunTop',
    label: '위 빵',
    color: '#efbf72',
    height: 0.26,
    radius: 0.92,
  },
]

export const INGREDIENT_MAP = Object.fromEntries(
  INGREDIENTS.map((item) => [item.type, item]),
)
