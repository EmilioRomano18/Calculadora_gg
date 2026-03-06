function valor(value){
    const resultField = document.getElementById('resultado');
    if(resultField.value === "0" && value !== '.'){
        resultField.value = value;
    }else{
        resultField.value += value;
    }
}

function limpiarResultado(){
    document.getElementById('resultado').value = 0;
}

function calcularResultado(){
    const resultField = document.getElementById('resultado');
    try{
        resultField.value = eval(resultField.value.replace(/x/g, '*'));
    }catch (e){
        resultField.value = "Error"
    }
}