const crypto =require('crypto');

const algo='aes-256-gcm'
const getKey=()=>
    Buffer.from(process.env.ENCRYPTION_KEY, 'hex')

function encrypt(text){
    const iv=crypto.randomBytes(12)
    const cipher=crypto.createCipheriv(algo,getKey(),iv);
    const encrypted=Buffer.concat([cipher.update(text,'utf8'),
        cipher.final()]);
    const tag=cipher.getAuthTag();
    return iv.toString('hex')+':'+tag.toString('hex')+':'+encrypted.toString('hex');
}

function decrypt(payload){
    const[ivHex, tagHex, dataHex]= payload.split(':');
    const decipher=crypto.createDecipheriv(algo,getKey(),Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    return Buffer.concat([
        decipher.update(Buffer.from(dataHex,'hex')),
        decipher.final()
    ]).toString('utf8')
}

module.exports={encrypt, decrypt}