import authServices from "@/services/auth";
import { ref } from "vue";
import { useRouter } from "vue-router";

export const useAuth = () => {
  const name = ref('')
  const email = ref('')
  const passwordConfirmation = ref('')
  const showPasswordConfirmation = ref(false)
  const router = useRouter()
  const identifier = ref('')
  const password = ref('')
  const showPassword = ref(false)
  const errors = ref<any>({})

  const handleRegister = async () => {
    try {
      const payload = {
        name: name.value,
        email: email.value,
        password: password.value,
        password_confirmation: passwordConfirmation.value,
      }
      await authServices.register(payload)
      router.push('/login')
    } catch (error: any) {
      errors.value = error.response.data.errors
    }
  }

  const handleLogin = async () => {
    try {
      const payload = {
        identifier: identifier.value,
        password: password.value
      }

      const response = await authServices.login(payload)
      sessionStorage.setItem('Username', response.data.data.name)
      sessionStorage.setItem('Email', response.data.data.email)
      sessionStorage.setItem('AccessToken', response.data.data.token)
      router.push('/menu')
    } catch (error: any) {
      errors.value = error.response.data.errors
    }
  }

  return { errors, name, email, passwordConfirmation, showPasswordConfirmation, identifier, password, showPassword, handleLogin, handleRegister }
}

