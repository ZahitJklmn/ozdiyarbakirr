// components/spinner.jsx
export default function Spinner() {
    return (
      <div className="">
        <div className="mt-50">
            <p className="text-4xl">Yükleniyor...</p>
            <div className="flex items-center justify-center mt-10">
                <div className="w-16 h-16 rounded-full border-4 border-transparent border-t-yellow-400 border-b-yellow-600 animate-spin"></div>
            </div>
        </div>
      </div>
    );
  }