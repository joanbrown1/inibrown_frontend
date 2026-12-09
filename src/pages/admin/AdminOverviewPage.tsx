import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, BookOpen, Calendar, FolderOpen, Image as ImageIcon, Inbox } from 'lucide-react'
import { fetchAdminOverview } from '@/services/api/admin'

export function AdminOverviewPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['admin', 'overview'],
    queryFn: fetchAdminOverview,
  })

  if (isLoading) {
    return <p className="text-sm text-midnight/60">Loading studio overview…</p>
  }

  if (isError || !data) {
    return (
      <p className="text-sm text-crimson">
        Unable to load overview data. Ensure the Laravel backend is running.
      </p>
    )
  }

  const cards = [
    {
      label: 'Published Artworks',
      value: data.counts.artworksPublished,
      sub: `${data.counts.artworksTotal} total · ${data.counts.artworksFeatured} featured`,
      to: '/admin/artworks',
      icon: ImageIcon,
    },
    {
      label: 'New Enquiries',
      value: data.counts.enquiriesNew,
      sub: `${data.counts.enquiriesTotal} total enquiries`,
      to: '/admin/enquiries',
      icon: Inbox,
    },
    {
      label: 'Collections',
      value: data.counts.collectionsTotal,
      sub: 'Curated groupings',
      to: '/admin/collections',
      icon: FolderOpen,
    },
    {
      label: 'Exhibitions',
      value: data.counts.exhibitionsTotal,
      sub: `${data.counts.publicationsTotal} publications`,
      to: '/admin/exhibitions',
      icon: Calendar,
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-midnight">Overview</h2>
          <p className="mt-1 text-sm text-midnight/60">
            Live summary of artworks, exhibitions, publications and studio enquiries.
          </p>
        </div>
        <Link
          to="/admin/artworks"
          className="inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2 text-xs font-medium text-ivory no-underline transition-colors hover:bg-sunset"
        >
          <span>Manage Artworks</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.label}
              to={card.to}
              className="group rounded-2xl border border-midnight/10 bg-[#fafaf9] p-5 no-underline transition-all hover:border-midnight/25 hover:bg-white hover:shadow-xs"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-midnight/50">
                  {card.label}
                </p>
                <Icon className="size-4 text-midnight/40 transition-colors group-hover:text-sunset" />
              </div>
              <p className="mt-3 text-3xl font-semibold text-midnight">{card.value}</p>
              <p className="mt-1 text-xs text-midnight/55">{card.sub}</p>
            </Link>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-midnight/10 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-midnight">Recent Enquiries</h3>
            <Link
              to="/admin/enquiries"
              className="text-xs font-medium text-sunset no-underline hover:underline"
            >
              View inbox →
            </Link>
          </div>
          {data.recentEnquiries.length === 0 ? (
            <p className="py-6 text-center text-sm text-midnight/50">
              No enquiries received yet. Submissions from the Contact page will appear here.
            </p>
          ) : (
            <ul className="divide-y divide-midnight/8">
              {data.recentEnquiries.map((enquiry) => (
                <li key={enquiry.id} className="py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-midnight">
                        {enquiry.fullName}
                      </p>
                      <p className="truncate text-xs text-midnight/60">
                        {enquiry.enquiryType}
                        {enquiry.artworkReference ? ` · ${enquiry.artworkReference}` : ''}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-sunset/10 px-2.5 py-0.5 text-[11px] font-medium capitalize text-sunset">
                      {enquiry.status.replace('_', ' ')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-midnight/10 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-midnight">Recent Activity</h3>
            <BookOpen className="size-4 text-midnight/35" />
          </div>
          {data.recentActivity.length === 0 ? (
            <p className="py-6 text-center text-sm text-midnight/50">No activity recorded yet.</p>
          ) : (
            <ul className="divide-y divide-midnight/8">
              {data.recentActivity.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                  <div>
                    <span className="font-medium text-midnight">{item.user}</span>{' '}
                    <span className="text-midnight/60">{item.action}</span>
                  </div>
                  <span className="shrink-0 text-midnight/45">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
