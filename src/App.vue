<template>
  <h1>Layanan SKTM</h1>
<nav>
  <RouterLink to="/">Form Pengajuan</RouterLink>
  <RouterLink to="/pengajuan">Daftar Pengajuan</RouterLink>
</nav>
<hr>
<RouterView/>
</template>

<style>
body{
  font-family: 'Times New Roman', Times, serif;
  max-width: 720px;
  margin: 32px auto;
  padding: 0 16px;
  color: rgb(0, 0, 0);
}

nav{
  display: flex; 
  gap:16px;
  margin-bottom: 10px;
}nav a{
  text-decoration: none;
  color: #2563eb;
  font-weight: 600;
}nav a.router-link-active{
  text-decoration: underline;
}

form{
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 420px;
}

input{
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 2px;
}

button{
  padding: 8px 14px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:disabled{
  background: #981713;
  cursor: not-allowed;
}

table{
  width: 100%;
  border-collapse:collapse ;
  margin-top: 12px;
}th, td{
  border: 1px solid #ddd;
  padding: 8px 10px;
  text-align: left;
}th{
  background: #726b6b;
}
</style>

