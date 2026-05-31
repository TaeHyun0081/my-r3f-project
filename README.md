# 3D 햄버거 조립 시뮬레이터

## 프로젝트 설명

- 목표
  React Three Fiber를 사용해 3D 공간에서 햄버거 재료를 직접 조립하는 인터랙션 웹 페이지를 구현한다.
- 주요 기능
  재료 트레이, 마우스 드래그 앤 드롭, 접시 근처 드롭 판정, 햄버거 자동 층 정렬, 쌓이는 애니메이션, 완성 회전, 초기화 UI를 제공한다.

## 기술 스택

- React
- Vite
- Three.js
- React Three Fiber
- @react-three/drei

## 설치 & 실행

```bash
npm install
npm run dev
```

## 폴더 구조

```txt
my-r3f-project/
├── src/
│   ├── components/
│   ├── data/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── README.md
├── package.json
├── vite.config.js
└── .gitignore
```

## 핵심 구현 원리

1. `stack` 배열에 현재 햄버거 재료 순서를 저장한다.
2. 각 재료의 `height` 값을 누적해서 층의 `y` 위치를 계산한다.
3. 재료를 접시 근처에서 놓으면 햄버거 중앙으로 자동 정렬되게 한다.
4. 새 재료는 목표 위치보다 위에서 시작하고 `useFrame`으로 부드럽게 내려오게 만든다.
5. 완성 버튼을 누르면 햄버거 전체 그룹이 천천히 회전한다.
