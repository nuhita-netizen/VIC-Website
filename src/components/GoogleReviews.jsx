import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, ChevronDown, RefreshCw } from 'lucide-react'
import { FcGoogle } from 'react-icons/fc'
import { FaGoogle } from 'react-icons/fa'
import {
  googleReviewsUrl,
  rating as fallbackRating,
  totalReviews as fallbackTotalReviews,
  reviews as fallbackReviews,
  reviewsAsOf
} from '../config/reviews'

function getInitials(name = '') {
  return name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function GoogleReviews({ compact = false }) {
  const shouldReduceMotion = useReducedMotion()
  const [mobileIndex, setMobileIndex] = useState(0)
  const [expandedCompact, setExpandedCompact] = useState(false)

  // Dynamic review state — automatically syncs with /api/google-reviews
  const [reviews, setReviews] = useState(fallbackReviews)
  const [rating, setRating] = useState(fallbackRating)
  const [totalReviews, setTotalReviews] = useState(fallbackTotalReviews)
  const [isLive, setIsLive] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const fetchLiveReviews = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true)
    try {
      const res = await fetch('/api/google-reviews', {
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      })
      if (!res.ok) return
      const data = await res.json().catch(() => null)
      if (data?.ok && data?.live && Array.isArray(data.reviews) && data.reviews.length > 0) {
        setReviews(data.reviews)
        if (typeof data.rating === 'number') setRating(data.rating)
        if (typeof data.totalReviews === 'number') setTotalReviews(data.totalReviews)
        setIsLive(true)
      }
    } catch {
      // Gracefully keep fallback reviews if offline or API key not set yet
    } finally {
      if (manual) setRefreshing(false)
    }
  }, [])

  // Fetch on mount AND auto-refresh whenever the visitor returns to this tab (e.g., right after posting a Google review)
  useEffect(() => {
    fetchLiveReviews(false)

    const handleFocus = () => fetchLiveReviews(false)
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchLiveReviews(false)
      }
    }

    window.addEventListener('focus', handleFocus)
    document.addEventListener('visibilitychange', handleVisibility)

    // Periodic background sync every 2 minutes
    const interval = setInterval(() => fetchLiveReviews(false), 120000)

    return () => {
      window.removeEventListener('focus', handleFocus)
      document.removeEventListener('visibilitychange', handleVisibility)
      clearInterval(interval)
    }
  }, [fetchLiveReviews])

  // Compact Mode: for Contact page and above footer CTA band
  if (compact) {
    return (
      <div className="rect-card border-t-2 border-t-[#C82828] p-6 shadow-xs">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 shadow-xs">
              <FcGoogle size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-vic-ink">{rating}</span>
                <div className="flex gap-0.5 text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={15} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-semibold text-slate-500">
                Based on {totalReviews} Google reviews
                {isLive && (
                  <span className="ml-2 inline-flex items-center gap-1 text-emerald-600 font-bold">
                    • Live
                  </span>
                )}
              </p>
            </div>
          </div>

          <button
            onClick={() => setExpandedCompact(!expandedCompact)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-vic-purple/20 bg-vic-lilac/60 px-5 py-2.5 text-xs font-extrabold text-vic-purple transition hover:bg-vic-purple hover:text-white focus:outline-none focus:ring-2 focus:ring-vic-purple cursor-pointer"
            aria-expanded={expandedCompact}
            aria-label={expandedCompact ? 'Hide reviews' : 'Read student and parent reviews here'}
          >
            <span>{expandedCompact ? 'Hide reviews' : 'Read reviews here'}</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${expandedCompact ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <AnimatePresence>
          {expandedCompact && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="mt-6 overflow-hidden border-t border-slate-100 pt-6"
            >
              <div className="auto-grid">
                {reviews.map((rev) => (
                  <ReviewCard key={rev.id} rev={rev} shouldReduceMotion={shouldReduceMotion} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // Full Section Mode: renders all reviews directly on the page with auto-layout
  return (
    <section id="google-reviews" className="section-pad bg-white relative overflow-hidden scroll-mt-20">
      <div className="container-shell">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">GOOGLE REVIEWS</p>
            <h2 className="section-title mt-2">What our students and parents say</h2>

            {/* Overall Rating Row */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200/80 shadow-xs">
                <FcGoogle size={22} />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-vic-ink">{rating}</span>
                <div className="flex gap-0.5 text-amber-400" aria-label={`Rating: ${rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <span className="text-sm font-semibold text-slate-500">
                • Based on {totalReviews} Google reviews
              </span>
              {isLive && (
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Google Sync
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons: Write a review + Sync Now */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fetchLiveReviews(true)}
              disabled={refreshing}
              aria-label="Refresh latest Google reviews"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
              <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
            </button>
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Write a review on Google for VIC Overseas Education"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-vic-purple/20 bg-white px-5 py-2.5 text-xs font-extrabold text-vic-purple shadow-sm transition hover:bg-vic-lilac hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-vic-purple"
            >
              <FaGoogle size={13} />
              <span>Write a review on Google</span>
            </a>
          </div>
        </div>

        {/* Desktop & Tablet Auto-Layout Grid View */}
        <div className="mt-12 hidden sm:grid auto-grid">
          {reviews.map((rev) => (
            <ReviewCard key={rev.id} rev={rev} shouldReduceMotion={shouldReduceMotion} />
          ))}
        </div>

        {/* Mobile Swipeable Carousel View */}
        <div className="mt-8 sm:hidden">
          <AnimatePresence mode="wait">
            <ReviewCard
              key={reviews[mobileIndex]?.id || mobileIndex}
              rev={reviews[mobileIndex] || reviews[0]}
              shouldReduceMotion={shouldReduceMotion}
            />
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between">
            <button
              onClick={() =>
                setMobileIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))
              }
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-vic-purple"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-1.5">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setMobileIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    mobileIndex === i ? 'w-6 bg-vic-purple' : 'w-2.5 bg-slate-300'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setMobileIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1))
              }
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-vic-purple"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <p className="mt-10 text-center text-xs leading-5 text-slate-400">
          {isLive
            ? 'Synced live with Google Maps reviews. Newly posted reviews appear automatically.'
            : `Reviews shown from Google. Ratings and review counts are as of ${reviewsAsOf} and auto-sync when Google Places API is connected.`}
        </p>
      </div>
    </section>
  )
}

function ReviewCard({ rev, shouldReduceMotion }) {
  const [expanded, setExpanded] = useState(false)
  if (!rev) return null

  return (
    <motion.div
      layout
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={shouldReduceMotion ? {} : { y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#F8FAFC] border-t-2 border-t-[#172E6E] hover:border-t-[#C82828] p-6 shadow-xs hover:bg-[#F3F6FC] hover:shadow-card transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-vic-lilac text-sm font-black text-vic-purple shadow-xs"
              aria-hidden="true"
            >
              {getInitials(rev.name)}
            </div>
            <div>
              <h3 className="font-extrabold text-vic-ink text-sm sm:text-base leading-snug">
                {rev.name}
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                <FcGoogle size={13} /> Google review
                {rev.relativeTime ? ` • ${rev.relativeTime}` : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex gap-1 text-amber-400" aria-label={`Rating: ${rev.rating} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              size={15}
              className={s <= (rev.rating || 5) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
            />
          ))}
        </div>

        <div className="mt-3.5">
          <p
            className={`text-sm leading-7 text-slate-600 transition-all ${
              !expanded ? 'line-clamp-6' : ''
            }`}
          >
            “{rev.text}”
          </p>

          {(rev.text && rev.text.length > 220) || rev.truncated ? (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-vic-purple hover:underline focus:outline-none cursor-pointer"
              aria-label={expanded ? `Show less of ${rev.name}'s review` : `Read more of ${rev.name}'s review`}
            >
              <span>{expanded ? 'Show less' : 'Read full review'}</span>
            </button>
          ) : null}
        </div>
      </div>
    </motion.div>
  )
}
