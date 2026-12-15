/**
 * Vercel Serverless Function: GET /api/google-reviews
 * Dynamically fetches the latest Google Maps reviews for VIC Overseas Education
 * using the Google Places API (New) so new reviews appear automatically.
 *
 * Required Vercel Environment Variables for live auto-sync:
 * - GOOGLE_PLACES_API_KEY
 * - GOOGLE_PLACE_ID (optional — auto-resolved for VIC Overseas Education if omitted)
 */

async function resolvePlaceId(apiKey) {
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.id,places.displayName'
    },
    body: JSON.stringify({
      textQuery: 'VIC Overseas Education Devarayamjal Telangana'
    })
  })
  if (!res.ok) return null
  const data = await res.json()
  return data?.places?.[0]?.id || null
}

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  // Revalidate every 60 seconds at the edge so newly added Google reviews appear automatically
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  let placeId = process.env.GOOGLE_PLACE_ID

  if (!apiKey) {
    return res.status(200).json({
      ok: true,
      live: false,
      message: 'Live Google Places sync awaits GOOGLE_PLACES_API_KEY in Vercel Environment Variables.'
    })
  }

  try {
    if (!placeId) {
      placeId = await resolvePlaceId(apiKey)
    }

    if (!placeId) {
      return res.status(200).json({
        ok: true,
        live: false,
        message: 'Could not resolve Google Place ID.'
      })
    }

    const detailsRes = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews'
        }
      }
    )

    if (!detailsRes.ok) {
      return res.status(200).json({
        ok: true,
        live: false,
        message: 'Google Places API temporarily unavailable.'
      })
    }

    const place = await detailsRes.json()
    const formattedReviews = (place.reviews || [])
      .filter((r) => r && (r.text?.text || r.originalText?.text))
      .sort((a, b) => new Date(b.publishTime || 0) - new Date(a.publishTime || 0))
      .map((r, idx) => ({
        id: r.name || `live-${idx}`,
        name: r.authorAttribution?.displayName || 'Google Reviewer',
        rating: r.rating || 5,
        text: r.text?.text || r.originalText?.text || '',
        relativeTime: r.relativePublishTimeDescription || '',
        truncated: false
      }))

    return res.status(200).json({
      ok: true,
      live: true,
      rating: place.rating || 4.9,
      totalReviews: place.userRatingCount || formattedReviews.length,
      reviews: formattedReviews,
      updatedAt: new Date().toISOString()
    })
  } catch {
    return res.status(200).json({
      ok: true,
      live: false,
      message: 'Fallback to cached reviews.'
    })
  }
}
