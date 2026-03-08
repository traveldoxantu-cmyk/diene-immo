import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import { MapPin, Maximize, Bed, Bath, Filter, Search, SlidersHorizontal, X, ArrowRight, Phone } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const villaImg = 'https://images.unsplash.com/photo-1650519876461-c516be8be76c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWxsYSUyMHN3aW1taW5nJTIwcG9vbCUyMHRyb3BpY2FsfGVufDF8fHx8MTc3MjM3NjI3Mnww&ixlib=rb-4.1.0&q=80&w=600';
const apartmentImg = 'https://images.unsplash.com/photo-1663756915301-2ba688e078cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzcyMzEyODQ1fDA&ixlib=rb-4.1.0&q=80&w=600';
const penthouseImg = 'https://images.unsplash.com/photo-1744368092994-86779aeed0b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwZW50aG91c2UlMjBjaXR5JTIwdmlldyUyMGJlZHJvb20lMjBsdXh1cnl8ZW58MXx8fHwxNzcyMzc2Mjc1fDA&ixlib=rb-4.1.0&q=80&w=600';
const houseImg = 'https://images.unsplash.com/photo-1616970972068-4fe847e642da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBob3VzZSUyMGZhY2FkZSUyMGFyY2hpdGVjdHVyZSUyMGRha2FyfGVufDF8fHx8MTc3MjM3NjI3NXww&ixlib=rb-4.1.0&q=80&w=600';
const officeImg = 'https://images.unsplash.com/photo-1742156524915-f72d6332f38f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwc3BhY2UlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MjM3NjI3NXww&ixlib=rb-4.1.0&q=80&w=600';
const luxuryImg = 'https://images.unsplash.com/photo-1746458258536-b9ee5db20a73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3MjI5Mjc3N3ww&ixlib=rb-4.1.0&q=80&w=600';

interface Property {
  id: number;
  title: string;
  price: number;
  priceLabel: string;
  location: string;
  zone: string;
  surface: number;
  surfaceLabel: string;
  bedrooms: number;
  bathrooms: number;
  type: 'Vente' | 'Location';
  category: string;
  img: string;
  badge: string;
  featured: boolean;
}

const allProperties: Property[] = [
  { id: 1, title: 'Villa Moderne Almadies', price: 250000000, priceLabel: '250 000 000 FCFA', location: 'Les Almadies, Dakar', zone: 'Almadies', surface: 350, surfaceLabel: '350 m²', bedrooms: 5, bathrooms: 3, type: 'Vente', category: 'Villa', img: villaImg, badge: 'Nouveau', featured: true },
  { id: 2, title: 'Appartement Luxe Plateau', price: 850000, priceLabel: '850 000 FCFA/mois', location: 'Plateau, Dakar', zone: 'Plateau', surface: 120, surfaceLabel: '120 m²', bedrooms: 3, bathrooms: 2, type: 'Location', category: 'Appartement', img: apartmentImg, badge: 'Disponible', featured: true },
  { id: 3, title: 'Penthouse Vue Mer', price: 380000000, priceLabel: '380 000 000 FCFA', location: 'Corniche Ouest, Dakar', zone: 'Corniche', surface: 280, surfaceLabel: '280 m²', bedrooms: 4, bathrooms: 3, type: 'Vente', category: 'Penthouse', img: penthouseImg, badge: 'Premium', featured: true },
  { id: 4, title: 'Maison Familiale Fann', price: 135000000, priceLabel: '135 000 000 FCFA', location: 'Fann Hock, Dakar', zone: 'Fann', surface: 200, surfaceLabel: '200 m²', bedrooms: 4, bathrooms: 2, type: 'Vente', category: 'Maison', img: houseImg, badge: 'Disponible', featured: false },
  { id: 5, title: 'Bureau Commercial Plateau', price: 1200000, priceLabel: '1 200 000 FCFA/mois', location: 'Plateau, Dakar', zone: 'Plateau', surface: 180, surfaceLabel: '180 m²', bedrooms: 0, bathrooms: 2, type: 'Location', category: 'Bureau', img: officeImg, badge: 'Nouveau', featured: false },
  { id: 6, title: 'Villa Prestige Mermoz', price: 420000000, priceLabel: '420 000 000 FCFA', location: 'Mermoz, Dakar', zone: 'Mermoz', surface: 500, surfaceLabel: '500 m²', bedrooms: 6, bathrooms: 4, type: 'Vente', category: 'Villa', img: luxuryImg, badge: 'Exclusif', featured: true },
  { id: 7, title: 'Studio Meublé Liberté 6', price: 350000, priceLabel: '350 000 FCFA/mois', location: 'Liberté 6, Dakar', zone: 'Liberté', surface: 45, surfaceLabel: '45 m²', bedrooms: 1, bathrooms: 1, type: 'Location', category: 'Studio', img: apartmentImg, badge: 'Disponible', featured: false },
  { id: 8, title: 'Duplex Moderne Ouakam', price: 180000000, priceLabel: '180 000 000 FCFA', location: 'Ouakam, Dakar', zone: 'Ouakam', surface: 220, surfaceLabel: '220 m²', bedrooms: 4, bathrooms: 3, type: 'Vente', category: 'Duplex', img: houseImg, badge: 'Réduction', featured: false },
  { id: 9, title: 'Appartement Haut Standing', price: 650000, priceLabel: '650 000 FCFA/mois', location: 'Point E, Dakar', zone: 'Point E', surface: 95, surfaceLabel: '95 m²', bedrooms: 2, bathrooms: 1, type: 'Location', category: 'Appartement', img: penthouseImg, badge: 'Disponible', featured: false },
];

