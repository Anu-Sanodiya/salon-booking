import { getCustomerToken } from './cutomerAuthApi'

const API_URL = "http://localhost:5000/api/support"


// ---------------------------------------------
// CUSTOMER GET MESSAGES
// ---------------------------------------------

export async function getSupportMessages() {

  const token =
    getCustomerToken()

  if (!token) {
    throw new Error(
      'Customer is not logged in'
    )
  }

  const response =
    await fetch(
      `${API_URL}/messages`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    )

  const result =
    await response.json()

  if (!response.ok) {
    throw new Error(
      result.message ||
      'Failed to fetch messages'
    )
  }

  return result.data
}


// ---------------------------------------------
// CUSTOMER SEND MESSAGE
// ---------------------------------------------

export async function sendSupportMessage(
  message: string
) {

  const token =
    getCustomerToken()

  if (!token) {
    throw new Error(
      'Customer is not logged in'
    )
  }

  const response =
    await fetch(
      `${API_URL}/messages`,
      {
        method: 'POST',

        headers: {
          'Content-Type':
            'application/json',

          Authorization:
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          message,
        }),
      }
    )

  const result =
    await response.json()

  if (!response.ok) {
    throw new Error(
      result.message ||
      'Failed to send message'
    )
  }

  return result.data
}