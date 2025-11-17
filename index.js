// login de usuario
let usuario;
usuario = prompt("introduce tu usuario:");
// imprimir el usuario
console.log(usuario);
// intrudiciones el password
let password;
password = prompt("introduce tu contraseña:");
console.log (password);
if(usuario == "Diego"){
    alert("Bienvenido Diego ");
    location.href = "administrador.html";
}