import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function ProductGallery({ images }) {
  const { t } = useLanguage();
  const displayImages = images && images.length > 0 ? images : [];
  const [selectedImage, setSelectedImage] = useState(displayImages[0] || "");

  useEffect(() => {
    if (!displayImages.includes(selectedImage)) {
      setSelectedImage(displayImages[0] || "");
    }
  }, [images, selectedImage]);

  return (
    <div className="flex flex-col w-full">
      <div className="w-full h-[330px] md:h-[500px] flex items-center justify-center">
        <img
          src={selectedImage}
          alt={t("product")}
          fetchPriority="high"
          decoding="async"
          className="max-w-full max-h-full object-contain drop-shadow-xl"
        />
      </div>

      <div className="flex justify-center gap-4 mt-1">
        {displayImages.map((img, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setSelectedImage(img)}
            className={`w-20 h-20 rounded-xl p-2 bg-white flex items-center justify-center transition-all duration-200
              ${
                selectedImage === img
                  ? "border-2 border-[#FF5C35] shadow-md"
                  : "border border-gray-200 hover:border-gray-300"
              }
            `}
          >
            <img
              src={img}
              alt={`${t("productThumbnail")} ${index + 1}`}
              loading="lazy"
              decoding="async"
              className="max-w-full max-h-full object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}