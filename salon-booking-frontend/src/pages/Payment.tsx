
import {
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react'

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { createBooking } from '../bookingApi'


// --------------------------------------------------
// BOOKING DRAFT TYPE
// --------------------------------------------------

type BookingDraft = {
  serviceId?: string
  serviceName?: string

  location?: 'salon' | 'home'

  date?: string
  time?: string

  staffId?: string
  staffName?: string

  address?: string
  notes?: string

  amount?: number
}


// --------------------------------------------------
// PAYMENT PAGE
// --------------------------------------------------

export function Payment() {

  const navigate = useNavigate()

  const [method, setMethod] =
    useState('card')

  const [paid, setPaid] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')


  // --------------------------------------------------
  // GET BOOKING DRAFT
  // --------------------------------------------------

  const draft = JSON.parse(
    sessionStorage.getItem(
      'salonBookingDraft'
    ) || '{}'
  ) as BookingDraft


  const amount =
    Number(draft.amount || 499)


  // --------------------------------------------------
  // CREATE BOOKING
  // --------------------------------------------------

  async function pay() {

    try {

      setLoading(true)
      setError('')


      // ----------------------------------------------
      // VALIDATE BOOKING DATA
      // ----------------------------------------------

      if (!draft.serviceId) {
        throw new Error(
          'Service information is missing'
        )
      }

      if (!draft.serviceName) {
        throw new Error(
          'Service name is missing'
        )
      }

      if (!draft.staffId) {
        throw new Error(
          'Professional information is missing'
        )
      }

      if (!draft.staffName) {
        throw new Error(
          'Professional name is missing'
        )
      }

      if (!draft.date) {
        throw new Error(
          'Booking date is missing'
        )
      }

      if (!draft.time) {
        throw new Error(
          'Booking time is missing'
        )
      }

      if (!draft.location) {
        throw new Error(
          'Booking location is missing'
        )
      }

      if (
        draft.location === 'home' &&
        !draft.address
      ) {
        throw new Error(
          'Home address is required'
        )
      }


      // ----------------------------------------------
      // CREATE BOOKING IN DATABASE
      // ----------------------------------------------

      console.log(
        'Creating booking...'
      )

      console.log(
        'Booking draft:',
        draft
      )


      const booking =
        await createBooking({

          serviceId:
            draft.serviceId,

          serviceName:
            draft.serviceName,

          staffId:
            draft.staffId,

          staffName:
            draft.staffName,

          location:
            draft.location,

          date:
            draft.date,

          time:
            draft.time,

          address:
            draft.address || '',

          notes:
            draft.notes || '',

          amount:
            amount,
        })


      console.log(
        'Booking created successfully:',
        booking
      )


      // ----------------------------------------------
      // PAYMENT SUCCESS
      // ----------------------------------------------

      sessionStorage.setItem(
        'salonPaymentStatus',
        'paid'
      )


      // Store booking ID if you need it later
      if (booking?._id) {

        sessionStorage.setItem(
          'salonBookingId',
          booking._id
        )

      }


      setPaid(true)

    } catch (err) {

      console.error(
        'Booking creation failed:',
        err
      )

      setError(
        err instanceof Error
          ? err.message
          : 'Failed to create booking'
      )

    } finally {

      setLoading(false)

    }

  }


  // --------------------------------------------------
  // SUCCESS SCREEN
  // --------------------------------------------------

  if (paid) {

    return (

      <section className="container-page py-20">

        <div className="mx-auto max-w-xl text-center surface p-10">

          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-600">

            <CheckCircle2 size={42} />

          </div>


          <p className="eyebrow mt-6">
            Payment successful
          </p>


          <h1 className="mt-3 text-4xl font-black">
            Your booking is confirmed.
          </h1>


          <p className="mt-4 text-ink/60">
            Your booking has been created successfully.
          </p>


          <button
            onClick={() =>
              navigate('/bookings')
            }
            className="btn-primary mt-7"
          >
            View my bookings
          </button>

        </div>

      </section>

    )

  }


  // --------------------------------------------------
  // PAYMENT SCREEN
  // --------------------------------------------------

  return (

    <section className="container-page py-12">

      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.8fr]">


        {/* ------------------------------------------ */}
        {/* LEFT - PAYMENT */}
        {/* ------------------------------------------ */}

        <div className="surface p-6 sm:p-8">

          <p className="eyebrow">
            Secure checkout
          </p>


          <h1 className="mt-2 text-4xl font-black">
            Complete your booking.
          </h1>


          {/* BOOKING SUMMARY */}

          <div className="mt-8 rounded-2xl bg-sand p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-ink/55">
                  Service
                </p>

                <p className="font-black">
                  {draft.serviceName ||
                    'Haircut & Styling'}
                </p>

              </div>


              <p className="text-xl font-black">
                ₹{amount}
              </p>

            </div>


            <div className="mt-4 grid gap-2 text-sm text-ink/60">

              <p>
                Location:{' '}
                <span className="font-semibold text-ink">
                  {draft.location === 'home'
                    ? 'At home'
                    : 'At salon'}
                </span>
              </p>


              <p>
                Professional:{' '}
                <span className="font-semibold text-ink">
                  {draft.staffName ||
                    'Not selected'}
                </span>
              </p>


              <p>
                Date:{' '}
                <span className="font-semibold text-ink">
                  {draft.date ||
                    'Not selected'}
                </span>
              </p>


              <p>
                Time:{' '}
                <span className="font-semibold text-ink">
                  {draft.time ||
                    'Not selected'}
                </span>
              </p>


              {draft.location === 'home' &&
                draft.address && (
                  <p>
                    Address:{' '}
                    <span className="font-semibold text-ink">
                      {draft.address}
                    </span>
                  </p>
                )}

            </div>

          </div>


          {/* ERROR */}

          {error && (

            <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">

              {error}

            </div>

          )}


          {/* PAYMENT METHOD */}

          <div className="mt-8">

            <label className="text-sm font-black">
              Payment method
            </label>


            <div className="mt-3 grid gap-3">

              <PaymentOption
                active={
                  method === 'card'
                }
                title="Credit / Debit Card"
                icon={
                  <CreditCard />
                }
                onClick={() =>
                  setMethod('card')
                }
              />


              <PaymentOption
                active={
                  method === 'upi'
                }
                title="UPI"
                icon={
                  <span className="font-black">
                    UPI
                  </span>
                }
                onClick={() =>
                  setMethod('upi')
                }
              />


              <PaymentOption
                active={
                  method === 'cash'
                }
                title="Pay at salon"
                icon={
                  <span className="font-black">
                    ₹
                  </span>
                }
                onClick={() =>
                  setMethod('cash')
                }
              />

            </div>

          </div>


          {/* CARD / UPI INPUT */}

          {method !== 'cash' && (

            <div className="mt-5 rounded-2xl border border-ink/10 p-4">

              <p className="text-sm font-black">

                {method === 'card'
                  ? 'Card details (demo)'
                  : 'UPI ID (demo)'}

              </p>


              <input
                className="mt-3 w-full rounded-xl bg-sand px-4 py-3 outline-none focus:ring-2 focus:ring-gold"
                placeholder={
                  method === 'card'
                    ? '4242 4242 4242 4242'
                    : 'name@upi'
                }
              />

            </div>

          )}


          {/* PAY / CONFIRM BUTTON */}

          <button
            onClick={pay}
            disabled={loading}
            className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
          >

            {loading
              ? 'Creating booking...'
              : method === 'cash'
              ? 'Confirm pay-at-salon booking'
              : `Pay ₹${amount}`}

            {!loading && (
              <LockKeyhole
                size={16}
              />
            )}

          </button>


          <p className="mt-3 flex items-center justify-center gap-2 text-xs text-ink/50">

            <ShieldCheck
              size={14}
            />

            Demo only — no real money is charged.

          </p>

        </div>


        {/* ------------------------------------------ */}
        {/* RIGHT - POLICY */}
        {/* ------------------------------------------ */}

        <div className="surface h-fit p-6 sm:p-8">

          <p className="eyebrow">
            Before you pay
          </p>


          <h2 className="mt-2 text-2xl font-black">
            Booking policy
          </h2>


          <ul className="mt-5 space-y-4 text-sm leading-6 text-ink/65">

            <li>
              • Your preferred time is a request
              until availability is confirmed.
            </li>

            <li>
              • Home visits require a valid
              address and staff assignment.
            </li>

            <li>
              • Payment status and appointment
              status are stored separately.
            </li>

            <li>
              • Connect a real payment gateway
              only after server-side verification
              is implemented.
            </li>

          </ul>


          <Link
            to="/support"
            className="mt-7 inline-block font-bold text-gold"
          >
            Need help? Chat with support →
          </Link>

        </div>

      </div>

    </section>

  )
}


// --------------------------------------------------
// PAYMENT OPTION COMPONENT
// --------------------------------------------------

function PaymentOption({
  active,
  title,
  icon,
  onClick,
}: {
  active: boolean
  title: string
  icon: React.ReactNode
  onClick: () => void
}) {

  return (

    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3 rounded-2xl border p-4 text-left ${
        active
          ? 'border-gold bg-gold/10'
          : 'border-ink/10 bg-sand'
      }`}
    >

      <span className="text-gold">
        {icon}
      </span>


      <span className="font-bold">
        {title}
      </span>


      <span className="ml-auto h-4 w-4 rounded-full border-2 border-ink/30 p-0.5">

        {active && (
          <span className="block h-full w-full rounded-full bg-ink" />
        )}

      </span>

    </button>

  )
}