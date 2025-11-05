export default async function Page() {
  // Simulate a delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Randomly throw a error
  if (Math.random() > 0.5) {
    throw new Error("Server Component failed.");
  }

  // No error, this will be printed on the page.
  return (
    <div style={{ padding: "20px" }}>
      <h1>Server data fetched successfully</h1>
      <p>Reload the page to see the error.</p>
    </div>
  );
}
