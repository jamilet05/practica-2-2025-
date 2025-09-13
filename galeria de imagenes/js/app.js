const imagenes = document.querySelectorAll('.img');
const imgmodal = document.querySelector('#imgmodal')

imagenes.forEach(img =>{
    img.addEventListener('click',(e)=> {
imgmodal.src = e.target.src
e.tardet.setattribute('date-toggle','modal')
e.target.setattribute('data-target,#examplemodal')
})

})