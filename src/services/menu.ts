import instance from '@/libs/axios/instance'
import endpoint from './endpoint.constant'

const menuServices = {
  menu: () => instance.get(`${endpoint.NUSANTARA}/menu`),
  region: () => instance.get(`${endpoint.NUSANTARA}/region`),
  recomendation: () => instance.get(`${endpoint.NUSANTARA}/recomendation`)
}

export default menuServices
