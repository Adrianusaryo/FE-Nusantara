interface IRegister {
  name: string
  email: string
  password: string
}

interface ILogin {
  identifier: string
  password: string
}

export type { IRegister, ILogin }
