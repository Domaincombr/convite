// const conther = document.querySelector(".conther");



    function ativer(){

        let tempo = 4; 
    let contador = document.getElementById("contador");

    let timer = setInterval(() => {
      tempo--;
      contador.textContent = tempo;

      if (tempo === 0) {
        clearInterval(timer);
        contador.textContent = "";
        contador.classList.remove("conther");
        window.location = "mensagem.html";
      }
    }, 1500);



    }


  function maso(){
    window.location = "https://www.google.com/maps/@-23.4175144,-46.9780978,0a,73.7y,21.45h,98.55t/data=!3m4!1e1!3m2!1sj6XEavR3Frrnd0ajTOdIeg!2e0?source=apiv3"
  }

  const musicaid = document.getElementById("musicaid");

  function msu(){
    musicaid.play();
  }


   msu();