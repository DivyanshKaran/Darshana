export default function TestPage() {
  return (
    <div className="min-h-screen bg-background text-text p-8">
      <h1 className="text-4xl font-bold text-primary mb-4">Test Page</h1>
      <p className="text-lg text-gray-600">This is a test to see if CSS is working.</p>
      <div className="mt-8 p-4 bg-white rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold text-secondary mb-2">Card Test</h2>
        <p className="text-gray-600">This should have proper styling.</p>
      </div>
    </div>
  );
}
