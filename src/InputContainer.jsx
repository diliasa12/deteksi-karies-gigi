import { useContext, useState } from "react";
import InputItem from "./InputItem";
import ResultItem from "./ResultItem";
import { analyzeImages } from "./api";
import { LocaleContext } from "./context/LocaleContext";

const SIDES = [
  { labelId: "Tampak Kanan", labelEn: "Right Side", field: "kanan" },
  { labelId: "Tampak Kiri", labelEn: "Left Side", field: "kiri" },
  { labelId: "Tampak Atas", labelEn: "Upside", field: "atas" },
  { labelId: "Tampak Bawah", labelEn: "Downside", field: "bawah" },
  { labelId: "Tampak Depan", labelEn: "Front Side", field: "depan" },
];

const GRID = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4";

export default function InputContainer() {
  const [images, setImages] = useState(Array(SIDES.length).fill(null));
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null); // null | array 5 slot
  const [error, setError] = useState("");
  const locale = useContext(LocaleContext);
  const isId = locale === "id";

  const sideLabel = (side) => (isId ? side.labelId : side.labelEn);

  const handleFileChange = (index, file) => {
    setImages((prev) => {
      const next = [...prev];

      // bebaskan memori preview lama
      if (next[index]?.previewUrl) URL.revokeObjectURL(next[index].previewUrl);

      next[index] = file
        ? { file, previewUrl: URL.createObjectURL(file) }
        : null;
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResults(null);

    const formData = new FormData();
    images.forEach((item, index) => {
      if (item?.file) formData.append(SIDES[index].field, item.file);
    });

    if (![...formData.keys()].length) {
      setError(
        isId
          ? "Pilih minimal 1 gambar sebelum mengirim!"
          : "Select at least 1 image before submitting!",
      );
      return;
    }

    setIsLoading(true);
    try {
      const data = await analyzeImages(formData);
      // urutan array mengikuti SIDES; sisi yang tidak diupload jadi null
      const mapped = SIDES.map((side) => data.results?.[side.field] ?? null);

      if (!mapped.some((r) => r?.image)) {
        setError(
          isId
            ? "Gambar gagal diproses. Silakan coba lagi."
            : "Failed to process the images. Please try again.",
        );
        return;
      }

      setResults(mapped);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          (isId
            ? "Terjadi kesalahan saat mengirim gambar."
            : "An error occurred while sending the images."),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-xl shadow-sm border border-gray-200"
      >
        <h2 className="text-sm font-extralight italic mb-6 text-gray-400">
          {isId
            ? "*Note: Setiap kolom bersifat opsional. Namun, untuk mendapatkan hasil yang lebih baik, kami menyarankan Anda untuk mengisi seluruh kolom yang tersedia."
            : "*Note: Each field is optional. However, for better results, we recommend that you fill in all the available fields."}
        </h2>

        <div className={GRID}>
          {images.map((image, index) => (
            <InputItem
              key={SIDES[index].field}
              index={index}
              name={sideLabel(SIDES[index])}
              image={image}
              onFileChange={handleFileChange}
              disabled={isLoading}
            />
          ))}
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <div className="mt-8 flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="!bg-[#E22867] text-white font-bold py-2.5 px-6 rounded-lg transition-colors duration-200 shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading
              ? "Loading ..."
              : isId
                ? "Analisis Gambar"
                : "Analyze Pictures"}
          </button>
        </div>
      </form>

      {results && (
        <section className="mt-8 p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-sm font-medium mb-6 text-gray-400">
            {isId ? "Hasil Segmentasi" : "Segmentation Results"}
          </h2>

          <div className="flex flex-col items-center gap-6">
            {results.map(
              (result, index) =>
                result?.image && (
                  <div key={SIDES[index].field} className="w-full max-w-md">
                    <ResultItem
                      name={sideLabel(SIDES[index])}
                      image={result.image}
                    />
                  </div>
                ),
            )}
          </div>
        </section>
      )}
    </div>
  );
}
