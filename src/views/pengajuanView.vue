<script setup>
import {ref, onMounted} from 'vue'

const list=ref([])
const revealed=ref({})

onMounted(async()=>{
    const res= await fetch('/api/warga')
    list.value=await res.json()
})

async function toggleNik(id) {
    if(revealed.value[id]){
        delete revealed.value[id]
        return
    }
    const res = await fetch(`/api/warga/${id}/nik`)
    const data= await res.json()
    if (res.ok) revealed.value[id]=data.nik
}

</script>
<template>
    <h1>Daftar Pengajuan</h1>
    <table>
        <thead>
            <tr>
            <th>Nama</th>
            <th>tanggal</th>
            <th>Keperluan</th>
            <th>NIK</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in list">
                <td>{{ item.nama }}</td>
                <td>{{ item.tanggal }}</td>
                <td>{{ item.keperluan }}</td>
                <td>{{ revealed[item.id]||item.nik }}
                    <button @click="toggleNik(item.id)">
                        {{revealed[item.id]?'Sembunyikan':'Lihat'  }}
                    </button>
                </td>

            </tr>
        </tbody>
    </table>
</template>