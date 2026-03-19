


const nombre = document.querySelector('#nombre');
const apellido = document.querySelector('#apellido');
const alias = document.querySelector('#alias');
const password = document.querySelector('#password');
const confirma_password = document.querySelector('#confirma_password');
const crear = document.querySelector('#crear');

async function inicio() {
    let errores =[];
    nombre.addEventListener('blur',function(){
        if(this.value == ''|this.value.length <3){
            error(this,'El Nombre no puede estar vacio o menor a 3');
            if(!errores.some(e=>e==this)) errores.push(this);
            return;
        }
        errores = errores.filter(e=>e!== this);
    });
    alias.addEventListener('blur',function(){
        if(this.value == ''|this.value.length <3){
            error(this,'El Alias no puede estar vacio o menor a 3');
            if(!errores.some(e=>e==this)) errores.push(this);
            return;
        }
        errores = errores.filter(e=>e!== this);
    });        
    apellido.addEventListener('blur',function(){
        if(this.value == ''|this.value.length <3){
            error(this,'El Apellido no puede estar vacio o menor a 3');
            if(!errores.some(e=>e==this)) errores.push(this);
            return;
        }
        errores = errores.filter(e=>e!== this);
    });
    password.addEventListener('blur',function(){
        if(this.value == ''|this.value.length <6){
            error(this,'El Password no puede estar vacio o menor a 6');
            if(!errores.some(e=>e==this)) errores.push(this);
            return;
        }
        errores = errores.filter(e=>e!== this);
    });
    confirma_password.addEventListener('blur',function(){
        if(this.value == ''){
            error(this,'El nombre no puede estar vacio o menor a 6');
            if(!errores.some(e=>e==this)) errores.push(this);
            return;
        }else if(this.value !== password.value){
            error(this,'Los Password no coinciden');
            if(!errores.some(e=>e==this)) errores.push(this);
            return;
        }
        errores = errores.filter(e=>e!== this);
    });
    crear.addEventListener('click',async (e)=>{
        e.preventDefault();
        if(errores.length>0){
            errores.forEach(er=>{
                er.blur();
            })
            return;
        }
        const data = new FormData();
        data.append('nombre', nombre.value);
        data.append('apellido', apellido.value);
        data.append('alias', alias.value);
        data.append('password', password.value);
        data.append('confirma_password', confirma_password.value);
        const query = await fetch(`http://${window.location.host}/database.php/usuario/crear`,{
            method: 'POST',
            body: data
        });
        const resultado = await query.json();
        if(resultado.resultado){
            //window.location.reload();
        }
        
        console.log(resultado.error);
    });
}