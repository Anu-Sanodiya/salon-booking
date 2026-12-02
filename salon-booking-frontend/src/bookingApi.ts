import { getCustomerToken } from "./cutomerAuthApi";

const API_URL ="http://localhost:5000/api/bookings"

export async function createBooking(data: {
  serviceId: string;
  serviceName: string;
  staffId: string;
  staffName: string;
  location: "salon" | "home";
  date: string;
  time: string;
  address?: string;
  notes?: string;
  amount: number;
}) {
  const token = getCustomerToken();

  if (!token) {
    throw new Error("Customer is not logged in");
  }

  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to create booking"
    );
  }

  return result.data;
}

export async function getMyBookings() {
  const token = getCustomerToken();

  if (!token) {
    throw new Error("Customer is not logged in");
  }

  const response = await fetch(`${API_URL}/my`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch bookings"
    );
  }

  return result.data;
}


export async function cancelBooking(bookingId: string) {
  const token = getCustomerToken()

  if (!token) {
    throw new Error('Customer is not logged in')
  }

  const response = await fetch(
    `${API_URL}/${bookingId}/cancel`,
    {
      method: 'PATCH',

      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
  )

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      result.message || 'Failed to cancel booking'
    )
  }

  return result.data
}