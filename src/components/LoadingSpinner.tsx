interface LoadingSpinnerProps {
  isVisible: boolean;
}

export default function LoadingSpinner({ isVisible }: LoadingSpinnerProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition-all duration-200">
      <div className="bg-warm-white rounded-2xl p-8 flex items-center space-x-4 shadow-2xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-gold"></div>
        <div>
          <p className="text-gray-800 font-semibold">Обработка вашего заказа...</p>
          <p className="text-sm text-gray-600">Пожалуйста, подождите немного</p>
        </div>
      </div>
    </div>
  );
}
