// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-red-800 mb-4">
Medical Store
      </h1>

      {/* Picture */}
      <div className="rounded-xl shadow-lg overflow-hidden mb-4">
        <Image
          src="/mdcl.jpeg" // Put your image inside public/mypic.jpg
          alt="My Picture"
          width={300}
          height={300}
          className="object-cover"
        />
      </div>

      {/* Info */}
      <p className="text-lg text-black-600 text-center max-w-lg">
 A medical store, also known as a pharmacy or chemist shop, is a retail establishment that provides a wide range of medicinal products and healthcare supplies to the public.
      </p>
    </main>
  );
}