interface ISnapOptions {
  onSuccess?: (result: any) => void
  onPending?: (result: any) => void
  onError?: (result: any) => void
  onClose?: () => void
}

interface IMidtransSnap {
  pay: (token: string, options?: ISnapOptions) => void
  embed: (token: string, options?: ISnapOptions) => void
}
