// This component automatically renders while the server page.js waits for async data
export default function Loading() {
  return (
    <div style={{ padding: "20px", color: "grey" }}>
      <h3>Server Component is loading...</h3>
    </div>
  );
}
