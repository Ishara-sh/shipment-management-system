
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ShipmentService from '../services/ShipmentService'
import { statuses } from '../data/statuses'
import type { Shipment } from '../types/Shipment'

const emptyShipment: Shipment = {
  sender: '',
  receiver: '',
  destination: '',
  status: 'PENDING'
}

export default function ShipmentFormComponent() {
  const [shipment, setShipment] = useState<Shipment>(emptyShipment)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    if (id) {
      ShipmentService.getById(id)
        .then(response => setShipment(response.data))
        .catch(() => setMessage('Unable to load shipment.'))
    }
  }, [id])

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setShipment(previous => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    if (!shipment.sender.trim() || !shipment.receiver.trim() || !shipment.destination.trim()) {
      setMessage('Please fill in all fields.')
      return
    }

    const request = id
      ? ShipmentService.update(id, shipment)
      : ShipmentService.create(shipment)

    request
      .then(() => navigate('/'))
      .catch(() => setMessage('Unable to save shipment. Please check the backend and try again.'))
  }

  return (
    <div className="container mt-4">
      <h2>{id ? 'Update Shipment' : 'Add Shipment'}</h2>

      {message && <div className="alert alert-danger">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Sender</label>
          <input
            className="form-control"
            name="sender"
            value={shipment.sender}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Receiver</label>
          <input
            className="form-control"
            name="receiver"
            value={shipment.receiver}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Destination</label>
          <input
            className="form-control"
            name="destination"
            value={shipment.destination}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Status</label>
          <select
            className="form-select"
            name="status"
            value={shipment.status}
            onChange={handleChange}
          >
            {statuses.map(status => (
              <option key={status} value={status}>
                {status.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn-primary me-2" type="submit">
          Save
        </button>

        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => navigate('/')}
        >
          Cancel
        </button>
      </form>
    </div>
  )
}
