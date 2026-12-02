const API_URL  = "http://localhost:5000/api/support"

function adminHeaders() {
  const token = localStorage.getItem('adminToken')

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

export type AdminSupportMessage = {
  _id: string
  customerId:
    | string
    | {
        _id: string
        name: string
        email: string
        phone: string
      }
  senderType: 'CUSTOMER' | 'ADMIN'
  message: string
  isRead: boolean
  createdAt: string
  updatedAt: string
}

export async function getAdminSupportMessages() {
  const response = await fetch(
    `${API_URL}/admin/messages`,
    {
      headers: adminHeaders(),
    }
  )

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      result.message ||
        'Failed to fetch support messages'
    )
  }

  return result.data as AdminSupportMessage[]
}

export async function sendAdminReply(
  customerId: string,
  message: string
) {
  const response = await fetch(
    `${API_URL}/admin/reply`,
    {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify({
        customerId,
        message,
      }),
    }
  )

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      result.message ||
        'Failed to send reply'
    )
  }

  return result.data as AdminSupportMessage
}