const categories = ['Tous', 'Appartement', 'Villa', 'Maison', 'Studio', 'Bureau', 'Penthouse', 'Duplex'];
const zones = ['Toutes', 'Almadies', 'Plateau', 'Corniche', 'Fann', 'Mermoz', 'Liberté', 'Ouakam', 'Point E'];

export function Properties() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'Tous' | 'Vente' | 'Location'>('Tous');
  const [categoryFilter, setCategoryFilter] = useState('Tous');
  const [zoneFilter, setZoneFilter] = useState('Toutes');
  const [priceRange, setPriceRange] = useState([0, 500000000]);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = allProperties.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'Tous' || p.type === typeFilter;
    const matchCategory = categoryFilter === 'Tous' || p.category === categoryFilter;
    const matchZone = zoneFilter === 'Toutes' || p.zone === zoneFilter;
    const matchPrice = p.price <= priceRange[1];
    return matchSearch && matchType && matchCategory && matchZone && matchPrice;
  });

  const clearFilters = () => {
    setSearch('');
    setTypeFilter('Tous');
    setCategoryFilter('Tous');
    setZoneFilter('Toutes');
    setPriceRange([0, 500000000]);
  };

  const activeFilters = [
    typeFilter !== 'Tous' && typeFilter,
    categoryFilter !== 'Tous' && categoryFilter,
    zoneFilter !== 'Toutes' && zoneFilter,
  ].filter(Boolean);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-[#0273A7]/30 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#D30000]/30 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-8 h-0.5 bg-[#D30000]" />
              <span className="text-[#D30000] text-sm font-semibold tracking-wider uppercase" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Notre catalogue
              </span>
              <span className="w-8 h-0.5 bg-[#D30000]" />
            </div>
            <h1 className="text-5xl lg:text-6xl text-white mb-4" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
              Biens <span className="text-[#D30000] italic">Disponibles</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-xl mx-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Découvrez notre sélection de biens immobiliers à Dakar — vente et location.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search + Filters Bar */}
      <section className="sticky top-[72px] z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un bien, une adresse..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#D30000]/30 focus:border-[#D30000] bg-gray-50"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              />
            </div>

            {/* Type Tabs */}
            <div className="flex rounded-lg border border-gray-200 overflow-hidden">
              {(['Tous', 'Vente', 'Location'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-4 py-2.5 text-sm font-medium transition-colors ${typeFilter === t
                    ? 'bg-[#D30000] text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Filters Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${showFilters ? 'bg-[#0273A7] text-white border-[#0273A7]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <SlidersHorizontal size={16} />
              Filtres
              {activeFilters.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#D30000] text-white text-xs flex items-center justify-center">
                  {activeFilters.length}
                </span>
              )}
            </button>
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 pb-2 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-100 mt-3">
                  {/* Category */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      Catégorie
                    </label>
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D30000]/30 bg-white"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {categories.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>

                  {/* Zone */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      Zone
                    </label>
                    <select
                      value={zoneFilter}
                      onChange={(e) => setZoneFilter(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D30000]/30 bg-white"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {zones.map((z) => <option key={z}>{z}</option>)}
                    </select>
                  </div>

                  {/* Clear */}
                  <div className="flex items-end">
                    <button
                      onClick={clearFilters}
                      className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#D30000] transition-colors"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      <X size={16} />
                      Réinitialiser les filtres
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Count */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-600 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <span className="font-semibold text-gray-900">{filtered.length}</span> bien{filtered.length !== 1 ? 's' : ''} trouvé{filtered.length !== 1 ? 's' : ''}
            </p>
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {activeFilters.map((f, i) => (
                  <span key={i} className="text-xs bg-[#D30000]/10 text-[#D30000] px-3 py-1 rounded-full font-medium" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {f}
                  </span>
                ))}
              </div>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
                <Search size={32} className="text-gray-400" />
              </div>
              <h3 className="text-2xl text-gray-700 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>Aucun bien trouvé</h3>
              <p className="text-gray-500 mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>Essayez de modifier vos critères de recherche.</p>
              <button
                onClick={clearFilters}
                className="bg-[#D30000] text-white px-6 py-3 rounded-lg font-semibold"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filtered.map((prop) => (
                  <motion.div
                    key={prop.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1 border border-gray-100"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden h-56">
                      <ImageWithFallback
                        src={prop.img}
                        alt={prop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                        <span
                          className="text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md"
                          style={{ backgroundColor: prop.type === 'Vente' ? '#D30000' : '#0273A7', fontFamily: 'Poppins, sans-serif' }}
                        >
                          {prop.type}
                        </span>
                        {prop.badge && (
                          <span className="bg-white/95 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-md" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            {prop.badge}
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-3 right-3">
                        <span className="bg-white/95 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full shadow" style={{ fontFamily: 'Poppins, sans-serif' }}>
                          {prop.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-lg text-gray-900 mb-2 group-hover:text-[#D30000] transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {prop.title}
                      </h3>

                      <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        <MapPin size={13} className="text-[#D30000]" />
                        {prop.location}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        <div className="flex items-center gap-1">
                          <Maximize size={12} className="text-[#0273A7]" />
                          {prop.surfaceLabel}
                        </div>
                        {prop.bedrooms > 0 && (
                          <div className="flex items-center gap-1">
                            <Bed size={12} className="text-[#0273A7]" />
                            {prop.bedrooms} ch.
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Bath size={12} className="text-[#0273A7]" />
                          {prop.bathrooms} sdb
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-[#D30000] font-bold" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem' }}>
                          {prop.priceLabel}
                        </span>
                        <Link
                          to="/contact"
                          className="flex items-center gap-1.5 bg-gray-900 hover:bg-[#D30000] text-white text-xs px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          Voir détails <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Vous ne trouvez pas ce que vous cherchez ?
            </h2>
            <p className="text-gray-500 mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Contactez-nous et nous trouverons le bien parfait selon vos critères spécifiques.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#D30000] hover:bg-[#b00000] text-white px-8 py-4 rounded-lg font-bold transition-all duration-200 shadow-lg"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <Phone size={18} />
              Contacter un conseiller
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
