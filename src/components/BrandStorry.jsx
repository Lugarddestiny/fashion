import React from "react";
import CTAButton from "./ui/CtaButton";
const BrandStory = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-12">
      <div className="container-xlarge">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="text-sm text-gray-500 mb-4">FEATURED</div>
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              The Summer Edit
            </h2>
            <p className="text-gray-600 mb-8 max-w-md">
              Lightweight fabrics, vibrant colors, and effortless silhouettes
              designed for long days and warm evenings.
            </p>
            <div className="space-y-4 mb-10">
              {[
                "Breathable linens",
                "Silk-blend dresses",
                "Cotton essentials",
                "Straw accessories",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <CTAButton
              text="Shop Summer Edit"
              variant="red"
              url={"collections/1"}
            />
          </div>

          {/* Image */}
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80"
                alt="Summer 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-lg mt-8">
              <img
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80"
                alt="Summer 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
