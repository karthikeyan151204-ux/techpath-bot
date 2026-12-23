window.TECHPATH.domains.push({
  id: "iot",
  name: "IoT and Embedded",
  tagline: "Connect sensors and devices to the internet",
  keys: ["iot", "internet of things", "embedded", "embedded systems", "arduino", "raspberry pi", "esp32", "robotics", "firmware"],
  summary: "IoT engineers connect sensors and devices to the internet, collect their data and act on it. Embedded engineers write the low-level code that runs on microcontrollers.",
  roles: ["Embedded Software Trainee", "Junior IoT Developer", "Firmware Engineer (junior)", "Hardware Test Engineer"],
  skills: ["C, C++ and Python", "Electronics basics: voltage, current, resistors", "Microcontrollers: Arduino, ESP32 and Raspberry Pi", "Sensors and protocols: I2C, SPI, UART", "MQTT and HTTP", "Cloud basics"],
  tools: ["Arduino IDE or PlatformIO", "ESP32 and Raspberry Pi", "Wokwi online simulator", "Mosquitto MQTT broker", "Node-RED", "AWS IoT Core"],
  fit: "you like building real devices and seeing code move something in the physical world.",
  timeline: "about 5 to 6 months at 1 to 2 hours a day",
  stages: [
    { name: "Electronics and C (weeks 1-5)", items: ["Ohm's law and breadboards", "C basics", "Arduino: blink an LED and read buttons", "Read sensors such as temperature and ultrasonic"] },
    { name: "Microcontrollers (weeks 6-12)", items: ["ESP32 and Wi-Fi", "I2C, SPI and UART", "Interrupts and timers", "Show data on an OLED screen"] },
    { name: "The IoT stack (weeks 13-20)", items: ["MQTT publish and subscribe", "Send data to a cloud service", "Dashboards with Node-RED or Grafana", "Python on Raspberry Pi"] },
    { name: "Prove it (weeks 21-26)", items: ["2 complete projects with photos and circuit diagrams", "Learn IoT security and power basics", "Write a clear README for each", "Apply for embedded and IoT trainee roles"] }
  ],
  concepts: [
    { q: "Microcontroller vs microprocessor", keys: ["microcontroller", "microprocessor", "mcu"],
      a: "A **microcontroller** (Arduino, ESP32) puts a CPU, memory and input/output pins on one chip and is built for a single job. A **microprocessor**, like the one in a PC, is only the CPU and needs external memory and parts. Microcontrollers are cheap and low-power." },
    { q: "What is MQTT?", keys: ["mqtt", "publish subscribe", "broker"],
      a: "MQTT is a light messaging protocol for IoT. Devices publish messages to topics (for example home/room1/temp) on a broker, and other devices subscribe to those topics. It works well on weak networks and uses little bandwidth." },
    { q: "I2C vs SPI vs UART", keys: ["i2c", "spi", "uart", "serial"],
      a: "**UART** is a simple two-wire link between two devices. **I2C** uses two wires to connect many devices by address. **SPI** is faster but needs more wires, with a chip-select line per device. Choose by speed and the number of devices." },
    { q: "ADC and PWM", keys: ["adc", "pwm", "analog"],
      a: "An **ADC** converts an analog voltage, such as a sensor reading, into a digital number. **PWM** switches a pin on and off rapidly; the share of time it is on (the duty cycle) controls LED brightness or motor speed." },
    { q: "Interrupts vs polling", keys: ["interrupt", "interrupts", "polling"],
      a: "Polling checks a pin again and again in a loop. An interrupt makes the processor pause and run a handler as soon as an event happens, such as a button press. Interrupts respond faster and waste less time." },
    { q: "Edge computing", keys: ["edge computing", "edge"],
      a: "Edge computing processes data near the device instead of sending everything to the cloud. It reduces delay and bandwidth use and keeps working if the internet drops, while the cloud handles storage and large analysis." },
    { q: "IoT security basics", keys: ["iot security"],
      a: "Common risks are default passwords, unencrypted traffic and no updates. Good practice: unique credentials per device, TLS encryption, signed firmware updates and giving each device only the permissions it needs." }
  ],
  projects: [
    { level: "Beginner", title: "Temperature and humidity monitor",
      goal: "Read a sensor and show the values on a small screen.",
      tools: "ESP32 or Arduino, DHT sensor, OLED display (or try it free in the Wokwi simulator)",
      steps: ["Wire the sensor to the board.", "Read temperature and humidity in code.", "Print the values to the serial monitor.", "Show them on the OLED display.", "Take a photo and draw the circuit diagram for your README."],
      resume: "Built a sensor-based temperature and humidity monitor on ESP32 with live OLED display." },
    { level: "Intermediate", title: "Smart room monitor with an MQTT dashboard",
      goal: "Send sensor data over Wi-Fi and see it on a live dashboard.",
      tools: "ESP32, Mosquitto MQTT broker on a Raspberry Pi or laptop, Node-RED",
      steps: ["Install a Mosquitto broker.", "Make the ESP32 publish temperature and light readings to MQTT topics.", "Build a Node-RED dashboard that subscribes and shows gauges.", "Add an alert when the temperature goes above a limit.", "Document the topics and wiring."],
      resume: "Developed an IoT monitoring system using ESP32, MQTT and a Node-RED dashboard." },
    { level: "Advanced", title: "Cloud-connected IoT system",
      goal: "Take device data all the way to the cloud and a web page.",
      tools: "ESP32, AWS IoT Core, a database, a web dashboard",
      steps: ["Register the device in AWS IoT Core and secure it with certificates.", "Publish sensor data over MQTT with TLS.", "Store the data in a database through an IoT rule.", "Build a web dashboard that shows the history.", "Add a remote command, such as turning an LED on from the web page."],
      resume: "Designed an end-to-end IoT pipeline from ESP32 sensors to AWS IoT Core and a web dashboard." }
  ],
  certs: [
    { level: "Free learning", name: "Cisco Networking Academy IoT courses and AWS Skill Builder IoT learning plans", note: "Free introductory courses." },
    { level: "Start here", name: "Arm Accredited Engineer (AAE)", note: "A recognised credential for Arm-based embedded knowledge." },
    { level: "Alternative", name: "University IoT and embedded systems specialisations on Coursera or edX", note: "Structured courses with projects." },
    { level: "Tip", name: "Hardware projects with photos", note: "In this field a working device and a clear write-up matter more than a certificate." }
  ],
  jokes: [
    "The S in IoT stands for security.",
    "Why did the smart fridge go to therapy? It had too many unresolved issues with the cloud.",
    "My smart bulb needs a firmware update. I just wanted some light.",
    "Embedded engineer: \"It compiles!\" The hardware: \"Now let me ruin your day.\""
  ]
});
