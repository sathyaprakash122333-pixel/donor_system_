const API_BASE = import.meta.env.VITE_API_BASE ?? ''

const extractErrorMessage = (payload) => {
  if (!payload || typeof payload !== 'object') {
    return 'Something went wrong. Please try again.'
  }

  if (typeof payload.detail === 'string') {
    return payload.detail
  }

  const [firstKey] = Object.keys(payload)
  const firstValue = payload[firstKey]

  if (Array.isArray(firstValue) && firstValue.length > 0) {
    return firstValue[0]
  }

  if (typeof firstValue === 'string') {
    return firstValue
  }

  return 'Something went wrong. Please try again.'
}

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(extractErrorMessage(payload))
  }

  return payload
}

export const donorApi = {
  getAllDonors: () => request('/all-donors'),
  addDonor: (data) =>
    request('/add-donor', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  searchDonors: ({ blood_group, location }) => {
    const search = new URLSearchParams({
      blood_group,
      location,
    })
    return request(`/search-donor?${search.toString()}`)
  },
  addRequest: (data) =>
    request('/add-request', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
}
