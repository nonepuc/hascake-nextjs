import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { CartItem } from '@/types';

interface CustomCakeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CustomCakeModal({ isOpen, onClose }: CustomCakeModalProps) {
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhoto(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!description.trim() || !photo) {
      alert('Пожалуйста, добавьте фото и описание');
      return;
    }

    setLoading(true);

    const customCake = {
      id: Date.now(), // Уникальный ID для кастомного торта
      name: 'Кастомный торт',
      description: description,
      price: 0, // Цена будет рассчитана индивидуально
      image: '/custom-cake-placeholder.jpg', // Заглушка
      category: 'custom',
      custom: true,
      customPhoto: photo,
      customDescription: description,
      quantity: 1
    } as CartItem;

    addToCart(customCake);
    setLoading(false);
    onClose();
    setDescription('');
    setPhoto('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-serif font-bold text-gray-800">Создать свой вариант</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Фотография желаемого торта *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-rose-gold transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="cursor-pointer block text-center"
                >
                  {photo ? (
                    <div className="space-y-3">
                      <img
                        src={photo}
                        alt="Preview"
                        className="mx-auto max-h-32 rounded-lg object-cover"
                      />
                      <p className="text-sm text-green-600">Фото загружено! Нажмите, чтобы изменить</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <svg className="mx-auto w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="text-sm text-gray-600">Кликните для загрузки фото</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Подробное описание *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Опишите желаемый вкус, дизайн, размер, украшения, аллергии и любую другую информацию..."
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-gold focus:border-transparent resize-none"
                maxLength={500}
              />
              <p className="text-xs text-gray-500 mt-1">{description.length}/500 символов</p>
            </div>

            <div className="bg-rose-gold bg-opacity-10 rounded-lg p-4">
              <p className="text-sm text-gray-600">
                <strong>Важно:</strong> Цена будет рассчитана индивидуально после согласования деталей.
                Минимальная стоимость - от 1,800 ₽.
              </p>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              Отмена
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-rose-gold to-dusty-rose text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
              disabled={loading || !description.trim() || !photo}
            >
              {loading ? 'Добавление...' : 'Добавить в корзину'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
