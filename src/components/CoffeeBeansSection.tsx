import React, { useMemo, useState } from 'react';
import { Heart, MessageSquare } from 'lucide-react';
import { formatCents, MENU_CATEGORY_META } from '../data/catalog';
import { useShop } from '../context/ShopContext';
import type { MenuItem } from '../types/coffee';
import { ItemReviewsModal, StarRatingRow } from './ItemReviewsModal';
import { ResilientImage } from './ResilientImage';

export const CoffeeBeansSection: React.FC = () => {
  const {
    menuItems,
    menuLoading,
    itemPopularityById,
    reviewsByItemId,
    lovedItemIds,
    toggleLoveItem,
  } = useShop();

  const [reviewTarget, setReviewTarget] = useState<{
    item: MenuItem;
    initialStars: number;
  } | null>(null);

  const beanItems = useMemo(
    () => menuItems.filter((item) => item.category === 'Coffee Beans'),
    [menuItems]
  );

  const meta = MENU_CATEGORY_META['Coffee Beans'];

  return (
    <section
      id="coffee-beans"
      aria-labelledby="coffee-beans-heading"
      className="py-14 lg:py-20 bg-[#F3F1EC] border-b border-[#E6E2D8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-10 border-b border-[#DFD9CC]">
          <div className="max-w-[70ch]">
            <p className="text-xs font-medium text-[#B9423A] mb-2">
              {meta.subtitle}
            </p>
            <h2
              id="coffee-beans-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#181615] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Coffee beans in a bag
            </h2>
            {meta.description && (
              <p className="text-sm sm:text-[15px] text-[#4E4842] leading-relaxed mt-3">
                {meta.description}
              </p>
            )}
          </div>

          <div className="text-xs font-mono-tabular text-[#6B645C] shrink-0">
            <span>{beanItems.length} roasts &amp; origins · 125g bags</span>
          </div>
        </div>

        {menuLoading && beanItems.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-96 rounded-xl bg-white border border-[#E6E2D8] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beanItems.map((item) => {
              const pop = itemPopularityById[item.id] ?? {
                loveCount: 140,
                orderCount: 240,
                totalInteractions: 380,
                ratingAvg: 4.9,
                ratingCount: 54,
                reviewCount: 0,
                isMostLoved: false,
              };
              const itemReviews = reviewsByItemId[item.id] ?? [];
              const latestReview = itemReviews[0];
              const isLoved = lovedItemIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className="group bg-white rounded-xl border border-[#E6E2D8] overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  {/* Default Coffee Bag Photo (framed in 4:5 portrait ratio so full bag is crisp) */}
                  <div className="aspect-[4/5] bg-[#EBE6DC] relative overflow-hidden">
                    <ResilientImage
                      imageKey={item.imageKey || 'beans'}
                      customSrc={item.imageUrl}
                      alt={`${item.name} — Mang Kape 125g coffee bean bag`}
                      label={item.name}
                      className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between border-t border-[#E6E2D8]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B645C] mb-1.5">
                        <span>Coffee Beans · 125g Bag</span>
                        {item.id === 'beans-tayao-coffee-farms' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#B9423A]">Partner Farm Since 2021</span>
                          </>
                        )}
                        {pop.isMostLoved && item.id !== 'beans-tayao-coffee-farms' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#9A6314]">Most Loved</span>
                          </>
                        )}
                        {!item.inStock && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#991B1B]">Sold Out</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-[19px] font-semibold text-[#181615] leading-snug mb-2">
                        {item.name}
                      </h3>

                      <StarRatingRow
                        item={item}
                        ratingAvg={pop.ratingAvg}
                        ratingCount={pop.ratingCount}
                        orderCount={pop.orderCount}
                        isMostLoved={pop.isMostLoved}
                        unitLabel="bags"
                        onSelectStar={(stars) =>
                          setReviewTarget({ item, initialStars: stars })
                        }
                      />

                      <p className="text-sm text-[#4E4842] leading-relaxed mb-3">
                        {item.description}
                      </p>

                      {item.tastingNotes && (
                        <p className="text-xs text-[#6B645C] mb-3">{item.tastingNotes}</p>
                      )}

                      {latestReview && (
                        <p className="text-xs text-[#4E4842] pt-2.5 mb-3 border-t border-[#EFECE4] line-clamp-2">
                          <span className="font-semibold text-[#181615]">
                            {latestReview.authorName}:
                          </span>{' '}
                          &ldquo;{latestReview.comment}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between gap-2">
                      <span className="text-[16px] font-semibold font-mono-tabular text-[#181615]">
                        {formatCents(item.priceCents)}
                      </span>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setReviewTarget({ item, initialStars: 5 })}
                          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#181615] bg-[#FAF9F6] hover:bg-[#EFECE4] border border-[#DFD9CC] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                          aria-label={`View or write reviews for ${item.name} (${itemReviews.length} written reviews)`}
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#DD5F56]" />
                          <span className="font-mono-tabular">
                            {itemReviews.length > 0
                              ? `Reviews (${itemReviews.length})`
                              : 'Review'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleLoveItem(item)}
                          aria-pressed={isLoved}
                          aria-label={`${isLoved ? 'Remove love for' : 'Love'} ${item.name} (${pop.loveCount} loves)`}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                            isLoved
                              ? 'bg-[#FDF2F2] text-[#991B1B] border-[#FECACA]'
                              : 'bg-[#FAF9F6] text-[#181615] border-[#DFD9CC] hover:bg-[#EFECE4]'
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 transition-colors ${
                              isLoved
                                ? 'fill-[#B91C1C] text-[#B91C1C]'
                                : 'text-[#6B645C]'
                            }`}
                          />
                          <span className="font-mono-tabular">
                            {pop.loveCount.toLocaleString()}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {reviewTarget && (
        <ItemReviewsModal
          item={reviewTarget.item}
          initialStars={reviewTarget.initialStars}
          onClose={() => setReviewTarget(null)}
        />
      )}
    </section>
  );
};
