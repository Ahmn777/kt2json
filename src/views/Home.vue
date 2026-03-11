<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goLogin = () => {
  router.push('/login')
}
</script>

<template>
  <div class="home">

    <div class="content">

      <div class="left">
        <h1>Home page</h1>

        <p>
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
          sint. Velit officia consequat duis enim velit mollit. Exercitation
          veniam consequat sunt nostrud amet.
        </p>

        <button @click="goLogin">
          Authorization
        </button>
      </div>

      <div class="right">
        <img src="https://cdn-icons-png.flaticon.com/512/906/906175.png" />
      </div>

    </div>

    <div class="footer">
      <div class="icons">
        <span>f</span>
        <span>ig</span>
        <span>tw</span>
        <span>in</span>
      </div>

      <p>Copyright ©2020 All rights reserved</p>
    </div>

  </div>
</template>

<style scoped>

.home{
display:flex;
flex-direction:column;
justify-content:space-between;
height:90vh;
}

.content{
display:flex;
justify-content:space-between;
align-items:center;
padding:60px;
}

.left{
max-width:500px;
}

h1{
font-size:48px;
margin-bottom:20px;
}

p{
color:#555;
margin-bottom:30px;
}

button{
background:#ff6b6b;
border:none;
padding:12px 28px;
color:white;
font-size:16px;
border-radius:6px;
cursor:pointer;
}

.right img{
width:350px;
}

.footer{
text-align:center;
margin-bottom:20px;
}

.icons{
display:flex;
justify-content:center;
gap:20px;
margin-bottom:10px;
font-weight:bold;
}

</style>