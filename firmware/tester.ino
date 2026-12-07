// Pines prohibidos en ESP32 (conectados a la memoria SPI Flash interna)
bool isPinSafe(int pin) {
  #if defined(ESP32)
    if (pin >= 6 && pin <= 11) return false;
    // Pines solo de entrada en ESP32 (34, 35, 36, 39) no sirven como salida digital
    if (pin == 34 || pin == 35 || pin == 36 || pin == 39) return false;
  #endif
  return (pin >= 0 && pin <= 40);
}

void setup() {
  Serial.begin(115200);
}

void loop() {
  if (Serial.available() > 0) {
    // Formato esperado: "PIN:ESTADO" (ej. "2:1" -> Encender, "2:0" -> Apagar)
    String data = Serial.readStringUntil('\n');
    data.trim();
    int separator = data.indexOf(':');
    
    if (separator != -1) {
      int pin = data.substring(0, separator).toInt();
      int state = data.substring(separator + 1).toInt();
      
      if (isPinSafe(pin)) {
        pinMode(pin, OUTPUT);
        digitalWrite(pin, state == 1 ? HIGH : LOW);
        Serial.println("OK:" + String(pin) + ":" + String(state));
      } else {
        Serial.println("ERR:PIN_NO_VALIDO");
      }
    }
  }
}
