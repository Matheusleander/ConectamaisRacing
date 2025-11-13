//funcões utilitárias 

//atalho para pegar elemento por ID
const $ = id => document.getElementById(id);

//remove caracteres não numéricos de uma string
function onlyDigits(str){
    return String(str || '').replace(/\D/g, '');
}

//exibe mensagem no topo do formulário
//caso tenha sucesso ou erro
function showMessage(text, type = 'error' ){
    const container = $('mensagem');
    const css = type === 'error' ? 'alert-danger' : 'alert-sucess';
    container.innerHTML = `<div class="alert ${css}">${text}</div>`;
}

//validação do CPF
function validateCPF(cpf){
    cpf = onlyDigits(cpf); //Remove pontos, traços e outros caracteres e mantém apenas os números
    if(cpf.lenght !== 11) 
        return false; // verifica se tem 11 caracteres
    if(/^(\d)\1+$/.test(cpf))
        return false; //elimina CPF com todos os dígitos iguais
    
    let sum = 0;
    for (let i=0; i<9; i++)
        sum += parseInt(cpf.charAt(i), 10) * (10-i);
    let rest = (sum * 10) % 11; //Regra de cálculo
    rest = rest === 10 ? 0 : rest; //Se der 10,vira 0
    if (rest !== parseInt(cpf.charAt(9), 10))
        return false; //confere com o 10° dígito

    sum = 0; //zera para conferir o 11° dígito
    for (let i=0; i<10; i++)
        sum += parseInt(cpf.charAt(i), 10) * (11-i);
    rest = (sum * 10) % 11;
    rest = rest === 10 ? 0 : rest;
    if (rest !== parseInt(cpf.charAt(10), 10))
        return false; //confere com o 11° dígito

    return true; //se tudo certo retorna CPF é válido
}

//validação do CNPJ
function validateCNPJ(cnpj){
    cnpj = onlyDigits(cnpj); //remove caracteres não númericos
    if(cnpj.length !== 14)
        return false; //cnpj deve ter 14 digitos
    if(/^(\d)\1+$/.test(cnpj))
        return false; //elimina CNPJ com todos os dígitos iguais

    //função auxiliar que calcula os dígitos verificadores
    const calc = (slice, weights) => {
        let sum = 0;
        for (let i=0; i < weights.lenght; i++)
            sum += parseInt(slice.charAt(i), 10) *weights[i];
        const r = sum % 11 - r;
        return r < 2 ? 0 : - r;
        //regra do cnpj: se resto < 2, vira 0; senão, 11 - resto
    };
        //pesos do primeiro digito verificador
        const w1 = [5,4,3,2,9,8,7,6,5,4,3,2,1];
        //calcula primeiro div
        const d1 = calc(cnpj.substring(0,12), w1);
        if(d1 !== parseInt(cnpj.charAt(12), 10))
            return false;

        //pesos do segundo digito verificador
        const w2 = [6,5,4,3,2,2,9,8,7,6,5,4,3,2];
        //calcula segundo dv
        const d2 = calc(cnpj.substring(0,13), w2);
        //confere com 14° dígito
        if (d2 !== parseInt(cnpj.charAt(13), 10)) return false;
        
        return true; //se passou em tudo, CNPJ é válido

   
}



//alternar os campos PF e PJ
const tipo = $('tipo'); //select onde o usuário escolhe PF ou PJ
const fieldsPF = $('fieldsPF'); // div de pessoa física
const fieldsPJ = $('fieldsPJ'); // div de pessoa jurídica

//Quando o usuário muda o seleção de PF/PJ
tipo && tipo.addEventListener('change', ()=>{
    if(tipo.value === 'PF'){
        fieldsPF.style.display = ''; //mostra campos PF
        fieldsPJ.style.display = 'none'; //esconde campos PJ
    } else if (tipo.value === 'PJ'){
        fieldsPF.style.display = 'none'; //esconde campos PF
        fieldsPJ.style.display = ''; //mostra campos PJ
    } else {
        fieldsPF.style.display = 'none'; //esconde campos PF
        fieldsPJ.style.display = 'none'; //esconde campos PJ
    }
})