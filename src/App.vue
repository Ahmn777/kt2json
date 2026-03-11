
<template>
<div>
<header class="nav">
<router-link to="/home">Home</router-link>
<router-link to="/users">Users</router-link>
<router-link to="/profile">Profile</router-link>
</header>

<router-view />

<footer class="footer">
<div class="icons">
<i>f</i><i>ig</i><i>tw</i><i>in</i>
</div>
<p>Copyright ©2020 All rights reserved</p>
</footer>
</div>
</template>
