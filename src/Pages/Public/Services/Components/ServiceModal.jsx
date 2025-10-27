export default function ServiceModal() {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-lg w-full">
        <h3 className="text-2xl font-semibold mb-4">Service Details</h3>
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Web Development</h4>
          <p className="text-gray-600 mb-4">Custom web applications built with modern technologies and best practices.</p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Responsive Design</li>
            <li>• Modern Frameworks</li>
            <li>• SEO Optimized</li>
            <li>• Performance Focused</li>
          </ul>
        </div>
        <div className="flex justify-end space-x-3">
          <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Close</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Get Quote</button>
        </div>
      </div>
    </div>
  );
}