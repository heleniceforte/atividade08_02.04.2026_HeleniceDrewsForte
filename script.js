function mostrarInfo(personagem){

    let texto = "";

    if(personagem == "batman"){
    texto = "Batman: Herói de Gotham que combate o crime usando inteligência e tecnologia.";
    }

    if(personagem == "superman"){
    texto = "Superman: Herói kryptoniano com super força, voo e visão de calor.";
    }

    if(personagem == "spiderman"){
    texto = "Homem-Aranha: Herói que ganhou poderes após ser picado por uma aranha radioativa.";
    }

    if(personagem == "ironman"){
    texto = "Homem de Ferro: Tony Stark usa uma armadura tecnológica para salvar o mundo.";
    }

    document.getElementById("info").innerText = texto;

}