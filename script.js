// Seleção dos elementos
const timerEl = document.getElementById('timer');
const clockEl = document.getElementById('clock');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

let timer = 0;
let intervalTimer;
let intervalClock;

// Função para atualizar o cronômetro
function startTimer() {
    clearInterval(intervalTimer);
        intervalTimer = setInterval(() => {
                timer += 0.01;
                        if (timer > 8) {
                                    timer = 8;
                                                clearInterval(intervalTimer);
                                                        }
                                                                timerEl.textContent = timer.toFixed(2);
                                                                    }, 10);
                                                                    }

                                                                    // Função para atualizar o relógio
                                                                    function startClock() {
                                                                        clearInterval(intervalClock);
                                                                            intervalClock = setInterval(() => {
                                                                                    const now = new Date();
                                                                                            const hours = String(now.getHours()).padStart(2, '0');
                                                                                                    const minutes = String(now.getMinutes()).padStart(2, '0');
                                                                                                            const seconds = String(now.getSeconds()).padStart(2, '0');
                                                                                                                    clockEl.textContent = `${hours}:${minutes}:${seconds}`;
                                                                                                                        }, 1000);
                                                                                                                        }

                                                                                                                        // Parar cronômetro
                                                                                                                        function stopTimer() {
                                                                                                                            clearInterval(intervalTimer);
                                                                                                                            }

                                                                                                                            // Zerar cronômetro
                                                                                                                            function resetTimer() {
                                                                                                                                clearInterval(intervalTimer);
                                                                                                                                    timer = 0;
                                                                                                                                        timerEl.textContent = "0.00";
                                                                                                                                        }

                                                                                                                                        // Botões
                                                                                                                                        startBtn.addEventListener('click', () => {
                                                                                                                                            startTimer();
                                                                                                                                                startClock();
                                                                                                                                                });
                                                                                                                                                stopBtn.addEventListener('click', stopTimer);
                                                                                                                                                resetBtn.addEventListener('click', resetTimer);

                                                                                                                                                // Iniciar relógio imediatamente
                                                                                                                                                startClock();

                                                                                                                                                // ------------------------------
                                                                                                                                                // Desligar cronômetro com botão de volume
                                                                                                                                                // ------------------------------
                                                                                                                                                window.addEventListener('keydown', (e) => {
                                                                                                                                                    if (e.code === 'AudioVolumeUp' || e.code === 'AudioVolumeDown') {
                                                                                                                                                            stopTimer();
                                                                                                                                                                    console.log('Cronômetro desligado pelo botão de volume!');
                                                                                                                                                                        }
                                                                                                                                                                        });