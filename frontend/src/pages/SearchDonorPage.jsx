import { useState } from 'react'
import { BLOOD_GROUPS } from '../data/bloodGroups'
import { donorApi } from '../lib/api'

const initialSearchForm = {
  blood_group: 'A+',
  location: '',
}

function SearchDonorPage() {
  const [searchForm, setSearchForm] = useState(initialSearchForm)
  const [results, setResults] = useState([])
  const [searchMessage, setSearchMessage] = useState('')
  const [searchError, setSearchError] = useState('')
  const [searching, setSearching] = useState(false)
  const [searched, setSearched] = useState(false)
  const [requestPhone, setRequestPhone] = useState('')
  const [requestError, setRequestError] = useState('')
  const [requestMessage, setRequestMessage] = useState('')
  const [requesting, setRequesting] = useState(false)

  const handleSearchChange = ({ target }) => {
    setSearchForm((current) => ({
      ...current,
      [target.name]: target.value,
    }))
  }

  const handleSearch = async (event) => {
    event.preventDefault()
    setResults([])
    setSearchMessage('')
    setSearchError('')
    setRequestError('')
    setRequestMessage('')

    if (searchForm.location.trim().length < 2) {
      setSearchError('Please enter a city to search.')
      return
    }

    setSearching(true)

    try {
      const response = await donorApi.searchDonors(searchForm)
      setResults(response.donors)
      setSearchMessage(response.message)
      setSearched(true)
    } catch (error) {
      setSearchError(error.message)
    } finally {
      setSearching(false)
    }
  }

  const handleRequestSubmit = async (event) => {
    event.preventDefault()
    setRequestError('')
    setRequestMessage('')

    if (!/^\+?[0-9\s-]{10,18}$/.test(requestPhone.trim())) {
      setRequestError('Please enter a valid requester phone number.')
      return
    }

    setRequesting(true)

    try {
      const response = await donorApi.addRequest({
        blood_group: searchForm.blood_group,
        phone: requestPhone,
        location: searchForm.location,
      })
      setRequestMessage(response.message)
      setRequestPhone('')
    } catch (error) {
      setRequestError(error.message)
    } finally {
      setRequesting(false)
    }
  }

  const noDonorFound = searched && results.length === 0 && searchMessage === 'No donor found'

  return (
    <div className="page-shell">
      <section className="split-grid">
        <article className="panel">
          <p className="eyebrow">Search and Request</p>
          <h1 className="page-title">Search donors by blood group and city.</h1>
          <p className="page-intro">
            If no donor is available, save a request so the system can notify the requester when
            a matching donor registers later.
          </p>
        </article>

        <article className="panel">
          <h2 className="section-heading">Find donor</h2>
          <p className="section-copy">Use the filters below to search the donor database.</p>

          <form className="stack" onSubmit={handleSearch}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="search_blood_group">Blood Group</label>
                <select
                  id="search_blood_group"
                  name="blood_group"
                  value={searchForm.blood_group}
                  onChange={handleSearchChange}
                >
                  {BLOOD_GROUPS.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="search_location">Location (City)</label>
                <input
                  id="search_location"
                  name="location"
                  value={searchForm.location}
                  onChange={handleSearchChange}
                  placeholder="Madurai"
                />
              </div>
            </div>

            {searchError ? <div className="status-banner error">{searchError}</div> : null}

            <button className="button" type="submit" disabled={searching}>
              {searching ? 'Searching...' : 'Search donor'}
            </button>
          </form>
        </article>
      </section>

      {searched ? (
        <section className="panel stack">
          <div>
            <h2 className="section-heading">Search result</h2>
            <p className="section-copy">
              Search for {searchForm.blood_group} donors in {searchForm.location.trim() || 'your city'}.
            </p>
          </div>

          {results.length > 0 ? (
            <>
              <div className="status-banner success">{searchMessage}</div>
              <div className="results-grid">
                {results.map((donor) => (
                  <article className="panel donor-card" key={donor.id}>
                    <div className="pill">{donor.blood_group}</div>
                    <h3 className="card-title">{donor.name}</h3>
                    <div className="meta-line">
                      <span>{donor.location}</span>
                      <span>{donor.phone}</span>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="status-banner info">{searchMessage}</div>
              <div className="split-grid">
                <article className="panel stack">
                  <h3 className="card-title">No donor found</h3>
                  <p className="muted">
                    Enter a requester phone number and save the request for future matching.
                  </p>

                  <form className="stack" onSubmit={handleRequestSubmit}>
                    <div className="field">
                      <label htmlFor="request_phone">Requester Phone Number</label>
                      <input
                        id="request_phone"
                        value={requestPhone}
                        onChange={(event) => setRequestPhone(event.target.value)}
                        placeholder="9123456780"
                      />
                    </div>

                    {requestError ? <div className="status-banner error">{requestError}</div> : null}
                    {requestMessage ? <div className="status-banner success">{requestMessage}</div> : null}

                    <button className="button" type="submit" disabled={requesting}>
                      {requesting ? 'Saving request...' : 'Save request'}
                    </button>
                  </form>
                </article>

                <article className="panel stack">
                  <h3 className="card-title">Pending request details</h3>
                  <ul className="notification-list">
                    <li>Blood group: {searchForm.blood_group}</li>
                    <li>Location: {searchForm.location.trim()}</li>
                    <li>Status: {noDonorFound ? 'Awaiting a matching donor' : 'Search not yet performed'}</li>
                  </ul>
                </article>
              </div>
            </>
          )}
        </section>
      ) : null}
    </div>
  )
}

export default SearchDonorPage
