const context = new AudioContext();

const startBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const freq = document.getElementById('audio');
const freqLabel = document.getElementById('freqLabel');

let oscillator = null;

freq.addEventListener('input', (e) => {
    const frequency = e.target.value;
    freqLabel.textContent = `Frequency: ${frequency}Hz`;
    if (oscillator) {
        oscillator.frequency.value = freq.value;
    }
})

startBtn.addEventListener('click', () => {
    oscillator = context.createOscillator();
    oscillator.type = 'sawtooth';
    oscillator.connect(context.destination);
    oscillator.start();
})

stopBtn.addEventListener('click', () => {
    if (oscillator) {
        oscillator.stop();
    }
})