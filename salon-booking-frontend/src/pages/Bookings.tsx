import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Home,
  MapPin,
  MessageCircle,
  RefreshCw,
} from 'lucide-react'

import {
  Link,useNavigate
} from 'react-router-dom'

import {
  useEffect,
  useState,
} from 'react'

import {
  getMyBookings,
  cancelBooking
} from '../bookingApi'


type Booking = {
  _id: string
  serviceName: string
  staffName: string
  date: string
  time: string
  location: 'salon' | 'home'
  amount: number
  bookingStatus: 'PENDING' | 'CONFIRMED' | 'CANCELLED'
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED'
}

export function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    loadBookings()
  }, [])

  async function handleCancelBooking(bookingId: string) {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    )

    if (!confirmed) {
      return
    }

    try {
      await cancelBooking(bookingId)

      // Refresh bookings after cancellation
      await loadBookings()
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Failed to cancel booking'
      )
    }
  }

  async function loadBookings() {
    try {
      setLoading(true)
      setError('')

      const data = await getMyBookings()

      setBookings(data)
    } catch (error) {
      console.error('Failed to load bookings:', error)

      setError(
        error instanceof Error
          ? error.message
          : 'Failed to load bookings'
      )
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="container-page py-12">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-bold text-ink/60 transition hover:text-ink"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <p className="eyebrow">
          Your appointments
        </p>

        <h1 className="mt-2 text-4xl font-black sm:text-5xl">
          My bookings.
        </h1>

        <p className="mt-8 text-ink/60">
          Loading your bookings...
        </p>

      </section>
    )
  }

  if (error) {
    return (
      <section className="container-page py-12">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-bold text-ink/60 transition hover:text-ink"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <p className="eyebrow">
          Your appointments
        </p>

        <h1 className="mt-2 text-4xl font-black sm:text-5xl">
          My bookings.
        </h1>

        <div className="mt-8 rounded-xl bg-red-50 p-4 text-red-600">
          {error}
        </div>

        <button
          onClick={loadBookings}
          className="btn-secondary mt-4"
        >
          <RefreshCw size={15} />
          Try again
        </button>

      </section>
    )
  }

  return (
    <section className="container-page py-12">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-sm font-bold text-ink/60 transition hover:text-ink"
      >
        <ArrowLeft size={17} />
        Back
      </button>

      <p className="eyebrow">
        Your appointments
      </p>

      <h1 className="mt-2 text-4xl font-black sm:text-5xl">
        My bookings.
      </h1>

      <p className="mt-4 max-w-2xl text-ink/60">
        Track upcoming appointments, payment status and support requests.
      </p>

      {bookings.length === 0 ? (

        <div className="surface mt-8 p-8 text-center">

          <h2 className="text-xl font-black">
            No bookings yet
          </h2>

          <p className="mt-2 text-ink/60">
            You don't have any appointments yet.
          </p>

          <Link
            to="/services"
            className="btn-primary mt-5 inline-flex"
          >
            Browse Services
          </Link>

        </div>

      ) : (

        <div className="mt-8 grid gap-5">

          {bookings.map((booking) => (

            <article
              key={booking._id}
              className="surface p-5 sm:p-6"
            >

              {/* TOP */}

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                <div>

                  <div className="flex flex-wrap items-center gap-3">

                    <h2 className="text-xl font-black">
                      {booking.serviceName}
                    </h2>

                    <span
                      className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-bold

                        ${
                          booking.bookingStatus === 'CONFIRMED'
                            ? 'bg-emerald-100 text-emerald-700'
                            : booking.bookingStatus === 'PENDING'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-red-100 text-red-700'
                        }
                      `}
                    >
                      {booking.bookingStatus}
                    </span>

                  </div>

                  <p className="mt-2 text-sm text-ink/50">
                    Booking ID: {booking._id}
                  </p>

                </div>

                <p className="text-2xl font-black">
                  ₹{booking.amount}
                </p>

              </div>

              {/* DETAILS */}

              <div className="mt-5 grid gap-3 text-sm text-ink/65 sm:grid-cols-4">

                <span className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  {booking.date}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {booking.time}
                </span>

                <span className="flex items-center gap-2">
                  <UserIcon />
                  {booking.staffName}
                </span>

                <span className="flex items-center gap-2">

                  {booking.location === 'home' ? (
                    <Home size={16} />
                  ) : (
                    <MapPin size={16} />
                  )}

                  {booking.location === 'home'
                    ? 'At Home'
                    : 'At Salon'}

                </span>

              </div>

              {/* PAYMENT STATUS */}

              <div className="mt-4 text-sm">

                <span className="text-ink/50">
                  Payment:
                </span>{' '}

                <span
                  className={
                    booking.paymentStatus === 'PAID'
                      ? 'font-semibold text-emerald-600'
                      : booking.paymentStatus === 'FAILED'
                      ? 'font-semibold text-red-600'
                      : 'font-semibold text-amber-600'
                  }
                >
                  {booking.paymentStatus}
                </span>

              </div>

              {/* ACTIONS */}

              <div className="mt-5 flex flex-wrap gap-2 border-t border-ink/10 pt-4">

                <button
                  className="btn-secondary"
                  disabled={
                    booking.bookingStatus === 'CANCELLED'
                  }
                >
                  <RefreshCw size={15} />
                  Reschedule
                </button>

                <Link
                  to="/support"
                  className="btn-secondary"
                >
                  <MessageCircle size={15} />
                  Chat
                </Link>

                {booking.bookingStatus !== 'CANCELLED' && (
                  <button
                    onClick={() =>
                      handleCancelBooking(booking._id)
                    }
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Cancel Booking
                  </button>
                )}

              </div>

            </article>

          ))}

        </div>

      )}

    </section>
  )
}


function UserIcon() {
  return (
    <span className="inline-flex">
      <MapPin size={16} />
    </span>
  )
}