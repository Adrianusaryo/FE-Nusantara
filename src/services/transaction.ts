import instance from '@/libs/axios/instance'
import endpoint from './endpoint.constant'
import type { ICartStore } from '@/types/Cart'
import type { ITransaction } from '@/types/Transaction'

const transactionServices = {
  payment: (payload: ICartStore) => instance.post(`${endpoint.MIDTRANS}`, payload),
  transaction: (payload: ITransaction) =>
    instance.post(`${endpoint.NUSANTARA}/transaction`, payload),
  showTransaction: () => instance.get(`${endpoint.NUSANTARA}/transaction`),
  updateTransactionStatus: (id: number) => instance.post(`${endpoint.NUSANTARA}/transaction/${id}`),
}

export default transactionServices
