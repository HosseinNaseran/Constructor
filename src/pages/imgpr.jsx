import { useState, useEffect } from 'react';
import axios from 'axios';

function ProductImages() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        // ✅ آدرس درست به Django (پورت ۸۰۰۰)
        const response = await axios.get('http://localhost:8000/api/devices/');
        
        console.log('پاسخ API:', response.data);

        // بررسی کن که آیا داده آرایه است
        if (Array.isArray(response.data)) {
          setImages(response.data);
        } else if (response.data.results && Array.isArray(response.data.results)) {
          // اگر pagination داره
          setImages(response.data.results);
        } else {
          console.error('داده آرایه نیست:', response.data);
          setImages([]);
          setError('داده‌های دریافتی نامعتبر است.');
        }
      } catch (err) {
        console.error('خطا:', err);
        setError('خطا در دریافت داده‌ها: ' + err.message);
        setImages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  if (loading) {
    return <div className="text-center py-10">در حال بارگذاری عکس‌ها...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">{error}</div>;
  }

  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      {images.map((item) => (
        <div key={item.id} className="border rounded-lg p-2 shadow hover:shadow-lg transition-shadow">
          <img 
            src={`http://localhost:8000${item.image}`} 
            alt={item.title}
            className="w-full h-48 object-cover rounded"
            onError={(e) => {
              e.target.src = '/placeholder.jpg';
            }}
          />
          <p className="text-sm mt-2 text-center font-medium">{item.title}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductImages;