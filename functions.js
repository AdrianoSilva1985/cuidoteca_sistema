import {database} from './code.js'

function teste(){
    //const btn_detail = document.getElementById('btn_detail')
    const btns_detail = document.querySelectorAll('.btn_details')
    const modalChild = document.getElementById('new child modal')
    btns_detail.forEach((e,i)=>{
        e.addEventListener('click', function(){
            const data_lines = this.dataset
            alert(`Resultado: \nId: ${data_lines.id}\nAção: ${data_lines.child}\nClassificação: ${data_lines.age}\nData início: ${data_lines.resp}`)
        })
    })
}
// modalChild.addEventListener('click', ()=>{
    
// })
console.log(database())
