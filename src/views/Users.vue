
<script setup>
import {ref,onMounted} from 'vue'
const users=ref([])

onMounted(async()=>{
const res=await fetch('https://dummyjson.com/users')
const data=await res.json()
users.value=data.users
})
</script>

<template>
<div class="center">
<h1>Users</h1>
<div v-for="u in users" :key="u.id" class="user">
<b>{{u.firstName}} {{u.lastName}}</b>
<div>{{u.email}}</div>
</div>
</div>
</template>
