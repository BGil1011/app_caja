
const alias = document.querySelector('#alias');
const password = document.querySelector('#password');
const log = document.querySelector('#log');
const acc = document.querySelector('.acciones');
async function inicio(){
     const usuarios_query = await fetch(`http://${window.location.host}/database.php/usuario/count`);
     const usuarios = await usuarios_query.json();
     if(usuarios.resultado[0].conteo >0){
        acc.remove();
     }
     
    alias.addEventListener('blur',function(){
        if(this.value == ''|this.value.length <3){
            error(this,'El usuario no puede estar vacio');
        }
    });
    password.addEventListener('blur',function(){
        if(this.value == '' | this.value.length <6 ){
            error(this,'El password no puede estar vacio o ser menor a 6');
        }
    });

    log.addEventListener('click',async (e)=>{
        e.preventDefault();
        if(alias.value == '' || password.value == '') {
            alias.blur();
            password.blur();
            return;
        }

        const data = new FormData();
        data.append('alias', alias.value);
        data.append('password', password.value);
        const query = await fetch(`http://${window.location.host}/database.php/usuario/login`,{
            method: 'POST',
            body: data
        });
        const resultado = await query.json();
        if(resultado.resultado){
            window.location.href = resultado.ruta;
        }
        
        error(password,resultado.error.confirmacion);
        password.value = '';
                
    });
}
