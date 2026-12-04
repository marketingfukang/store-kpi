/** 獎金功能尚未開放給這個區域時顯示 */
export function BonusClosed() {
  return (
    <section className="card stack" style={{ maxWidth: 560, margin: "40px auto", textAlign: "center" }}>
      <h1 style={{ margin: 0 }}>獎金功能尚未開放</h1>
      <p className="muted" style={{ margin: 0 }}>獎金目前只開放給部分區域試用，之後會再開放。有問題請洽管理者。</p>
    </section>
  );
}
