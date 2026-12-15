<script setup>
import{ref} from 'vue'

const form=ref({nama:'', nik:'', tanggal:'', keperluan:''})
const message=ref('')
const tanggalMessage=ref('')
const tanggalValid=ref(false)

async function  cekTanggal() {
    tanggalValid.value=false
    const tanggal=form.value.tanggal
    if(!tanggal) return

    const hari=new Date(tanggal).getUTCDay()
    if(hari===0||hari===6){
        tanggalMessage.value='Layanan tutup pada hari Sabtu/Minggu'
        return
    }

    tanggalMessage.value="Memeriksa tanggal..."
    try{
        const res=await fetch(
            'https://raw.githubusercontent.com/guangrei/APIHariLibur_V2/main/holidays.json'
        )
        const holidays=await res.json()

        if(holidays[tanggal]){
            tanggalMessage.value='Hari libur: '+ holidays[tanggal].summary
            return
        }
        tanggalValid.value=true
        tanggalMessage.value='Tanggal tersedia'
    }catch{
        tanggalMessage.value='Gagal memeriksa tanggal'
    }
}

async function submitForm() {
    const res=await fetch('/api/warga', {
        method:'POST',
        headers:{ 'Content-Type':'application/json'},
        body:JSON.stringify(form.value)
    })
    const data= await res.json()
    message.value=data.message
    if(res.ok){
        form.value={nama:'', nik:'', tanggal:'', keperluan:''}
        tanggalValid.value=false
        tanggalMessage.value=''
    }
}

</script>
<template>
    <h1>Form Pengajuan</h1>
    <form @submit.prevent="submitForm">
    <label>Nama Lengkap</label>
    <input v-model="form.nama" required>
    <label>NIK</label>
    <input v-model="form.nik" maxlength="16" required>
    <label>Tanggal</label>
    <input v-model="form.tanggal" type="date" required @change="cekTanggal">
    <p v-if="tanggalMessage">{{ tanggalMessage }}</p>
    <label>Keperluan</label>
    <input v-model="form.keperluan" required>
    
    <button type="submit" :disabled="!tanggalValid">Simpan</button>
    <p v-if="message">{{ message }}</p>
    </form>
</template>