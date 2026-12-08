import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://codecrafter.co.in'

const INDEXABLE_ROUTES = new Set([
  '/',
  '/about',
  '/team',
  '/careers',
  '/testimonials',
  '/contact',
  '/engineering-standards',
  '/security-ip-protection',
  '/case-studies',
  '/schedule-consultation',
  '/web-design',
  '/web-development',
  '/website-redesign',
  '/e-commerce',
  '/website-maintenance',
  '/services/staff-augmentation',
  '/services/dedicated-teams',
  '/services/software-outsourcing',
  '/services/ai-transformation',
  '/services/frontend-development',
  '/services/backend-development',
  '/services/cms-development',
  '/services/api-integration',
  '/services/wireframing-prototyping',
  '/services/design-systems',
  '/services/landing-page-design',
  '/services/saas-web-platforms',
  '/services/web-performance-optimization',
  '/services/qa-testing-automation',
  '/hosting/shared',
  '/hosting/vps',
  '/hosting/cloud',
  '/hosting/domain-registration',
  '/app-studio/android',
  '/app-studio/ios',
  '/app-studio/hybrid',
  '/app-studio/flutter',
  '/app-studio/pwa',
  '/app-studio/mobile-ui-design-systems',
  '/app-studio/offline-first-architecture',
  '/app-studio/realtime-features',
  '/app-studio/payments-in-app-purchases',
  '/app-studio/app-performance-optimization',
  '/app-studio/app-store-launch-qa',
  '/app-studio/store-submission',
  '/app-studio/crashlytics-bug-monitoring',
  '/app-studio/app-version-upgrades',
  '/app-studio/mobile-sla-support',
  '/digital-booster/seo',
  '/digital-booster/google-ads',
  '/digital-booster/local-seo',
  '/digital-booster/social-media',
  '/digital-booster/content-marketing',
  '/digital-booster/branding',
  '/software/crm',
  '/software/erp',
  '/software/hrms',
  '/software/billing',
  '/software/school-management',
  '/software/hospital-management',
])

const getCanonicalUrl = (pathname) => {
  const trimmed = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/'
  const normalized = trimmed.toLowerCase()
  const canonicalPath = INDEXABLE_ROUTES.has(normalized) ? normalized : '/'
  return `${SITE_URL}${canonicalPath}`
}

const upsertHeadTag = (selector, createTag, attrName, attrValue) => {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = createTag()
    document.head.appendChild(element)
  }
  element.setAttribute(attrName, attrValue)
}

/**
 * Synchronizes the document canonical link, Open Graph URL, and Twitter URL
 * with the active route while preserving all existing paths.
 */
const SeoCanonical = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const canonicalUrl = getCanonicalUrl(pathname)

    upsertHeadTag(
      'link[rel="canonical"]',
      () => {
        const link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        return link
      },
      'href',
      canonicalUrl,
    )

    upsertHeadTag(
      'meta[property="og:url"]',
      () => {
        const meta = document.createElement('meta')
        meta.setAttribute('property', 'og:url')
        return meta
      },
      'content',
      canonicalUrl,
    )

    upsertHeadTag(
      'meta[name="twitter:url"]',
      () => {
        const meta = document.createElement('meta')
        meta.setAttribute('name', 'twitter:url')
        return meta
      },
      'content',
      canonicalUrl,
    )
  }, [pathname])

  return null
}

export default SeoCanonical
