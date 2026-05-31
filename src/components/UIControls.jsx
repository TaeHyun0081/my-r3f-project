function UIControls({
  stackLabels,
  onComplete,
  onReset,
}) {
  return (
    <div className="ui-layer">
      <section className="panel side-panel">
        <h2>햄버거 조립</h2>

        <div className="button-row">
          <button type="button" onClick={onComplete}>
            완성 보기
          </button>
          <button type="button" className="ghost" onClick={onReset}>
            초기화
          </button>
        </div>

        <h3 className="sub-title">현재 재료 목록</h3>
        {stackLabels.length === 0 ? (
          <p className="empty-text">아직 재료가 없습니다.</p>
        ) : (
          <ol className="stack-list">
            {stackLabels.map((label, index) => (
              <li key={`${label}-${index}`}>
                {index + 1}. {label}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  )
}

export default UIControls
