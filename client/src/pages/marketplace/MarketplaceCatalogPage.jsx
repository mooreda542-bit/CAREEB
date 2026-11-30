import React, { useState, useMemo } from 'react';
import { useDirection } from '../../context/DirectionContext';
import {
  MARKETPLACE_CATEGORIES,
  getUserListings,
  getFavorites,
  toggleFavorite,
} from '../../data/mockData';
import { Container } from '../../components/ui/Container';
import { Section } from '../../components/ui/Section';
import {
  PageTitle,
  SectionTitle,
  CardTitle,
  BodyText,
  SubtleText,
} from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import {
  Search,
  MapPin,
  Heart,
  Tag,
  Filter,
  PlusCircle,
  SlidersHorizontal,
  ArrowUpDown,
  ShoppingBag,
  Tv,
  Sofa,
  Wrench,
  Sparkles,
  Layers,
  ArrowRight,
  ArrowLeft,
  X,
} from 'lucide-react';

export function MarketplaceCatalogPage({ onNavigate, onSelectProduct, onPublishListing }) {
  const { language, t, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [maxPrice, setMaxPrice] = useState(30000);
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'price_asc' | 'price_desc'
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const allListings = getUserListings();

  const handleToggleFavorite = (e, itemId) => {
    e.stopPropagation();
    const updated = toggleFavorite(itemId);
    setFavorites(updated);
  };

  const locations = [
    { value: 'all', label: language === 'ar' ? 'جميع المناطق' : 'All Areas' },
    { value: 'المعادي', label: language === 'ar' ? 'المعادي ودجلة' : 'Maadi' },
    { value: 'التجمع', label: language === 'ar' ? 'التجمع الخامس والقاهرة الجديدة' : 'New Cairo' },
    { value: 'الشيخ زايد', label: language === 'ar' ? 'الشيخ زايد و٦ أكتوبر' : 'Sheikh Zayed' },
    { value: 'مدينة نصر', label: language === 'ar' ? 'مدينة نصر ومصر الجديدة' : 'Nasr City' },
    { value: 'المهندسين', label: language === 'ar' ? 'المهندسين والدقي' : 'Mohandessin' },
  ];

  const categoryIcons = {
    all: Layers,
    furniture: Sofa,
    appliances: Sparkles,
    electronics: Tv,
    tools: Wrench,
    household: ShoppingBag,
    other: Tag,
  };

  // Filtering & Sorting
  const filteredListings = useMemo(() => {
    return allListings
      .filter((item) => {
        // Category
        if (selectedCategory !== 'all' && item.category !== selectedCategory) {
          return false;
        }
        // Location
        if (selectedLocation !== 'all' && !item.location.includes(selectedLocation)) {
          return false;
        }
        // Condition
        if (selectedCondition !== 'all' && item.condition !== selectedCondition) {
          return false;
        }
        // Price
        if (item.priceEgp > maxPrice) {
          return false;
        }
        // Search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = item.title.toLowerCase().includes(q) || item.titleEn?.toLowerCase().includes(q);
          const matchesDesc = item.description.toLowerCase().includes(q);
          if (!matchesTitle && !matchesDesc) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.priceEgp - b.priceEgp;
        if (sortBy === 'price_desc') return b.priceEgp - a.priceEgp;
        return 0; // 'newest' default
      });
  }, [allListings, selectedCategory, selectedLocation, selectedCondition, maxPrice, searchQuery, sortBy]);

  return (
    <div className="w-full">
      {/* Catalog Hero Banner */}
      <Section spacing="sm" className="bg-white border-b border-brand-border">
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="accent" size="sm">
                  {t('brand.marketplaceTag')}
                </Badge>
                <span className="text-xs text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 font-medium">
                  DEMO MARKETPLACE • إعلانات تجريبية
                </span>
              </div>
              <PageTitle>
                {language === 'ar' ? 'سوق المستعمل المصري الموثوق' : 'Egyptian Second-Hand Marketplace'}
              </PageTitle>
              <BodyText size="normal" className="max-w-2xl">
                {language === 'ar'
                  ? 'تصفح آلاف الأجهزة المنزلية، الأثاث، والإلكترونيات بحالة ممتازة وتواصل مباشر مع المالك.'
                  : 'Browse quality furniture, appliances, and electronics with direct seller communication.'}
              </BodyText>
            </div>

            <Button
              variant="accent"
              size="lg"
              startIcon={PlusCircle}
              onClick={() => onPublishListing && onPublishListing()}
            >
              {language === 'ar' ? 'أضف إعلانك مجاناً' : 'Post Free Listing'}
            </Button>
          </div>

          {/* Search Bar & Quick Categories */}
          <div className="mt-8 p-3 rounded-2xl bg-brand-bg border border-brand-border grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'ar'
                    ? 'ابحث عن منتج (غسالة، شاشة، صالون، دريل)...'
                    : 'Search products by title or keywords...'
                }
                className="w-full rounded-xl border border-brand-border bg-white ps-10 pe-4 py-2.5 text-sm text-brand-text-main placeholder:text-brand-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
            <div className="md:col-span-4 flex items-center gap-2">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text-main focus:outline-none focus:ring-2 focus:ring-brand-blue/20 cursor-pointer"
              >
                {locations.map((loc) => (
                  <option key={loc.value} value={loc.value}>
                    {loc.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowMobileFilters((prev) => !prev)}
                className="md:hidden p-2.5 rounded-xl border border-brand-border bg-white text-brand-text-secondary"
                aria-label="Filter"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-2 scrollbar-none">
            {MARKETPLACE_CATEGORIES.map((cat) => {
              const Icon = categoryIcons[cat.id] || Tag;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`
                    px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-2 transition-all
                    ${
                      isSelected
                        ? 'bg-brand-green text-white shadow-sm'
                        : 'bg-white border border-brand-border text-brand-text-secondary hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? cat.nameAr : cat.nameEn}</span>
                </button>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Main Grid & Filters Sidebar */}
      <Section spacing="normal" bg="bg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Desktop Filters Sidebar (3 cols) */}
            <div className="hidden lg:block lg:col-span-3 space-y-6">
              <Card className="p-5 border-brand-border space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                  <h4 className="font-bold text-sm text-brand-navy flex items-center gap-2">
                    <Filter className="w-4 h-4 text-brand-blue" />
                    <span>{language === 'ar' ? 'تصفية المنتجات' : 'Filter Listings'}</span>
                  </h4>
                  {(selectedCategory !== 'all' ||
                    selectedLocation !== 'all' ||
                    selectedCondition !== 'all' ||
                    maxPrice < 30000 ||
                    searchQuery) && (
                    <button
                      onClick={() => {
                        setSelectedCategory('all');
                        setSelectedLocation('all');
                        setSelectedCondition('all');
                        setMaxPrice(30000);
                        setSearchQuery('');
                      }}
                      className="text-xs text-brand-blue hover:underline"
                    >
                      {language === 'ar' ? 'إعادة ضبط' : 'Reset'}
                    </button>
                  )}
                </div>

                {/* Condition Filter */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-text-main block">
                    {language === 'ar' ? 'حالة المنتج' : 'Condition'}
                  </label>
                  <div className="space-y-1.5 text-xs">
                    {[
                      { id: 'all', label: language === 'ar' ? 'جميع الحالات' : 'All Conditions' },
                      { id: 'like_new', label: language === 'ar' ? 'كالجديد / استعمال خفيف' : 'Like New' },
                      { id: 'good', label: language === 'ar' ? 'حالة ممتازة' : 'Good / Working' },
                      { id: 'fair', label: language === 'ar' ? 'حالة متوسطة ومقبولة' : 'Fair' },
                    ].map((cond) => (
                      <label key={cond.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="condition"
                          checked={selectedCondition === cond.id}
                          onChange={() => setSelectedCondition(cond.id)}
                          className="text-brand-blue focus:ring-brand-blue"
                        />
                        <span className="text-brand-text-secondary">{cond.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Slider */}
                <div className="space-y-2 pt-2 border-t border-brand-border">
                  <div className="flex items-center justify-between text-xs">
                    <label className="font-semibold text-brand-text-main">
                      {language === 'ar' ? 'الحد الأقصى للسعر:' : 'Max Price:'}
                    </label>
                    <span className="font-bold text-brand-blue">{maxPrice} ج.م</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="30000"
                    step="500"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-brand-blue cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-brand-text-muted">
                    <span>٥٠٠ ج.م</span>
                    <span>٣٠,٠٠٠ ج.م</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Products Grid (9 cols) */}
            <div className="lg:col-span-9 space-y-6">
              {/* Toolbar: Count & Sort */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-brand-border">
                <div className="flex items-center gap-2 text-xs text-brand-text-secondary">
                  <span>
                    {language === 'ar'
                      ? `عرض ${filteredListings.length} منتج متاح`
                      : `Showing ${filteredListings.length} available items`}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-brand-text-muted">{language === 'ar' ? 'ترتيب:' : 'Sort:'}</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-lg border border-brand-border bg-white px-2.5 py-1 text-xs text-brand-text-main focus:outline-none cursor-pointer"
                  >
                    <option value="newest">{language === 'ar' ? 'الأحدث إضافة' : 'Newest'}</option>
                    <option value="price_asc">{language === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                    <option value="price_desc">{language === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                  </select>
                </div>
              </div>

              {filteredListings.length === 0 ? (
                <Card className="text-center py-12 space-y-4">
                  <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
                  <p className="font-bold text-base text-brand-navy">
                    {language === 'ar' ? 'لا توجد منتجات مطابقة لخيارات التصفية' : 'No items match your filters'}
                  </p>
                  <p className="text-xs text-brand-text-secondary max-w-sm mx-auto">
                    {language === 'ar'
                      ? 'جرّب زيادة الحد الأقصى للسعر أو مسح كلمة البحث لاكتشاف المزيد.'
                      : 'Try broadening your price range or clearing keyword search.'}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedLocation('all');
                      setSelectedCondition('all');
                      setMaxPrice(30000);
                      setSearchQuery('');
                    }}
                  >
                    {language === 'ar' ? 'إعادة ضبط التصفية' : 'Reset Filters'}
                  </Button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredListings.map((item) => {
                    const isFav = favorites.includes(item.id);
                    return (
                      <Card
                        key={item.id}
                        hover
                        className="flex flex-col justify-between group overflow-hidden"
                        onClick={() => onSelectProduct && onSelectProduct(item)}
                      >
                        <div>
                          {/* Image Thumbnail with category & condition badges */}
                          <div className="h-48 rounded-xl bg-slate-100 relative overflow-hidden mb-3 border border-gray-100 flex items-center justify-center">
                            {/* Graphic Representation */}
                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-slate-100 to-slate-200 text-slate-400 group-hover:scale-105 transition-transform duration-300">
                              <ShoppingBag className="w-14 h-14 opacity-40 mb-1" />
                              <span className="text-[11px] font-semibold opacity-60 uppercase tracking-wider">
                                {item.category}
                              </span>
                            </div>

                            {/* Top Start Badge */}
                            <div className="absolute top-2.5 start-2.5">
                              <Badge variant="navy" size="sm">
                                {item.conditionLabelAr}
                              </Badge>
                            </div>

                            {/* Favorite Button */}
                            <button
                              type="button"
                              onClick={(e) => handleToggleFavorite(e, item.id)}
                              className={`
                                absolute top-2.5 end-2.5 p-2 rounded-full backdrop-blur-md transition-colors shadow-sm
                                ${
                                  isFav
                                    ? 'bg-rose-50 text-rose-600'
                                    : 'bg-white/80 text-gray-500 hover:text-rose-600 hover:bg-white'
                                }
                              `}
                              aria-label="Save to favorites"
                            >
                              <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-600' : ''}`} />
                            </button>
                          </div>

                          {/* Title */}
                          <h4 className="font-bold text-sm text-brand-text-main line-clamp-2 group-hover:text-brand-blue transition-colors mb-2">
                            {item.title}
                          </h4>

                          {/* Location & Time */}
                          <div className="flex items-center justify-between text-caption text-brand-text-secondary mb-3">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-brand-text-muted shrink-0" />
                              <span className="line-clamp-1">{item.location}</span>
                            </span>
                            <span className="shrink-0">{item.createdAt}</span>
                          </div>
                        </div>

                        {/* Price & Action */}
                        <div className="pt-3 border-t border-brand-border flex items-center justify-between">
                          <div>
                            {item.originalPriceEgp && (
                              <span className="text-xs text-brand-text-muted line-through me-1 block">
                                {item.originalPriceEgp.toLocaleString()} ج.م
                              </span>
                            )}
                            <p className="font-bold text-base text-brand-blue">
                              {item.priceEgp.toLocaleString()}{' '}
                              <span className="text-xs font-normal text-brand-text-secondary">ج.م</span>
                            </p>
                          </div>
                          <Button variant="secondary" size="sm" endIcon={ArrowIcon}>
                            {language === 'ar' ? 'التفاصيل' : 'Details'}
                          </Button>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
