function enviar() {
	let email = document.getElementById("email").value;
	let senha = document.getElementById("senha").value;
	let res =  document.getElementsByClassName("res");
	 
	if (email.length == 0) {
	  res[0].innerHTML = "*Preencha o campo com seu email";
	  }	
	else if (!email.includes('@')) {
		res[0].innerHTML = "*Emails precisam de @";
		}
	else {
		res[0].innerHTML = "";
		}
	
	if (senha.length == 0) {
		res[1].innerHTML = "*Digite sua senha";
		}	
	else {
		res[1].innerHTML = "";
		} 
}	
