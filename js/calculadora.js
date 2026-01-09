window.addEventListener('load',()=>{
    const pantalla = document.querySelector('.pantalla-calculadora');
    const botones = document.getElementsByClassName('boton-teclado');

    const botonesArray = Array.from(botones);

    botonesArray.forEach((boton) => {
       boton.addEventListener('click', ()=> {
       calculadora(boton, pantalla);
       })
    })
});
function calculadora(boton, pantalla){
    switch(boton.innerHTML){
        case 'C':
            borrar(pantalla);
            break;
        case '=':
            calcular(pantalla);
            break;
        default:
            actualizar(pantalla, boton);
            break;
    }
}
function borrar(pantalla){
    pantalla.innerHTML = 0;
}
function calcular(pantalla){
    pantalla.innerHTML = eval(pantalla.innerHTML)
}
function actualizar(pantalla, boton){
    if(pantalla.innerHTML == 0){
        pantalla.innerHTML = '';
    }
    pantalla.innerHTML += boton.innerHTML; 
}
