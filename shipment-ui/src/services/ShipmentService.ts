import axios from 'axios'
import type { Shipment } from '../types/Shipment'

const API_URL = 'http://localhost:8080/api/shipments'

class ShipmentService {
  getAll() {
    return axios.get<Shipment[]>(API_URL)
  }

  getById(id: string) {
    return axios.get<Shipment>(`${API_URL}/${id}`)
  }

  create(shipment: Shipment) {
    return axios.post<Shipment>(API_URL, shipment)
  }

  update(id: string, shipment: Shipment) {
    return axios.put<Shipment>(`${API_URL}/${id}`, shipment)
  }

  delete(id: string) {
    return axios.delete(`${API_URL}/${id}`)
  }
}

export default new ShipmentService()
