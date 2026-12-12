function carregar() {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas. `
    if (hora >= 4 && hora < 12){
        //Bom dia!
        msg.innerHTML += `Bom dia!`
        img.src = 'manha.png'
        document.body.style.background = '#f4e0c1'
    } else if (hora >= 12 && hora <= 18){
        //Boa tarde!
        msg.innerHTML += `Boa tarde!`
        img.src = 'tarde.png'
        document.body.style.background = '#8ac6ce'
    } else {
        //Boa noite!
        msg.innerHTML += `Boa noite!`
        img.src = 'noite.png'
        document.body.style.background = '#73729c'
    }
}
