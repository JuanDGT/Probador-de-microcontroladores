let port = null;
let writer = null;
let intervalId = null;
let blinkState = 0;

// Pines digitales seguros de salida para cada arquitectura
const esp32Pins = new Array(2, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33);
const arduinoPins = new Array(2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13);

const pinsByBoard = {
  esp32: esp32Pins,
  arduino: arduinoPins
};

// Referencias al DOM
const btnConnect = document.getElementById('btnConnect');
const boardSelect = document.getElementById('boardSelect');
const pinSelect = document.getElementById('pinSelect');
const btnBlink = document.getElementById('btnBlink');
const btnOn = document.getElementById('btnOn');
const btnOff = document.getElementById('btnOff');
const statusText = document.getElementById('statusText');
const statusDot = document.getElementById('statusDot');

// Poblar selector de pines según la placa elegida
function populatePins() {
  const board = boardSelect.value;
  const pins = pinsByBoard[board];
  
  pinSelect.innerHTML = pins.map(function(p) {
    const isBuiltIn = (board === 'esp32' && p === 2) || (board === 'arduino' && p === 13);
    const labelExtra = isBuiltIn ? ' ★ (LED Integrado)' : '';
    return '<option value="' + p + '">GPIO / Pin ' + p + labelExtra + '</option>';
  }).join('');
}

// Enviar instrucción por puerto Serial
async function sendCommand(pin, state) {
  if (!writer) return;
  try {
    await writer.write(pin + ':' + state + '\n');
    const voltage = boardSelect.value === 'esp32' ? '3.3V' : '5.0V';
    statusText.textContent = state === 1 
      ? 'PIN ' + pin + ' ACTIVO (' + voltage + ')' 
      : 'PIN ' + pin + ' EN REPOSO (0V)';
  } catch (err) {
    statusText.textContent = 'Error de transmisión serial';
  }
}

// Detener bucle de parpadeo
function stopBlink() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
    btnBlink.textContent = 'Iniciar Secuencia Blink (Hola Mundo)';
    btnBlink.classList.remove('active');
  }
}

// Eventos de interfaz
boardSelect.addEventListener('change', function() {
  stopBlink();
  populatePins();
});

btnConnect.addEventListener('click', async function() {
  if (!('serial' in navigator)) {
    alert('Navegador no compatible. Por favor utiliza Google Chrome, Microsoft Edge o Brave.');
    return;
  }
  try {
    port = await navigator.serial.requestPort();
    await port.open({ baudRate: 115200 });
    
    const encoder = new TextEncoderStream();
    encoder.readable.pipeTo(port.writable);
    writer = encoder.writable.getWriter();

    btnConnect.textContent = '✓ Dispositivo Vinculado';
    btnConnect.classList.add('connected');
    btnConnect.disabled = true;

    btnBlink.disabled = false;
    btnOn.disabled = false;
    btnOff.disabled = false;

    statusDot.classList.add('online');
    statusText.textContent = 'En línea y listo para operar';
  } catch (e) {
    statusText.textContent = 'Conexión cancelada o puerto ocupado';
  }
});

btnBlink.addEventListener('click', function() {
  const pin = pinSelect.value;
  if (!intervalId) {
    btnBlink.textContent = 'Detener Secuencia Blink';
    btnBlink.classList.add('active');
    intervalId = setInterval(function() {
      blinkState = blinkState === 1 ? 0 : 1;
      sendCommand(pin, blinkState);
    }, 500);
  } else {
    stopBlink();
    sendCommand(pin, 0);
  }
});

btnOn.addEventListener('click', function() {
  stopBlink();
  sendCommand(pinSelect.value, 1);
});

btnOff.addEventListener('click', function() {
  stopBlink();
  sendCommand(pinSelect.value, 0);
});

pinSelect.addEventListener('change', function() {
  stopBlink();
});

// Inicialización
populatePins();
