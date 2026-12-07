# Probador de Hardware Pin por Pin (Web Serial)

Herramienta web interactiva diseñada para verificar el funcionamiento de los pines digitales (GPIO) de placas **ESP32** y **Arduino** directamente desde el navegador, sin necesidad de instalar entornos de desarrollo ni descargar código fuente.

Ideal para pruebas rápidas de recepción de hardware ("Hola Mundo"), verificación de continuidad en protoboards y diagnóstico de salidas digitales.

---

## Características

* **Cero instalaciones:** Funciona 100% desde el navegador utilizando la **Web Serial API**.
* **Selección dinámica de puerto COM:** Detección nativa de dispositivos USB conectados al computador.
* **Soporte multi-placa:** Listas de pines preconfiguradas y seguras para **ESP32** y **Arduino Uno / Nano** (evitando pines internos reservados como los de la memoria SPI Flash del ESP32).
* **Modos de prueba:**
  * **Parpadeo (Blink):** Alterna el estado del pin cada 500 ms.
  * **Encendido fijo (`HIGH`):** Mantiene el pin en nivel alto (3.3V o 5V según la placa) para medición con multímetro o LED.
  * **Apagado (`LOW`):** Pone el pin en 0V (GND).

---

## Requisitos para el Usuario

1. Un computador con **Windows, macOS o Linux**.
2. Un navegador compatible con Web Serial API:
   * **Google Chrome** (Recomendado)
   * **Microsoft Edge**
   * **Brave / Opera**
   *(Nota: No compatible con Safari, Firefox ni navegadores móviles).*
3. Un cable USB de datos (asegúrate de que no sea solo de carga).
4. Tener instalados los drivers del conversor USB-Serial de tu placa si tu sistema operativo no la reconoce automáticamente (**CH340** o **CP2102**).

---

## Guía de Uso Rápido

1. **Conecta tu placa:** Enchufa el ESP32 o Arduino a un puerto USB de tu computador.
2. **Abre la herramienta web:** Ingresa al enlace de GitHub Pages de este repositorio, disponible en "https://juandgt.github.io/Probador-de-microcontroladores/".
3. **Vincula el puerto:** Haz clic en **"1. Conectar Placa (Puerto COM)"** y selecciona tu dispositivo en la ventana emergente del navegador (ejemplo: `USB Serial (COM3)` o `CP2102 USB to UART`).
4. **Configura la prueba:**
   * Selecciona el **Modelo de Placa**.
   * Elige el **Pin / GPIO** que deseas verificar.
5. **Ejecuta:** Presiona **"Iniciar Parpadeo"** para ver oscilar el LED integrado (generalmente GPIO 2 en ESP32 o Pin 13 en Arduino) o conecta un LED con resistencia en el pin seleccionado.

---

## Firmware Precargado (Para el Desarrollador)

Las placas entregadas ya cuentan con el firmware de diagnóstico cargado de fábrica. Si necesitas volver a flashearlo manualmente desde el IDE de Arduino, utiliza el código ubicado en la carpeta `/firmware` (o el siguiente sketch base):

* **Velocidad de comunicación (Baud Rate):** `115200`
* **Protocolo de comandos:** `PIN:ESTADO\n` (Ejemplo: `2:1` enciende el GPIO 2, `2:0` lo apaga).

---

## Estructura del Repositorio

```text
├── index.html          # Interfaz web y lógica Web Serial
├── firmware/           # Código fuente en C++ precargado en el microcontrolador
│   └── tester.ino
└── README.md           # Documentación del proyecto
```

---

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Puedes modificarlo y adaptarlo libremente para tus proyectos de electrónica y prototipado.
