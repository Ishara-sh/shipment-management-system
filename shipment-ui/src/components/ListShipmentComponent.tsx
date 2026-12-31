
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ShipmentService from '../services/ShipmentService'
import type { Shipment } from '../types/Shipment'

export default function ListShipmentComponent() {
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [message, setMessage] = useState('')

  function loadShipments() {
    ShipmentService.getAll()
      .then(response => {
        setShipments(response.data)
        setMessage('')
      })
      .catch(() => {
        setMessage('Unable to load shipments. Make sure the backend and MongoDB are running.')
      })
  }

  useEffect(() => {
    loadShipments()
  }, [])

  function deleteShipment(id: string) {
    if (window.confirm('Are you sure you want to delete this shipment?')) {
      ShipmentService.delete(id)
        .then(loadShipments)
        .catch(() => setMessage('Unable to delete shipment.'))
    }
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Shipments</h2>

        <Link to="/add-shipment" className="btn btn-primary">
          Add Shipment
        </Link>
      </div>

      {message && (
        <div className="alert alert-danger">
          {message}
        </div>
      )}

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Sender</th>
            <th>Receiver</th>
            <th>Destination</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {shipments.map(shipment => (
            <tr key={shipment.id}>
              <td>{shipment.sender}</td>
              <td>{shipment.receiver}</td>
              <td>{shipment.destination}</td>
              <td>{shipment.status}</td>

              <td>
                <Link
                  className="btn btn-warning btn-sm me-2"
                  to={`/update-shipment/${shipment.id}`}
                >
                  Update
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => shipment.id && deleteShipment(shipment.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {shipments.length === 0 && !message && (
            <tr>
              <td colSpan={5} className="text-center">
                No shipments found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
