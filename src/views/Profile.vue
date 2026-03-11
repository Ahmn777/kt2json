
<script setup>
import {ref,onMounted} from 'vue'

const user=ref(null)
const error=ref('')

onMounted(async()=>{
const token=localStorage.getItem('token')

const res=await fetch('https://dummyjson.com/auth/me',{
method:'GET',
headers:{Authorization:'Bearer '+token}
})

const data=await res.json()

if(data.message){
error.value=data.message
}else{
user.value=data
}
})
</script>

<template>
<div class="center">
<h1 v-if="error">{{error}}</h1>

<div v-if="user">
<h1>My profile</h1>
<img :src="user.image" width="120"/>
<p>Username: {{user.username}}</p>
<p>Name: {{user.firstName}}</p>
<p>Lastname: {{user.lastName}}</p>
<p>Email: {{user.email}}</p>
</div>
</div>
</template>
