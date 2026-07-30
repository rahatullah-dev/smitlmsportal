import React, { useState } from 'react';
import Container from '../../components/common/ui/Container';
import PageHeader from '../../components/common/ui/PageHeader';
import GalleryItem from '../../components/public/GalleryItem';
import LightboxModal from '../../components/public/LightboxModal';
import { mockGallery, GALLERY_CATEGORIES } from '../../data/mockGallery';
import { Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);

  const filteredGallery = mockGallery.filter((item) => {
    return selectedCategory === 'All' || item.category === selectedCategory;
  });

  return (
    <div className="py-10 space-y-10">
      <Container>
        <PageHeader
          title="Campus Life, Labs & Hackathons Gallery"
          subtitle="Visual highlights from SMIT IT computer labs, hackathons, guest seminars, and graduation ceremonies."
          breadcrumbs={['Home', 'Gallery']}
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 my-6">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredGallery.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <GalleryItem
                key={item.id}
                item={item}
                onClick={(gal) => setActiveLightboxItem(gal)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
            <ImageIcon className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">No images found for this category</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Select another gallery category tab above to inspect SMIT activity photos.
            </p>
          </div>
        )}
      </Container>

      {/* Lightbox Modal */}
      <LightboxModal
        item={activeLightboxItem}
        isOpen={!!activeLightboxItem}
        onClose={() => setActiveLightboxItem(null)}
      />
    </div>
  );
}
