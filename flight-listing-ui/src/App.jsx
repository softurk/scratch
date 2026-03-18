import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [flights, setFlights] = useState([])
  const [pnrNo, setPnrNo] = useState('')
  const [flightNo, setFlightNo] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchFlights = async (pnr = '', flight = '') => {
    setLoading(true)
    setError(null)

    // Comprehensive mock data
    const allMockData = [
      { id: 1, scenarioName: 'Check-In', event: 'Baggage Drop', phoneNumber: '+905551234567', paxIsn: 'PAX1001', legIsn: 'LEG101', pnrIsn: 'PNR10001', pnrNo: 'ABC123', surname: 'Yilmaz', tokenId: 'TOK9901', flightNo: 'TK1905', departurePortCode: 'IST', arrivalPortCode: 'LHR', departureDateTime: '2026-03-20 08:30:00', arrivalDateTime: '2026-03-20 10:45:00', estDepartureDateTime: '2026-03-20 08:35:00', estArrivalDateTime: '2026-03-20 10:40:00', flightStatus: 'ON_TIME', terminalInfo: 'T1', seatNo: '14A', delayTime: '0', gateNo: 'G3', gateChanged: false, carouselNo: 'C5', boardingTime: '07:45:00', boardingStarted: true, provider: 'THY', device: 'Mobile', responseCode: '200', responseMessage: 'Success', logTime: '2026-03-18 10:00:00' },
      { id: 2, scenarioName: 'Boarding', event: 'Gate Scan', phoneNumber: '+905559876543', paxIsn: 'PAX1002', legIsn: 'LEG102', pnrIsn: 'PNR10002', pnrNo: 'XYZ789', surname: 'Kaya', tokenId: 'TOK9902', flightNo: 'TK2026', departurePortCode: 'IST', arrivalPortCode: 'JFK', departureDateTime: '2026-03-21 14:00:00', arrivalDateTime: '2026-03-21 17:30:00', estDepartureDateTime: '2026-03-21 14:30:00', estArrivalDateTime: '2026-03-21 18:00:00', flightStatus: 'DELAYED', terminalInfo: 'T2', seatNo: '22F', delayTime: '30', gateNo: 'G9', gateChanged: true, carouselNo: 'C2', boardingTime: '13:15:00', boardingStarted: false, provider: 'THY', device: 'Kiosk', responseCode: '200', responseMessage: 'Success', logTime: '2026-03-18 11:30:00' },
      { id: 3, scenarioName: 'Flight Check', event: 'Info Request', phoneNumber: '+447700900077', paxIsn: 'PAX1003', legIsn: 'LEG103', pnrIsn: 'PNR10003', pnrNo: 'LMN456', surname: 'Smith', tokenId: 'TOK9903', flightNo: 'TK1905', departurePortCode: 'IST', arrivalPortCode: 'LHR', departureDateTime: '2026-03-20 08:30:00', arrivalDateTime: '2026-03-20 10:45:00', estDepartureDateTime: '2026-03-20 08:30:00', estArrivalDateTime: '2026-03-20 10:45:00', flightStatus: 'ON_TIME', terminalInfo: 'T1', seatNo: '10C', delayTime: '0', gateNo: 'G3', gateChanged: false, carouselNo: 'C5', boardingTime: '07:45:00', boardingStarted: true, provider: 'THY', device: 'Web', responseCode: '200', responseMessage: 'Success', logTime: '2026-03-18 12:15:00' },
      { id: 4, scenarioName: 'Check-In', event: 'Counter', phoneNumber: '+12025550189', paxIsn: 'PAX1004', legIsn: 'LEG104', pnrIsn: 'PNR10004', pnrNo: 'DEF111', surname: 'Doe', tokenId: 'TOK9904', flightNo: 'TK3001', departurePortCode: 'ESB', arrivalPortCode: 'IST', departureDateTime: '2026-03-22 09:00:00', arrivalDateTime: '2026-03-22 10:00:00', estDepartureDateTime: '2026-03-22 09:00:00', estArrivalDateTime: '2026-03-22 10:00:00', flightStatus: 'UNKNOWN', terminalInfo: 'T1', seatNo: '5A', delayTime: '0', gateNo: 'G1', gateChanged: false, carouselNo: 'C1', boardingTime: '08:15:00', boardingStarted: false, provider: 'THY', device: 'Agent', responseCode: '200', responseMessage: 'Success', logTime: '2026-03-18 14:00:00' }
    ];

    try {
      const queryParams = new URLSearchParams()
      if (pnr) queryParams.append('pnrNo', pnr)
      if (flight) queryParams.append('flightNo', flight)

      const url = `http://localhost:8080/api/flights${queryParams.toString() ? '?' + queryParams.toString() : ''}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Failed to fetch data from the server.')
      }

      const data = await response.json()
      setFlights(data)
    } catch (err) {
      setError('Backend is unreachable (' + err.message + '). Displaying local mock data.')

      // Filter mock data based on input
      let filteredData = allMockData;
      if (pnr) {
        filteredData = filteredData.filter(f => f.pnrNo && f.pnrNo.toLowerCase().includes(pnr.toLowerCase()));
      }
      if (flight) {
        filteredData = filteredData.filter(f => f.flightNo && f.flightNo.toLowerCase().includes(flight.toLowerCase()));
      }

      setFlights(filteredData)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFlights()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    fetchFlights(pnrNo, flightNo)
  }

  const handleReset = () => {
    setPnrNo('')
    setFlightNo('')
    fetchFlights('', '')
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>Flight Tracking Portal</h1>
        <p>Advanced Search & Monitoring System</p>
      </header>

      <main className="main-content">
        <section className="filter-section">
          <form className="filter-form" onSubmit={handleSearch}>
            <div className="form-group">
              <label htmlFor="pnrNo">PNR No</label>
              <input
                type="text"
                id="pnrNo"
                placeholder="Enter PNR..."
                value={pnrNo}
                onChange={(e) => setPnrNo(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="flightNo">Flight No</label>
              <input
                type="text"
                id="flightNo"
                placeholder="e.g. TK1905"
                value={flightNo}
                onChange={(e) => setFlightNo(e.target.value)}
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={handleReset}>Clear</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Searching...' : 'Search Flights'}
              </button>
            </div>
          </form>
          {error && <div className="error-message">Backend is unreachable. Displaying internal mock data instead. ({error})</div>}
        </section>

        <section className="table-section">
          <div className="table-wrapper">
            <table className="flight-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Scenario</th>
                  <th>Event</th>
                  <th>Phone</th>
                  <th>PAX ISN</th>
                  <th>LEG ISN</th>
                  <th>PNR ISN</th>
                  <th>PNR NO</th>
                  <th>Surname</th>
                  <th>Token ID</th>
                  <th>Flight No</th>
                  <th>Departure</th>
                  <th>Arrival</th>
                  <th>Dep Time</th>
                  <th>Arr Time</th>
                  <th>Est Dep</th>
                  <th>Est Arr</th>
                  <th>Status</th>
                  <th>Terminal</th>
                  <th>Seat</th>
                  <th>Delay</th>
                  <th>Gate</th>
                  <th>Gate Chg</th>
                  <th>Carousel</th>
                  <th>Boarding</th>
                  <th>Brd Start</th>
                  <th>Provider</th>
                  <th>Device</th>
                  <th>Code</th>
                  <th>Message</th>
                  <th>Log Time</th>
                </tr>
              </thead>
              <tbody>
                {flights.length > 0 ? (
                  flights.map(flight => (
                    <tr key={flight.id || Math.random()}>
                      <td>{flight.id || '-'}</td>
                      <td>{flight.scenarioName || '-'}</td>
                      <td>{flight.event || '-'}</td>
                      <td>{flight.phoneNumber || '-'}</td>
                      <td>{flight.paxIsn || '-'}</td>
                      <td>{flight.legIsn || '-'}</td>
                      <td>{flight.pnrIsn || '-'}</td>
                      <td className="highlight">{flight.pnrNo || '-'}</td>
                      <td>{flight.surname || '-'}</td>
                      <td>{flight.tokenId || '-'}</td>
                      <td className="highlight">{flight.flightNo || '-'}</td>
                      <td>{flight.departurePortCode || '-'}</td>
                      <td>{flight.arrivalPortCode || '-'}</td>
                      <td>{flight.departureDateTime || '-'}</td>
                      <td>{flight.arrivalDateTime || '-'}</td>
                      <td>{flight.estDepartureDateTime || '-'}</td>
                      <td>{flight.estArrivalDateTime || '-'}</td>
                      <td>
                        <span className={`status-badge ${(flight.flightStatus || 'UNKNOWN').toLowerCase()}`}>
                          {flight.flightStatus || 'UNKNOWN'}
                        </span>
                      </td>
                      <td>{flight.terminalInfo || '-'}</td>
                      <td>{flight.seatNo || '-'}</td>
                      <td>{flight.delayTime || '-'}</td>
                      <td>{flight.gateNo || '-'}</td>
                      <td>{flight.gateChanged ? 'Yes' : 'No'}</td>
                      <td>{flight.carouselNo || '-'}</td>
                      <td>{flight.boardingTime || '-'}</td>
                      <td>{flight.boardingStarted ? 'Yes' : 'No'}</td>
                      <td>{flight.provider || '-'}</td>
                      <td>{flight.device || '-'}</td>
                      <td>{flight.responseCode || '-'}</td>
                      <td>{flight.responseMessage || '-'}</td>
                      <td>{flight.logTime || '-'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="31" className="no-data">No flights found matching your criteria.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
