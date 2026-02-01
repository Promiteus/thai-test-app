export default function Loading() {
  return (
    <div className="flex grow h-dvh md:p-6 p-3 w-full">
      <div className="w-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-3 text-gray-600">Загрузка...</p>
        </div>
      </div>
    </div>
  );
}