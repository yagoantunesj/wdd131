let contador = localStorage.getItem('contador')
contador = Number(contador) + 1
localStorage.setItem("contador", contador);
document.querySelector("#contador").textContent = contador