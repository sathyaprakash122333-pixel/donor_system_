import { useState } from 'react'
import { BLOOD_GROUPS } from '../data/bloodGroups'
import { donorApi } from '../lib/api'

const initialForm = {
  name: '',
  blood_group: 'A+',
  phone: '',
  location: '',
}

const validateForm = (values) => {
  const errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter a valid donor name.'
  }

  if (!/^\+?[0-9\s-]{10,18}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (values.location.trim().length < 2) {
    errors.location = 'Please enter a city name.'
  }

  return errors
}

function RegisterDonorPage() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [notifications, setNotifications] = useState([])

  const handleChange = ({ target }) => {
    setForm((current) => ({
      ...current,
      [target.name]: target.value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validateForm(form)
    setErrors(nextErrors)
    setStatusMessage('')
    setErrorMessage('')

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setSubmitting(true)

    try {
      const response = await donorApi.addDonor(form)
      setForm(initialForm)
      setNotifications(response.notifications)
      setStatusMessage(response.message)

      if (response.notifications.length > 0) {
        window.alert(
          `New donor available for your request. ${response.notifications.length} pending request(s) matched.`,
        )
        console.info('New donor available for your request', response.notifications)
      }
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-shell">
      <section className="split-grid">
        <article className="panel stack">
          <div>
            <p className="eyebrow">Donor Registration</p>
            <h1 className="page-title">Add a new blood donor to the network.</h1>
            <p className="page-intro">
              Save donor details to the database so patients can find support even after the
              server restarts.
            </p>
          </div>

          <ul className="notification-list">
            <li>Required fields: donor name, blood group, phone number, and city.</li>
            <li>Validation runs in the UI and again in Django before saving.</li>
            <li>Matching pending requests trigger an immediate simulated notification.</li>
          </ul>
        </article>

        <article className="panel">
          <h2 className="section-heading">Register donor</h2>
          <p className="section-copy">A saved donor appears in future search results right away.</p>

          <form className="stack" onSubmit={handleSubmit}>
            <div className="field-group">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter donor name"
                />
                {errors.name ? <p className="error-text">{errors.name}</p> : null}
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="blood_group">Blood Group</label>
                  <select
                    id="blood_group"
                    name="blood_group"
                    value={form.blood_group}
                    onChange={handleChange}
                  >
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                  />
                  {errors.phone ? <p className="error-text">{errors.phone}</p> : null}
                </div>
              </div>

              <div className="field">
                <label htmlFor="location">Location (City)</label>
                <input
                  id="location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Chennai"
                />
                {errors.location ? <p className="error-text">{errors.location}</p> : null}
              </div>
            </div>

            {statusMessage ? <div className="status-banner success">{statusMessage}</div> : null}
            {errorMessage ? <div className="status-banner error">{errorMessage}</div> : null}

            <button className="button" type="submit" disabled={submitting}>
              {submitting ? 'Saving donor...' : 'Register donor'}
            </button>
          </form>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel">
          <h2 className="section-heading">Notification preview</h2>
          <p className="section-copy">
            When a new donor matches an earlier request, the system simulates this message:
          </p>
          <div className="status-banner info">"New donor available for your request"</div>
        </article>

        <article className="panel">
          <h2 className="section-heading">Latest notification batch</h2>
          <p className="section-copy">
            This list updates when donor registration satisfies saved blood requests.
          </p>

          {notifications.length > 0 ? (
            <ul className="notification-list">
              {notifications.map((notification) => (
                <li key={notification.request_id}>
                  Sent to {notification.requester_phone}: {notification.message}
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-text">No pending requests were matched by the latest donor registration.</p>
          )}
        </article>
      </section>
    </div>
  )
}

export default RegisterDonorPage
