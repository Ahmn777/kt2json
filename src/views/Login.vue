<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const username = ref("")
const password = ref("")
const error = ref("")
const router = useRouter()

const login = async () => {
  error.value = ""

  try {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: username.value,
        password: password.value
      })
    })

    const data = await res.json()

    console.log("SERVER RESPONSE:", data)

    if (res.ok && data.accessToken) {
      localStorage.setItem("token", data.accessToken)
      router.push("/profile")
    } else {
      error.value = data.message || "Invalid credentials"
    }

  } catch (e) {
    error.value = "Server error"
  }
}
</script>

<template>
  <div class="center">
    <div class="card">
      <h3>Authorization</h3>

      <input
        v-model="username"
        placeholder="Login"
      />

      <input
        v-model="password"
        type="password"
        placeholder="Password"
      />

      <button @click="login">
        Submit
      </button>

      <div v-if="error" class="error">
        {{ error }}
      </div>

    </div>
  </div>
</template>