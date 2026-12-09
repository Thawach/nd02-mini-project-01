# Mini-Project #1

## ND02: Application Developers

### Learning Portfolio — Week 01–05

| Information | Details |
|---|---|
| Author | Thawach Thammabut |
| Course | KMUTT ND69 |
| Track | ND02 — Application Developers |
| Project | Mini-Project #1 |
| Academic Year | 2026 |
| Topics | Browser Hardware APIs, Web Serial, Web Bluetooth, TypeScript and Vite |

---

## Table of Contents

- [Introduction](#introduction)
- [Learning Objectives](#learning-objectives)
- [Learning Roadmap](#learning-roadmap)
- [Week 01](#week-01)
- [Week 02](#week-02)
- [Week 03](#week-03)
- [Week 04](#week-04)
- [Week 05](#week-05)
- [Conclusion](#conclusion)
- [Overall Learning Reflection](#overall-learning-reflection)
- [Application to Teaching and Learning](#application-to-teaching-and-learning)
- [References](#references)

---

## Introduction

รายงานฉบับนี้จัดทำขึ้นเพื่อรวบรวมและสังเคราะห์องค์ความรู้
จากหลักสูตร ND02: Application Developers
ในช่วงสัปดาห์ที่ 1–5

เนื้อหามุ่งศึกษาการพัฒนาเว็บแอปพลิเคชันที่สามารถ
เชื่อมต่อและสื่อสารกับฮาร์ดแวร์ผ่านเว็บเบราว์เซอร์
โดยใช้เทคโนโลยี Web Serial, Web Bluetooth,
TypeScript และ Vite

การศึกษาครอบคลุมหลักการเข้าถึงฮาร์ดแวร์
การออกแบบสถาปัตยกรรม Monitor and Control Application
การรับข้อมูลจากอุปกรณ์ การส่งคำสั่งควบคุม
และการพัฒนาเว็บแอปพลิเคชันที่สามารถทำงานร่วมกับ
ระบบสมองกลฝังตัว

รายงานยังใช้เป็นแฟ้มสะสมผลงานสำหรับบันทึก
องค์ความรู้ ตัวอย่างโปรแกรม ผลการทดลองจริง
ปัญหาที่พบ วิธีการแก้ไข และแนวทางนำความรู้
ไปประยุกต์ใช้ในการจัดการเรียนการสอน

## Learning Objectives

- เข้าใจหลักการเข้าถึงฮาร์ดแวร์ผ่านเว็บเบราว์เซอร์
- อธิบายหลักการทำงานของ Browser Hardware APIs
- เข้าใจการสื่อสารด้วย Web Serial
- เข้าใจการสื่อสารด้วย Web Bluetooth
- เปรียบเทียบช่องทาง Serial, BLE และ Wi-Fi
- เข้าใจการพัฒนาโปรแกรมด้วย TypeScript
- สามารถใช้ Node.js และ Vite ในการพัฒนาเว็บ
- เข้าใจการออกแบบ Monitor and Control Application
- ศึกษาการรับข้อมูลและส่งคำสั่งควบคุมอุปกรณ์
- ประยุกต์ใช้องค์ความรู้กับระบบ IoT และ Digital Twin
- จัดทำเอกสารเชิงเทคนิคด้วย Markdown
- ใช้ Git และ GitHub สำหรับจัดการประวัติการพัฒนา

## Learning Roadmap

```mermaid
flowchart TD
    A["ND02 Application Developers"]

    A --> B["Browser Hardware APIs"]

    B --> C["Web Serial"]
    B --> D["Web Bluetooth"]

    C --> E["Monitor and Control Application"]
    D --> E

    E --> F["TypeScript"]
    E --> G["Vite Development Tools"]

    F --> H["Device Dashboard"]
    G --> H

    H --> I["Simulated Hardware"]
    H --> J["Physical Hardware"]

    I --> K["Embedded and IoT Applications"]
    J --> K

    K --> L["Digital Twin"]
    K --> M["Automation"]
    K --> N["Educational Technology"]
```

แผนภาพนี้เป็นกรอบเชื่อมโยงองค์ความรู้
สำหรับการจัดทำ Mini-Project #1

### Learning Plan

| Week | Topic | Status |
|---|---|---|
| Week 01 | Introduction | Completed — Lab PASS (8/8) |
| Week 02 | Hardware Access from the Browser | Pending |
| Week 03 | Browser Apps that Reach Hardware | Pending |
| Week 04 | The Real Board — Draft | Pending |
| Week 05 | Learning Summary — Topic to be verified | Pending |


---

## System Architecture

แนวคิดพื้นฐานของเว็บแอปพลิเคชัน
ที่สามารถสื่อสารกับฮาร์ดแวร์ได้

```mermaid
flowchart LR
    U["User"]

    U --> W["Web Application"]

    W --> S["Web Serial API"]
    W --> B["Web Bluetooth API"]

    S --> H["Microcontroller"]
    B --> H

    H --> I["Sensors"]
    H --> O["Actuators"]

    I --> H

    H -->|Telemetry| W
```

| Component | Responsibility |
|---|---|
| Web Application | แสดงข้อมูลและรับคำสั่งจากผู้ใช้ |
| Browser Hardware API | เชื่อมต่อเว็บกับอุปกรณ์ |
| Microcontroller | ประมวลผลและควบคุมฮาร์ดแวร์ |
| Sensors | ตรวจวัดข้อมูลจากสภาพแวดล้อม |
| Actuators | ดำเนินการตามคำสั่งควบคุม |
| Telemetry | ส่งข้อมูลสถานะกลับมายังเว็บ |

---

## Week 01

### Introduction to Application Development for Embedded Systems

### 1.1 Introduction

หลักสูตร ND02: Application Developers มุ่งเน้นการพัฒนาแอปพลิเคชันที่สามารถทำงานร่วมกับระบบสมองกลฝังตัวและสื่อสารกับฮาร์ดแวร์ผ่านเว็บเบราว์เซอร์

การพัฒนาแอปพลิเคชันในลักษณะนี้ต้องอาศัยความเข้าใจทั้งด้านการพัฒนาเว็บไซต์ การสื่อสารข้อมูล การจัดการสถานะของอุปกรณ์ และการออกแบบส่วนติดต่อกับผู้ใช้งาน

เว็บเบราว์เซอร์สามารถทำหน้าที่เป็นเครื่องมือสำหรับตรวจสอบสถานะ รับข้อมูลจากเซนเซอร์ และส่งคำสั่งควบคุมอุปกรณ์ผ่าน Browser Hardware APIs เช่น Web Serial และ Web Bluetooth

ขอบเขตเนื้อหาในรายงานส่วนนี้อ้างอิงจากสารบัญหลักสูตร ND02 และ README ของ Week 01 ร่วมกับเอกสารทางเทคนิคเพิ่มเติม เพื่อเตรียมความพร้อมสำหรับบทเรียนในสัปดาห์ถัดไป โดยยังไม่สามารถตรวจสอบเนื้อหาภายในสไลด์ Canva ของผู้สอนได้ครบถ้วน

### 1.2 Learning Objectives

- เข้าใจบทบาทของ Application Developer ในระบบสมองกลฝังตัว
- อธิบายความสัมพันธ์ระหว่าง Hardware, Firmware และ Application ได้
- เข้าใจองค์ประกอบพื้นฐานของ Web Application
- อธิบายความแตกต่างระหว่าง Frontend และ Backend ได้
- เข้าใจหลักการของ Browser Hardware APIs
- เปรียบเทียบแนวทางการสื่อสารผ่าน Serial, Bluetooth LE และ Wi-Fi ได้
- เข้าใจแนวคิด Monitor and Control Application
- เข้าใจรูปแบบข้อมูล JSON และการแลกเปลี่ยนข้อมูล
- อธิบายบทบาทของ TypeScript, Node.js และ Vite ได้
- ประยุกต์ใช้องค์ความรู้กับระบบ IoT, Automation และ Digital Twin ได้

### 1.3 Learning Roadmap

| Learning Area | Description |
|---|---|
| Web Application | การพัฒนาแอปพลิเคชันบนเว็บเบราว์เซอร์ |
| Browser Hardware APIs | การเข้าถึงฮาร์ดแวร์จากเว็บ |
| Web Serial | การสื่อสารผ่าน Serial Port |
| Web Bluetooth | การสื่อสารกับอุปกรณ์ Bluetooth LE |
| TypeScript | การพัฒนาโปรแกรมที่มีระบบชนิดข้อมูล |
| Vite | เครื่องมือสำหรับพัฒนาและ Build เว็บ |
| Device Monitoring | การตรวจสอบข้อมูลและสถานะอุปกรณ์ |
| Device Control | การส่งคำสั่งควบคุมอุปกรณ์ |
| System Integration | การเชื่อมโยงแอปพลิเคชันกับระบบสมองกลฝังตัว |

```mermaid
flowchart TD
    A["Application Development"]
    A --> B["Web Technologies"]
    A --> C["Hardware Communication"]

    B --> D["HTML"]
    B --> E["CSS"]
    B --> F["JavaScript and TypeScript"]

    C --> G["Web Serial"]
    C --> H["Web Bluetooth"]
    C --> I["Network Communication"]

    D --> J["Monitor and Control App"]
    E --> J
    F --> J
    G --> J
    H --> J
    I --> J

    J --> K["IoT"]
    J --> L["Automation"]
    J --> M["Digital Twin"]
```

แผนภาพเป็นกรอบองค์ความรู้ที่สังเคราะห์ขึ้นเพื่อเชื่อมโยงเนื้อหาภายในหลักสูตร ND02

### 1.4 Embedded System and Application Development

ระบบสมองกลฝังตัวประกอบด้วยฮาร์ดแวร์และซอฟต์แวร์ที่ออกแบบให้ทำงานตามหน้าที่เฉพาะ

ในระบบที่ต้องมีการตรวจสอบและควบคุมจากผู้ใช้งาน สามารถพัฒนา Application เพิ่มเติมเพื่อให้ผู้ใช้งานเข้าถึงข้อมูลของอุปกรณ์ได้สะดวกขึ้น

ระบบสามารถแบ่งออกเป็นสามส่วนหลัก ได้แก่

| Layer | Responsibility | Example |
|---|---|---|
| Hardware | รับข้อมูลและควบคุมอุปกรณ์ | ESP32-S3, Sensor, LED, Motor |
| Firmware | ประมวลผลและจัดการฮาร์ดแวร์ | C, C++, ESP-IDF, FreeRTOS |
| Application | แสดงข้อมูลและรับคำสั่งผู้ใช้ | Web Application, Dashboard |

```mermaid
flowchart TD
    A["User"]
    A <-->|User Interaction| B["Web Application"]
    B <-->|Communication Protocol| C["Firmware"]
    C <-->|Hardware Interface| D["Microcontroller"]
    D --> E["Actuators"]
    F["Sensors"] --> D
```

ตัวอย่างการทำงานของระบบตรวจวัดอุณหภูมิ

1. เซนเซอร์ตรวจวัดอุณหภูมิ
2. ไมโครคอนโทรลเลอร์อ่านข้อมูลจากเซนเซอร์
3. Firmware ประมวลผลและจัดรูปแบบข้อมูล
4. ข้อมูลถูกส่งไปยัง Web Application
5. Web Application แสดงผลบน Dashboard
6. ผู้ใช้งานสามารถส่งคำสั่งควบคุมกลับไปยังไมโครคอนโทรลเลอร์

### 1.5 Relationship between ND01 and ND02

หลักสูตร ND01 และ ND02 มีความสัมพันธ์กันในด้านการพัฒนาระบบที่เชื่อมโยงฮาร์ดแวร์กับซอฟต์แวร์

| Comparison | ND01 | ND02 |
|---|---|---|
| Track | Embedded and Hardware | Application Developers |
| Main Focus | การทำงานภายในไมโครคอนโทรลเลอร์ | การพัฒนาแอปพลิเคชัน |
| Programming | C / C++ | JavaScript / TypeScript |
| Development Tools | ESP-IDF, CMake | Node.js, Vite |
| Execution Platform | Microcontroller | Browser / PC |
| Hardware Access | GPIO, ADC, PWM, UART | Web Serial, Web Bluetooth |
| User Interface | อุปกรณ์แสดงผลบนบอร์ด | Web Dashboard |
| Output | Firmware | Web Application |

```mermaid
flowchart LR
    subgraph ND01["ND01 Embedded and Hardware"]
        A["ESP32-S3"]
        B["Firmware"]
        C["Sensors and Actuators"]

        B <--> A
        A <--> C
    end

    subgraph ND02["ND02 Application Developers"]
        D["Browser Hardware API"]
        E["Application Logic"]
        F["Dashboard UI"]

        D <--> E
        E <--> F
    end

    B <-->|Data and Commands| D
```

จากการทดลองที่ผ่านมาใน ND01 สามารถเตรียม ESP-IDF v6.1 และ Build โปรแกรม Hello World สำหรับ ESP32-S3 ได้สำเร็จ รวมถึงทดลอง FreeRTOS PC Workshop ch00 บน Windows

องค์ความรู้ดังกล่าวสามารถใช้เป็นพื้นฐานสำหรับศึกษา ND02 ซึ่งเน้นการพัฒนา Application เพื่อสื่อสารกับอุปกรณ์

อย่างไรก็ตาม ผลการทดลอง Build Firmware ใน ND01 ยังไม่ถือเป็นหลักฐานยืนยันการเชื่อมต่อ Web Serial หรือ Web Bluetooth ใน ND02

### 1.6 Web Application

Web Application เป็นโปรแกรมที่ผู้ใช้งานสามารถเข้าถึงผ่านเว็บเบราว์เซอร์ โดยสามารถแสดงข้อมูล รับคำสั่ง และประมวลผลตามเงื่อนไขที่กำหนด

Web Application ที่ใช้สำหรับระบบสมองกลฝังตัวอาจมีหน้าที่แตกต่างจากเว็บไซต์ที่ใช้แสดงข้อมูลทั่วไป เช่น

- แสดงค่าจากเซนเซอร์
- ตรวจสอบสถานะการเชื่อมต่ออุปกรณ์
- ส่งคำสั่งเปิดหรือปิดอุปกรณ์
- แสดงข้อมูลในรูปแบบกราฟ
- บันทึกเหตุการณ์
- ตรวจสอบข้อความผิดพลาด
- แจ้งเตือนเมื่อค่าที่ตรวจวัดเกินเงื่อนไข

| Application | Example Function |
|---|---|
| Smart Home Dashboard | ควบคุมไฟและตรวจสอบอุณหภูมิ |
| Robot Controller | ส่งคำสั่งควบคุมการเคลื่อนที่ |
| Industrial Monitoring | ตรวจสอบสถานะเครื่องจักร |
| Sensor Dashboard | แสดงข้อมูลจากเซนเซอร์ |
| Digital Twin | แสดงและประสานสถานะของอุปกรณ์ |
| Virtual Laboratory | จำลองการทดลองเพื่อการเรียนรู้ |

### 1.7 Frontend, Backend and Full-Stack Development

#### Frontend

Frontend เป็นส่วนที่ผู้ใช้งานสามารถมองเห็นและโต้ตอบได้ผ่านเว็บเบราว์เซอร์ เช่น ปุ่มควบคุม ตาราง กราฟ และ Dashboard

เทคโนโลยีพื้นฐานประกอบด้วย HTML, CSS, JavaScript และ TypeScript

#### Backend

Backend เป็นส่วนที่ทำงานเบื้องหลัง เช่น การประมวลผลข้อมูล การจัดการฐานข้อมูล การตรวจสอบสิทธิ์ และการให้บริการ API

Web Application ที่ใช้ Web Serial หรือ Web Bluetooth สามารถสื่อสารกับฮาร์ดแวร์โดยตรงผ่านเบราว์เซอร์ได้ในบางกรณี โดยไม่จำเป็นต้องมี Backend Server สำหรับการสื่อสารนั้น

#### Full-Stack Development

Full-Stack Development ครอบคลุมการพัฒนาทั้ง Frontend และ Backend รวมถึงการเชื่อมโยงส่วนประกอบต่าง ๆ ของระบบ

| Component | Responsibility |
|---|---|
| Frontend | แสดงผลและรับคำสั่ง |
| Backend | ประมวลผลและให้บริการข้อมูล |
| Database | จัดเก็บข้อมูล |
| API | กำหนดช่องทางการสื่อสาร |
| Hardware | รับข้อมูลและควบคุมอุปกรณ์ |

```mermaid
flowchart LR
    A["User"] <--> B["Frontend"]
    B <-->|HTTP API| C["Backend"]
    C <--> D["Database"]
    B <-->|Browser Hardware API| E["Local Hardware"]
```

แผนภาพนี้แสดงทางเลือกในการออกแบบระบบ โดยไม่จำเป็นต้องมีทุกองค์ประกอบในทุก Application

### 1.8 Basic Web Technologies

#### HTML

HTML ย่อมาจาก HyperText Markup Language ใช้กำหนดโครงสร้างและองค์ประกอบของหน้าเว็บ

ตัวอย่าง

```html
<h1>Device Monitor</h1>

<p>Temperature: 28.5 °C</p>

<button>Turn LED ON</button>
```

HTML กำหนดว่าหน้าเว็บมีองค์ประกอบอะไรบ้าง แต่ยังไม่ได้กำหนดพฤติกรรมการทำงานของปุ่ม

#### CSS

CSS ย่อมาจาก Cascading Style Sheets ใช้กำหนดรูปแบบการแสดงผล เช่น สี ขนาด ระยะห่าง และการจัดวางองค์ประกอบ

```css
button {
    background-color: #2563eb;
    color: white;
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
}
```

#### JavaScript

JavaScript เป็นภาษาสำหรับกำหนดพฤติกรรมและการประมวลผลของ Web Application

```javascript
let ledState = false;

function toggleLED() {
    ledState = !ledState;

    console.log(
        ledState ? "LED ON" : "LED OFF"
    );
}
```

ตัวอย่างนี้เปลี่ยนสถานะตัวแปร ledState ในโปรแกรม ยังไม่ได้ส่งคำสั่งไปยัง LED จริง

#### Summary

| Technology | Function |
|---|---|
| HTML | Structure |
| CSS | Presentation |
| JavaScript | Behavior |
| TypeScript | Typed Application Logic |

```mermaid
flowchart TD
    A["Web Application"]
    A --> B["HTML: Structure"]
    A --> C["CSS: Presentation"]
    A --> D["JavaScript: Behavior"]
    D --> E["Application State"]
    D --> F["Hardware Communication"]
```

### 1.9 Browser Hardware APIs

Browser Hardware APIs เป็นชุดคำสั่งที่เว็บเบราว์เซอร์เปิดให้ Web Application สามารถเข้าถึงความสามารถหรืออุปกรณ์บางประเภทของระบบได้

| API | Application |
|---|---|
| Web Serial | สื่อสารกับ Serial Device |
| Web Bluetooth | สื่อสารกับ Bluetooth LE Device |
| WebUSB | เข้าถึง USB Device ที่รองรับ |
| WebHID | สื่อสารกับ HID Device |
| MediaDevices | เข้าถึงกล้องและไมโครโฟน |
| Gamepad API | อ่านข้อมูลจาก Game Controller |

Web Serial และ Web Bluetooth เป็นเทคโนโลยีหลักที่ระบุไว้ในขอบเขตของ ND02 ส่วน API อื่นในตารางเป็นความรู้เสริมสำหรับทำความเข้าใจความสามารถของเว็บเบราว์เซอร์

```mermaid
flowchart TD
    A["Web Browser"]
    A --> B["Web Serial API"]
    A --> C["Web Bluetooth API"]
    A --> D["WebUSB API"]
    A --> E["WebHID API"]
    A --> F["MediaDevices API"]

    B --> G["Serial Device"]
    C --> H["BLE Device"]
    D --> I["USB Device"]
    E --> J["HID Device"]
    F --> K["Camera and Microphone"]
```

Browser Hardware APIs มีข้อจำกัดด้านการรองรับของเบราว์เซอร์ ระบบปฏิบัติการ และประเภทอุปกรณ์ จึงต้องตรวจสอบความสามารถของระบบก่อนใช้งาน

### 1.10 Introduction to Web Serial

Web Serial API เป็นช่องทางสำหรับให้ Web Application สื่อสารกับอุปกรณ์ผ่าน Serial Port โดยอาศัยความสามารถของเบราว์เซอร์

ตัวอย่างอุปกรณ์ที่สามารถนำมาประยุกต์ใช้ ได้แก่ ESP32, Arduino และไมโครคอนโทรลเลอร์ที่มี Serial Interface

```mermaid
flowchart LR
    A["Web Application"]
    A <-->|Web Serial API| B["Browser"]
    B <-->|Serial Port| C["USB Serial Interface"]
    C <-->|Serial Data| D["Microcontroller"]
```

#### Basic Communication Flow

1. ผู้ใช้งานกดปุ่ม Connect
2. Browser แสดงรายการ Serial Port ให้เลือก
3. ผู้ใช้งานอนุญาตการเข้าถึงอุปกรณ์
4. Application เปิด Serial Port
5. Application อ่านหรือส่งข้อมูล
6. Application ปิดการเชื่อมต่อเมื่อใช้งานเสร็จ

#### Basic API Example

```javascript
async function connectSerial() {
    if (!("serial" in navigator)) {
        throw new Error(
            "Web Serial is not supported."
        );
    }

    const port =
        await navigator.serial.requestPort();

    await port.open({
        baudRate: 115200
    });

    console.log("Serial connected");

    return port;
}
```

ตัวอย่างนี้เป็นส่วนของฟังก์ชันสำหรับขอสิทธิ์และเปิด Serial Port เท่านั้น ต้องเรียกจากการโต้ตอบของผู้ใช้งาน เช่น การกดปุ่ม และต้องเพิ่มการอ่านข้อมูล การจัดการ Error และการปิด Port ก่อนนำไปใช้ใน Application สมบูรณ์

ค่า Baud Rate 115200 เป็นค่าตัวอย่าง ต้องกำหนดให้ตรงกับอุปกรณ์และ Firmware ที่ใช้

ยังไม่ได้ทดลองเชื่อมต่อฮาร์ดแวร์จริงใน Week 01

### 1.11 Introduction to Web Bluetooth

Web Bluetooth API เป็นช่องทางสำหรับให้ Web Application สื่อสารกับอุปกรณ์ Bluetooth Low Energy หรือ BLE ที่รองรับ ผ่านเว็บเบราว์เซอร์

BLE เหมาะสำหรับงานที่ต้องการรับส่งข้อมูลระหว่างอุปกรณ์ในระยะใกล้ โดยเฉพาะข้อมูลสถานะและข้อมูลจากเซนเซอร์

```mermaid
flowchart LR
    A["Web Application"]
    A --> B["Web Bluetooth API"]
    B --> C["BLE Connection"]
    C --> D["BLE Peripheral"]
    D --> E["GATT Service"]
    E --> F["Characteristic"]
```

| Component | Description |
|---|---|
| BLE Peripheral | อุปกรณ์ที่ให้บริการข้อมูลหรือการควบคุม |
| GATT Service | กลุ่มความสามารถของอุปกรณ์ |
| Characteristic | ข้อมูลหรือช่องทางการควบคุม |
| Read | อ่านข้อมูล |
| Write | ส่งข้อมูลหรือคำสั่ง |
| Notify | รับข้อมูลเมื่อมีการแจ้งเปลี่ยนแปลง |
| UUID | รหัสสำหรับระบุ Service หรือ Characteristic |

#### Basic API Example

```javascript
async function selectBLEDevice() {
    if (!("bluetooth" in navigator)) {
        throw new Error(
            "Web Bluetooth is not supported."
        );
    }

    const device =
        await navigator.bluetooth.requestDevice({
            acceptAllDevices: true
        });

    console.log(
        "Selected device:",
        device.name
    );

    return device;
}
```

ตัวอย่างนี้ใช้สำหรับเปิดหน้าต่างเลือกอุปกรณ์ BLE จากการกระทำของผู้ใช้งาน ยังไม่ได้เชื่อมต่อ GATT Server หรืออ่าน Characteristic

การพัฒนา Application สำหรับอุปกรณ์จริงควรกำหนด Device Filter และ Service UUID ให้เหมาะสมกับอุปกรณ์เป้าหมาย

### 1.12 Comparison of Serial, BLE and Wi-Fi

การเลือกช่องทางสื่อสารระหว่าง Web Application กับไมโครคอนโทรลเลอร์ขึ้นอยู่กับลักษณะของระบบ ระยะทาง ปริมาณข้อมูล และความพร้อมของอุปกรณ์

| Feature | Serial | BLE | Wi-Fi |
|---|---|---|---|
| Communication | ผ่าน Serial Port | ไร้สายระยะใกล้ | ผ่านเครือข่าย IP |
| Example Interface | USB-to-UART | GATT | HTTP, WebSocket |
| Browser Integration | Web Serial | Web Bluetooth | Network APIs |
| Typical Use | Configuration, Debug | Sensor and Device Control | Dashboard and IoT |
| Network Required | ไม่จำเป็น | ไม่จำเป็นต้องมี IP Network | ต้องมีเครือข่ายหรือการเชื่อมต่อโดยตรงที่เหมาะสม |
| Internet Required | ไม่จำเป็น | ไม่จำเป็น | ไม่จำเป็นสำหรับระบบ Local Network |
| Main Constraint | Port และสายเชื่อมต่อ | BLE Service และการรองรับของ Browser | Network Configuration |

```mermaid
flowchart TD
    A["Hardware Communication Requirement"]

    A --> B{"Need wired local connection?"}
    B -->|Yes| C["Web Serial"]

    B -->|No| D{"Device provides BLE GATT?"}
    D -->|Yes| E["Web Bluetooth"]

    D -->|No| F{"IP network available?"}
    F -->|Yes| G["Wi-Fi and Network APIs"]

    F -->|No| H["Review hardware capabilities"]
```

แผนภาพนี้เป็นแนวทางเบื้องต้นสำหรับเลือกวิธีการสื่อสาร ไม่ใช่กฎตายตัวในการออกแบบระบบ

### 1.13 Monitor and Control Application

Monitor and Control Application เป็นแอปพลิเคชันที่รวมความสามารถในการตรวจสอบข้อมูลและส่งคำสั่งควบคุมอุปกรณ์ไว้ในระบบเดียว

#### Monitoring

Monitoring หมายถึงการตรวจสอบข้อมูลที่ได้รับจากอุปกรณ์ เช่น

- Temperature
- Humidity
- Motor Speed
- Battery Voltage
- Switch State
- Device Status

#### Control

Control หมายถึงการส่งคำสั่งจากผู้ใช้งานไปยังอุปกรณ์ เช่น

- Turn LED ON
- Turn LED OFF
- Set Motor Speed
- Start Device
- Stop Device
- Set Temperature Threshold

```mermaid
flowchart LR
    A["Physical Device"]
    A -->|Telemetry| B["Web Application"]
    B --> C["Monitoring Dashboard"]

    D["User"]
    D --> E["Control Panel"]
    E --> B
    B -->|Command| A
```

| Function | Input | Processing | Output |
|---|---|---|---|
| Monitoring | Sensor Data | Parse and Validate | Dashboard |
| Control | User Command | Encode Command | Hardware Operation |
| State Management | Device Feedback | Update State | Current Status |
| Logging | Event Data | Store Record | Event History |

### 1.14 Application Architecture

เพื่อให้สามารถพัฒนาและปรับปรุงระบบได้ง่าย ควรแบ่งหน้าที่ของ Web Application ออกเป็นส่วนต่าง ๆ

| Layer | Responsibility |
|---|---|
| User Interface | แสดงข้อมูลและรับคำสั่ง |
| Application Logic | ประมวลผลตามเงื่อนไข |
| State Management | จัดการสถานะของระบบ |
| Protocol Layer | จัดรูปแบบและตรวจสอบข้อมูล |
| Transport Layer | รับส่งข้อมูล |
| Hardware | ดำเนินการตามคำสั่ง |

```mermaid
flowchart TD
    A["User Interface"]
    A <--> B["Application Logic"]
    B <--> C["State Management"]
    B <--> D["Protocol Layer"]
    D <--> E["Transport Layer"]

    E <--> F["Web Serial"]
    E <--> G["Web Bluetooth"]
    E <--> H["Network Connection"]

    F <--> I["Hardware Device"]
    G <--> I
    H <--> I
```

การแบ่งชั้นของ Application ช่วยลดการผูกการทำงานของ UI เข้ากับวิธีการสื่อสารโดยตรง

ตัวอย่างเช่น Application สามารถออกแบบส่วนควบคุม LED ให้ใช้ร่วมกันได้ทั้ง Web Serial และ Web Bluetooth หาก Protocol Layer และ Transport Layer มี Interface ที่เหมาะสม

### 1.15 Telemetry and Command

ข้อมูลที่รับส่งระหว่าง Application กับฮาร์ดแวร์สามารถแบ่งตามหน้าที่ได้หลายประเภท

| Message Type | Direction | Description |
|---|---|---|
| Telemetry | Device to App | ข้อมูลจากเซนเซอร์และสถานะ |
| Command | App to Device | คำสั่งควบคุม |
| Acknowledgement | Device to App | การตอบรับคำสั่ง |
| Error | Device or App | ข้อมูลความผิดพลาด |
| Heartbeat | Device or App | ข้อมูลตรวจสอบการเชื่อมต่อ |

#### Telemetry Example

```json
{
    "type": "telemetry",
    "deviceId": "esp32-01",
    "temperature": 28.5,
    "humidity": 65,
    "led": false
}
```

#### Command Example

```json
{
    "type": "command",
    "requestId": "cmd-001",
    "action": "setLED",
    "value": true
}
```

#### Acknowledgement Example

```json
{
    "type": "ack",
    "requestId": "cmd-001",
    "success": true
}
```

#### Device State Example

```json
{
    "type": "state",
    "deviceId": "esp32-01",
    "led": true
}
```

โครงสร้างข้อความเหล่านี้เป็นตัวอย่างที่ออกแบบเพิ่มเติมสำหรับการเรียนรู้ ไม่ใช่ Protocol ที่ยืนยันว่าใช้ใน Firmware ต้นฉบับของผู้สอน

```mermaid
sequenceDiagram
    participant U as User
    participant A as Web App
    participant D as Device

    U->>A: Turn LED ON
    A->>D: Command setLED true
    D->>D: Update hardware
    D-->>A: Acknowledgement
    D-->>A: Actual device state
    A-->>U: Display confirmed LED status
```

การแสดงสถานะของฮาร์ดแวร์ควรอ้างอิงข้อมูลที่ได้รับการยืนยันจากอุปกรณ์ ไม่ควรสรุปว่าอุปกรณ์ทำงานสำเร็จเพียงเพราะ Application ส่งคำสั่งออกไปแล้ว

### 1.16 JSON Data Format

JSON ย่อมาจาก JavaScript Object Notation เป็นรูปแบบข้อความสำหรับแลกเปลี่ยนข้อมูลระหว่างระบบ

JSON สามารถใช้แทนข้อมูลจากเซนเซอร์ คำสั่งควบคุม และสถานะของอุปกรณ์ได้

| Data Type | Example |
|---|---|
| String | "ESP32" |
| Number | 28.5 |
| Boolean | true |
| Array | [25, 26, 27] |
| Object | {"temperature": 28.5} |
| Null | null |

#### JavaScript Object to JSON

```javascript
const telemetry = {
    temperature: 28.5,
    humidity: 65,
    led: false
};

const message =
    JSON.stringify(telemetry);

console.log(message);
```

#### JSON to JavaScript Object

```javascript
const message =
    '{"temperature":28.5,"humidity":65}';

try {
    const data = JSON.parse(message);

    if (
        typeof data.temperature === "number" &&
        Number.isFinite(data.temperature)
    ) {
        console.log(
            "Temperature:",
            data.temperature
        );
    } else {
        console.error("Invalid telemetry");
    }
} catch (error) {
    console.error("Invalid JSON", error);
}
```

Application ควรตรวจสอบความถูกต้องของข้อมูลหลัง Parse เนื่องจากการเป็น JSON ที่ถูกต้องตามรูปแบบไม่ได้หมายความว่าข้อมูลมีชนิดและค่าตรงตามข้อกำหนดของระบบเสมอไป

### 1.17 Application State Management

Application State หมายถึงข้อมูลที่ใช้แทนสถานะปัจจุบันของระบบ เช่น สถานะการเชื่อมต่อ ค่าจากเซนเซอร์ และสถานะของอุปกรณ์ควบคุม

ตัวอย่าง

```javascript
const deviceState = {
    connected: false,
    temperature: null,
    humidity: null,
    led: null
};
```

| State | Description |
|---|---|
| connected | สถานะการเชื่อมต่อ |
| temperature | ค่าอุณหภูมิล่าสุด |
| humidity | ค่าความชื้นล่าสุด |
| led | สถานะ LED ที่ได้รับการยืนยัน |

การกำหนดค่าเริ่มต้นเป็น null สำหรับข้อมูลที่ยังไม่ได้รับ ช่วยแยกความแตกต่างระหว่างค่าที่ไม่ทราบกับค่าที่อุปกรณ์ส่งมาจริง

#### Connection State Model

```mermaid
stateDiagram-v2
    [*] --> Disconnected

    Disconnected --> Connecting: Connect requested

    Connecting --> Connected: Connection established

    Connecting --> Error: Connection failed

    Connected --> Disconnected: Disconnect

    Connected --> Error: Connection lost

    Error --> Disconnected: Reset

    Disconnected --> [*]
```

Application ควรแสดงสถานะการเชื่อมต่อให้ผู้ใช้งานทราบ และป้องกันการส่งคำสั่งเมื่อไม่มีการเชื่อมต่อที่พร้อมใช้งาน

### 1.18 Introduction to TypeScript

TypeScript เป็นภาษาที่พัฒนาต่อยอดจาก JavaScript โดยเพิ่มระบบชนิดข้อมูลเพื่อช่วยตรวจสอบความถูกต้องของโปรแกรมระหว่างการพัฒนา

ตัวอย่าง JavaScript

```javascript
let temperature = 28.5;

temperature = "High";
```

JavaScript อนุญาตให้ตัวแปรเดียวกันได้รับค่าที่มีชนิดแตกต่างกัน

ตัวอย่าง TypeScript

```typescript
let temperature: number = 28.5;

// Type error:
// temperature = "High";
```

TypeScript ช่วยให้ตรวจสอบการกำหนดค่าที่ไม่ตรงกับชนิดข้อมูลได้ก่อนนำโปรแกรมไปใช้งาน

#### Interface Example

```typescript
interface DeviceState {
    connected: boolean;
    temperature: number | null;
    humidity: number | null;
    led: boolean | null;
}

const state: DeviceState = {
    connected: false,
    temperature: null,
    humidity: null,
    led: null
};
```

#### Command Type Example

```typescript
type LEDCommand = {
    type: "command";
    requestId: string;
    action: "setLED";
    value: boolean;
};

const command: LEDCommand = {
    type: "command",
    requestId: "cmd-001",
    action: "setLED",
    value: true
};
```

| Comparison | JavaScript | TypeScript |
|---|---|---|
| Type System | Dynamic | Static type checking |
| Browser Execution | รองรับโดยตรง | โดยทั่วไปแปลงเป็น JavaScript ก่อน |
| Error Detection | หลายกรณีพบขณะทำงาน | ตรวจพบข้อผิดพลาดด้านชนิดข้อมูลก่อนทำงานได้ |
| Data Structure | Object | Object, Interface, Type |
| Project Maintenance | ขึ้นอยู่กับการออกแบบ | มีเครื่องมือช่วยตรวจสอบโครงสร้างเพิ่มเติม |

TypeScript ไม่ได้ตรวจสอบข้อมูลจากอุปกรณ์ในขณะ Runtime โดยอัตโนมัติ จึงยังต้องใช้ Runtime Validation สำหรับข้อมูลที่รับจากภายนอก

### 1.19 Node.js, npm and Vite

#### Node.js

Node.js เป็น JavaScript Runtime ที่สามารถใช้เรียกโปรแกรม JavaScript นอกเว็บเบราว์เซอร์ได้ และเป็นพื้นฐานสำหรับเครื่องมือพัฒนาเว็บหลายประเภท

#### npm

npm เป็นเครื่องมือสำหรับจัดการ Package และ Dependency ของโปรเจกต์

#### Vite

Vite เป็นเครื่องมือสำหรับพัฒนาและ Build Web Application โดยมี Development Server และเครื่องมือสร้างไฟล์สำหรับนำเว็บไซต์ไปใช้งาน

| Tool | Responsibility |
|---|---|
| Node.js | JavaScript Runtime |
| npm | Package Management |
| TypeScript | Type Checking |
| Vite | Development Server and Build |
| VS Code | Source Code Editor |
| Git | Version Control |
| GitHub | Repository and Collaboration |

```mermaid
flowchart LR
    A["Developer"]
    A --> B["VS Code"]
    B --> C["TypeScript Source"]
    C --> D["Vite"]
    E["Node.js and npm"] --> D

    D --> F["Development Server"]
    F --> G["Browser"]

    D --> H["Production Build"]
    H --> I["Deployment"]
```

#### Basic Tool Verification

```powershell
node --version

npm --version

git --version

code --version
```

คำสั่งข้างต้นใช้ตรวจสอบความพร้อมของเครื่องมือบน Windows โดยผลจริงจะบันทึกเพิ่มเติมภายหลังจากดำเนินการทดลอง

### 1.20 Browser Security and Permissions

การเข้าถึงฮาร์ดแวร์จากเว็บเบราว์เซอร์ต้องพิจารณาความปลอดภัยและสิทธิ์ของผู้ใช้งาน

Web Serial และ Web Bluetooth มีข้อกำหนดด้าน Secure Context และการอนุญาตเข้าถึงอุปกรณ์

| Security Consideration | Description |
|---|---|
| Secure Context | ใช้ HTTPS หรือสภาพแวดล้อมที่เบราว์เซอร์ยอมรับว่าเชื่อถือได้ เช่น localhost |
| User Permission | ผู้ใช้งานต้องอนุญาตการเข้าถึงอุปกรณ์ |
| User Activation | การขอเลือกอุปกรณ์ต้องเริ่มจากการกระทำของผู้ใช้ตามข้อกำหนด API |
| Device Selection | เลือกอุปกรณ์เป้าหมายก่อนเชื่อมต่อ |
| Data Validation | ตรวจสอบข้อมูลที่รับจากอุปกรณ์ |
| Error Handling | จัดการกรณีการเชื่อมต่อล้มเหลว |
| Disconnect | ปิดการเชื่อมต่อเมื่อไม่ใช้งาน |
| Browser Compatibility | ตรวจสอบการรองรับ API ก่อนเรียกใช้ |

```mermaid
flowchart TD
    A["User clicks Connect"]
    A --> B{"API supported?"}

    B -->|No| C["Display unsupported message"]

    B -->|Yes| D["Request device access"]
    D --> E{"Permission granted?"}

    E -->|No| F["Remain disconnected"]
    E -->|Yes| G["Establish connection"]

    G --> H{"Connection successful?"}

    H -->|Yes| I["Enable communication"]
    H -->|No| J["Display error"]
```

ไม่ควรเปิดใช้งานการควบคุมอุปกรณ์จริงก่อนที่ Application จะตรวจสอบความพร้อมของการเชื่อมต่อและเงื่อนไขการทำงานที่จำเป็น

### 1.21 Example: Basic Device Monitor and Control

ตัวอย่างต่อไปนี้เป็น Web Application สำหรับทดลองแนวคิด Monitoring, Control และ State Management โดยใช้ข้อมูลจำลอง

โปรแกรมประกอบด้วย HTML, CSS และ JavaScript ภายในไฟล์เดียว จึงสามารถทดลองได้โดยไม่ต้องติดตั้ง Node.js หรือเชื่อมต่อฮาร์ดแวร์จริง

#### Source Code: index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width,
                   initial-scale=1.0">

    <title>ND02 Device Dashboard</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background: #0f172a;
            color: #f8fafc;
            padding: 24px;
        }

        main {
            max-width: 640px;
            margin: auto;
        }

        .card {
            background: #1e293b;
            border-radius: 16px;
            padding: 24px;
            margin-bottom: 16px;
        }

        .value {
            font-size: 40px;
            font-weight: bold;
            color: #38bdf8;
        }

        button {
            padding: 12px 20px;
            border: none;
            border-radius: 8px;
            background: #2563eb;
            color: white;
            cursor: pointer;
            margin: 4px;
        }

        .led {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background: #475569;
            margin: 20px auto;
        }

        .led.on {
            background: #22c55e;
            box-shadow: 0 0 30px #22c55e;
        }

        pre {
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }

        small {
            color: #94a3b8;
        }
    </style>
</head>

<body>

<main>

    <h1>ND02 Device Dashboard</h1>

    <p>Simulation Mode - No Hardware Connected</p>

    <section class="card">

        <h2>Temperature</h2>

        <div class="value">
            <span id="temperature">28.5</span> °C
        </div>

        <input
            id="temperatureInput"
            type="range"
            min="0"
            max="60"
            step="0.5"
            value="28.5"
            aria-label="Simulated temperature">

        <p id="temperatureStatus">NORMAL</p>

        <small>
            Adjust the slider to simulate sensor data.
        </small>

    </section>

    <section class="card">

        <h2>LED Control</h2>

        <div id="led" class="led"></div>

        <p>
            Simulated state:
            <strong id="ledStatus">OFF</strong>
        </p>

        <button id="onButton">
            LED ON
        </button>

        <button id="offButton">
            LED OFF
        </button>

    </section>

    <section class="card">

        <h2>Device State JSON</h2>

        <pre id="jsonOutput"></pre>

    </section>

</main>

<script>
    const deviceState = {
        mode: "simulation",
        temperature: 28.5,
        led: false
    };

    const temperatureInput =
        document.getElementById(
            "temperatureInput"
        );

    function render() {
        document.getElementById(
            "temperature"
        ).textContent =
            deviceState.temperature.toFixed(1);

        document.getElementById(
            "temperatureStatus"
        ).textContent =
            deviceState.temperature > 35
            ? "HIGH TEMPERATURE"
            : "NORMAL";

        document.getElementById(
            "led"
        ).classList.toggle(
            "on",
            deviceState.led
        );

        document.getElementById(
            "ledStatus"
        ).textContent =
            deviceState.led ? "ON" : "OFF";

        document.getElementById(
            "jsonOutput"
        ).textContent =
            JSON.stringify(
                deviceState,
                null,
                2
            );
    }

    temperatureInput.addEventListener(
        "input",
        function () {
            deviceState.temperature =
                Number(this.value);

            render();
        }
    );

    document.getElementById(
        "onButton"
    ).addEventListener(
        "click",
        function () {
            deviceState.led = true;

            render();
        }
    );

    document.getElementById(
        "offButton"
    ).addEventListener(
        "click",
        function () {
            deviceState.led = false;

            render();
        }
    );

    render();
</script>

</body>
</html>
```

#### Program Architecture

```mermaid
flowchart TD
    A["Temperature Slider"]
    B["LED ON Button"]
    C["LED OFF Button"]

    A --> D["Event Listener"]
    B --> D
    C --> D

    D --> E["Device State Object"]

    E --> F["Temperature Display"]
    E --> G["LED Indicator"]
    E --> H["JSON Output"]
```

#### Program Components

| Component | Function |
|---|---|
| Temperature Slider | จำลองค่าอุณหภูมิ |
| Temperature Display | แสดงค่าปัจจุบัน |
| Threshold | ตรวจสอบอุณหภูมิสูงกว่า 35 °C |
| LED ON Button | เปลี่ยนสถานะ LED จำลองเป็น true |
| LED OFF Button | เปลี่ยนสถานะ LED จำลองเป็น false |
| LED Indicator | แสดงสถานะ LED |
| Device State | เก็บสถานะของระบบ |
| JSON Output | แสดงข้อมูลในรูปแบบ JSON |

โปรแกรมนี้เป็นตัวอย่างเสริมที่พัฒนาขึ้นเพื่อศึกษาหลักการของ Web Application ไม่ใช่ Workshop ต้นฉบับของผู้สอน และยังไม่มีการเชื่อมต่อ Web Serial, Web Bluetooth หรือฮาร์ดแวร์จริง

### 1.22 Proposed Laboratory: Device Dashboard Simulation

#### Objective

ศึกษาแนวคิด Monitoring, Control, Application State และ JSON ผ่าน Web Application แบบจำลอง

#### Experimental Procedure

1. สร้างไฟล์ index.html
2. นำ Source Code จากหัวข้อ 1.21 ไปบันทึก
3. เปิดไฟล์ด้วย Google Chrome
4. ทดลองปรับ Temperature Slider
5. ทดลองกด LED ON
6. ทดลองกด LED OFF
7. ตรวจสอบข้อมูล JSON
8. เปรียบเทียบผลที่เกิดขึ้นกับเงื่อนไขของโปรแกรม

#### Expected Results

| Test | Input | Expected Result |
|---|---|---|
| T01 | Open application | Temperature = 28.5 °C |
| T02 | Set temperature = 25 | Status = NORMAL |
| T03 | Set temperature = 35 | Status = NORMAL |
| T04 | Set temperature = 40 | Status = HIGH TEMPERATURE |
| T05 | Click LED ON | LED indicator turns green |
| T06 | Click LED OFF | LED indicator turns gray |
| T07 | Change temperature | JSON temperature updated |
| T08 | Change LED state | JSON led value updated |

ค่าข้างต้นเป็นผลที่คาดหวังตามตรรกะของโปรแกรม ไม่ใช่ผลการทดลองจริง

### 1.23 Laboratory Record

#### Experiment 01: Basic Device Monitor and Control

##### Experimental Overview

การทดลองนี้มีวัตถุประสงค์เพื่อศึกษาการพัฒนา
Web Application สำหรับตรวจสอบข้อมูลและควบคุม
สถานะของอุปกรณ์แบบจำลอง โดยใช้ HTML, CSS
และ JavaScript

โปรแกรมสามารถจำลองค่าอุณหภูมิ ตรวจสอบเงื่อนไข
อุณหภูมิ ควบคุมสถานะ LED และแสดงข้อมูล
ในรูปแบบ JSON

การทดลองดำเนินการบนเครื่องคอมพิวเตอร์จริง
โดยใช้ข้อมูลจำลองภายใน Web Application
ยังไม่ได้เชื่อมต่อไมโครคอนโทรลเลอร์หรือเซนเซอร์จริง

##### Objectives

- ศึกษาการพัฒนา Web Application เบื้องต้น
- เข้าใจการทำงานของ HTML, CSS และ JavaScript
- ศึกษาการรับข้อมูลจาก User Interface
- เข้าใจหลักการ Event-Driven Programming
- ศึกษาการจัดการ Application State
- ทดลองตรวจสอบเงื่อนไขอุณหภูมิ
- ทดลองควบคุมสถานะ LED แบบจำลอง
- ศึกษาการแสดงข้อมูลในรูปแบบ JSON
- ตรวจสอบความสอดคล้องของข้อมูลกับ User Interface

##### Development Environment

| Component | Actual Result |
|---|---|
| Operating System | Windows |
| Source Code Editor | Visual Studio Code |
| Version Control | Git |
| Repository Management | GitHub Desktop |
| Repository | nd02-mini-project-01 |
| Programming Languages | HTML, CSS, JavaScript |
| Execution Platform | Local Web Browser |
| Application Mode | Simulation |
| Web Server | Not required |
| Node.js | Not required for this experiment |
| Hardware Connection | Not connected |
| Initial Repository Commit | Completed |
| Application Execution | PASS |

##### Project Structure

```text
nd02-mini-project-01/
├── .git/
├── .gitignore
├── .gitattributes
├── README.md
└── labs/
    └── week01/
        └── index.html
```

##### Source Code

Source Code ของโปรแกรมที่ใช้ในการทดลอง

[View Device Dashboard Source Code](labs/week01/index.html)

โปรแกรมประกอบด้วย HTML สำหรับกำหนดโครงสร้าง
CSS สำหรับกำหนดรูปแบบการแสดงผล และ JavaScript
สำหรับจัดการข้อมูลและพฤติกรรมของ Application

##### Experimental Configuration

| Parameter | Value |
|---|---|
| Initial Temperature | 28.5 °C |
| Minimum Temperature | 0 °C |
| Maximum Temperature | 60 °C |
| Slider Step | 0.5 °C |
| Temperature Threshold | 35 °C |
| Normal Condition | Temperature <= 35 °C |
| High Temperature Condition | Temperature > 35 °C |
| Initial LED State | OFF |
| LED ON State | true |
| LED OFF State | false |
| Data Representation | JSON |

##### Application Architecture

```mermaid
flowchart TD
    A["User Interface"]
    A --> B["Temperature Slider"]
    A --> C["LED ON Button"]
    A --> D["LED OFF Button"]

    B --> E["Event Listener"]
    C --> E
    D --> E

    E --> F["Device State Object"]

    F --> G["Temperature Condition"]
    F --> H["LED State"]
    F --> I["JSON.stringify"]

    G --> J["Temperature Display"]
    H --> K["LED Indicator"]
    I --> L["JSON Output"]
```

Application State ทำหน้าที่เป็นแหล่งข้อมูลกลาง
สำหรับจัดเก็บค่าอุณหภูมิและสถานะ LED

เมื่อผู้ใช้งานเปลี่ยนค่าผ่าน User Interface
โปรแกรมจะปรับปรุง Application State และเรียก
ฟังก์ชัน render() เพื่อแสดงข้อมูลล่าสุด

##### Experimental Procedure

1. เปิดโฟลเดอร์ Repository ของ ND02
2. สร้างโฟลเดอร์ labs/week01
3. สร้างไฟล์ index.html
4. เพิ่ม Source Code ของ Device Dashboard
5. เปิดโปรแกรมผ่านเว็บเบราว์เซอร์
6. ตรวจสอบค่าเริ่มต้นของอุณหภูมิ
7. ทดลองปรับค่าอุณหภูมิเป็น 25 °C
8. ทดลองปรับค่าอุณหภูมิเป็น 35 °C
9. ทดลองปรับค่าอุณหภูมิเป็น 40 °C
10. ทดลองกดปุ่ม LED ON
11. ทดลองกดปุ่ม LED OFF
12. ตรวจสอบการเปลี่ยนแปลงของข้อมูล JSON
13. บันทึกและวิเคราะห์ผลการทดลอง

คำสั่งสำหรับเปิดโปรแกรมบน Windows

```powershell
cd "D:\Project\nd02-mini-project-01"

Start-Process ".\labs\week01\index.html"
```

##### Actual Laboratory Results

| Test ID | Test Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| T01 | Initial application state | Temperature = 28.5 °C | Temperature = 28.5 °C | PASS |
| T02 | Set temperature to 25 °C | NORMAL | NORMAL | PASS |
| T03 | Set temperature to 35 °C | NORMAL | NORMAL | PASS |
| T04 | Set temperature to 40 °C | HIGH TEMPERATURE | HIGH TEMPERATURE | PASS |
| T05 | Click LED ON | Green indicator | Green indicator | PASS |
| T06 | Click LED OFF | Gray indicator | Gray indicator | PASS |
| T07 | Change temperature | JSON temperature updated | JSON temperature updated | PASS |
| T08 | Toggle LED ON/OFF | JSON led value updated | JSON led value updated | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Total Test Cases | 8 |
| Passed | 8 |
| Failed | 0 |
| Pending | 0 |
| Pass Rate | 100% |

อัตราการผ่านการทดสอบคำนวณจาก

$$
Pass\ Rate =
\frac{Passed\ Tests}{Total\ Tests}
\times 100
$$

$$
Pass\ Rate =
\frac{8}{8}
\times 100
= 100\%
$$

```mermaid
xychart-beta
    title "Device Dashboard Laboratory Results"
    x-axis ["Passed", "Failed", "Pending"]
    y-axis "Number of Tests" 0 --> 8
    bar [8, 0, 0]
```

ผลการทดสอบทั้ง 8 รายการผ่านตามเกณฑ์ที่กำหนด
คิดเป็นร้อยละ 100 ของกรณีทดสอบที่ดำเนินการ

ผลดังกล่าวเป็นผลการตรวจสอบเชิงฟังก์ชันโดยผู้ทดลอง
ไม่ใช่ผลการทดสอบอัตโนมัติหรือการวัดประสิทธิภาพระบบ

##### Temperature Monitoring Analysis

ผลการทดลองตรวจสอบการแสดงสถานะอุณหภูมิ

| Test | Temperature | Actual Status |
|---|---:|---|
| T01 | 28.5 °C | Initial temperature displayed |
| T02 | 25 °C | NORMAL |
| T03 | 35 °C | NORMAL |
| T04 | 40 °C | HIGH TEMPERATURE |

เงื่อนไขที่ใช้ตรวจสอบอุณหภูมิ

```javascript
deviceState.temperature > 35
    ? "HIGH TEMPERATURE"
    : "NORMAL";
```

```mermaid
flowchart TD
    A["Read temperature value"]
    A --> B{"Temperature > 35?"}

    B -->|Yes| C["HIGH TEMPERATURE"]
    B -->|No| D["NORMAL"]

    C --> E["Update UI"]
    D --> E
```

ผลการทดลองแสดงให้เห็นว่าโปรแกรมสามารถตรวจสอบ
เงื่อนไขอุณหภูมิได้ถูกต้องตามที่กำหนด

กรณีอุณหภูมิเท่ากับ 35 °C มีความสำคัญ
เนื่องจากเป็นค่าที่อยู่ตรงขอบเขตของเงื่อนไข

โปรแกรมใช้เครื่องหมายมากกว่า (>)
จึงแสดงสถานะ NORMAL เมื่ออุณหภูมิเท่ากับ 35 °C
และแสดง HIGH TEMPERATURE เมื่ออุณหภูมิ
มากกว่า 35 °C

การทดลองครั้งนี้จึงช่วยให้เข้าใจหลักการ
Boundary Value Testing เบื้องต้น

##### LED Control Analysis

| Test | User Action | Actual LED Indicator | Status |
|---|---|---|---|
| T05 | Click LED ON | Green | PASS |
| T06 | Click LED OFF | Gray | PASS |

เมื่อผู้ใช้งานกดปุ่ม LED ON โปรแกรมกำหนด
สถานะของตัวแปร led ให้เป็น true

```javascript
deviceState.led = true;
render();
```

เมื่อผู้ใช้งานกดปุ่ม LED OFF โปรแกรมกำหนด
สถานะของตัวแปร led ให้เป็น false

```javascript
deviceState.led = false;
render();
```

ฟังก์ชัน render() ทำหน้าที่ปรับปรุงรูปแบบ
การแสดงผล LED ให้สอดคล้องกับสถานะของตัวแปร

```javascript
document.getElementById("led")
    .classList.toggle(
        "on",
        deviceState.led
    );
```

```mermaid
stateDiagram-v2
    [*] --> OFF

    OFF --> ON: Click LED ON
    ON --> OFF: Click LED OFF

    ON --> ON: Click LED ON
    OFF --> OFF: Click LED OFF
```

ผลการทดลองยืนยันว่าการควบคุม LED แบบจำลอง
สามารถทำงานได้ตามสถานะที่กำหนดในโปรแกรม

##### JSON Data Synchronization

โปรแกรมใช้ Object สำหรับจัดเก็บสถานะของอุปกรณ์

```javascript
const deviceState = {
    mode: "simulation",
    temperature: 28.5,
    led: false
};
```

เมื่อผู้ใช้งานเปลี่ยนค่าอุณหภูมิหรือสถานะ LED
โปรแกรมจะปรับปรุงข้อมูลใน deviceState
และแปลงข้อมูลเป็น JSON

```javascript
JSON.stringify(
    deviceState,
    null,
    2
);
```

ตัวอย่างข้อมูล JSON ตามโครงสร้างของโปรแกรม
เมื่อกำหนดอุณหภูมิเป็น 40 °C และเปิด LED

```json
{
    "mode": "simulation",
    "temperature": 40,
    "led": true
}
```

ตัวอย่างเมื่อปิด LED โดยอุณหภูมิยังคงเดิม

```json
{
    "mode": "simulation",
    "temperature": 40,
    "led": false
}
```

JSON ทั้งสองชุดเป็นตัวอย่างตามตรรกะของโปรแกรม
เพื่อประกอบการอธิบาย ไม่ใช่ข้อความที่คัดลอก
โดยตรงจากผลการทดลอง

ผลการทดสอบจริงของ T07 และ T08 ยืนยันว่า
ค่าอุณหภูมิและสถานะ LED ใน JSON สามารถ
เปลี่ยนแปลงตามการโต้ตอบของผู้ใช้งานได้ถูกต้อง

```mermaid
sequenceDiagram
    participant U as User
    participant E as Event Listener
    participant S as Device State
    participant R as Render Function
    participant J as JSON Output

    U->>E: Change temperature or LED
    E->>S: Update state
    E->>R: Call render
    R->>S: Read current state
    S-->>R: Return current values
    R->>R: Update UI
    R->>J: Update JSON
    J-->>U: Display current data
```

##### Functional Verification

| Function | Verification Result |
|---|---|
| Application Initialization | PASS |
| User Input Processing | PASS |
| Temperature Monitoring | PASS |
| Threshold Checking | PASS |
| Boundary Value Checking | PASS |
| LED Control | PASS |
| Application State Management | PASS |
| JSON Synchronization | PASS |

##### Discussion

ผลการทดลองแสดงให้เห็นว่า Web Application
ที่พัฒนาด้วย HTML, CSS และ JavaScript
สามารถใช้เป็นพื้นฐานสำหรับสร้างระบบตรวจสอบ
และควบคุมอุปกรณ์ได้

การใช้ Object เป็นแหล่งข้อมูลกลางสำหรับ
จัดเก็บสถานะของระบบ ช่วยให้สามารถปรับปรุง
ข้อมูลและแสดงผลบน User Interface ได้อย่างสอดคล้องกัน

การใช้ Event Listener ทำให้โปรแกรมสามารถ
ตอบสนองต่อการเปลี่ยนแปลงของผู้ใช้งาน
โดยไม่จำเป็นต้องตรวจสอบข้อมูลผ่านลูปตลอดเวลา

การทดสอบค่าอุณหภูมิที่ 25 °C, 35 °C
และ 40 °C ทำให้เห็นความสำคัญของการตรวจสอบ
เงื่อนไขและค่าที่อยู่ตรงขอบเขตของเงื่อนไข

ผลการทดลองยังช่วยให้เข้าใจการใช้ JSON
สำหรับแสดงข้อมูลในรูปแบบที่สามารถนำไปใช้
แลกเปลี่ยนข้อมูลระหว่างระบบได้ในอนาคต

องค์ความรู้ดังกล่าวเป็นพื้นฐานสำหรับการพัฒนา
Monitor and Control Application ที่จะเชื่อมต่อ
กับไมโครคอนโทรลเลอร์ผ่าน Web Serial
และ Web Bluetooth ในบทเรียนถัดไป

##### Limitations of the Experiment

การทดลองครั้งนี้มีขอบเขตและข้อจำกัดดังนี้

- ใช้ข้อมูลอุณหภูมิที่สร้างจาก Slider
- ใช้ LED แบบจำลองบนหน้าเว็บ
- ยังไม่ได้เชื่อมต่อ ESP32-S3
- ยังไม่ได้อ่านข้อมูลจากเซนเซอร์จริง
- ยังไม่ได้ใช้ Web Serial API
- ยังไม่ได้ใช้ Web Bluetooth API
- ยังไม่ได้ทดสอบความเร็วในการสื่อสารข้อมูล
- ยังไม่ได้วัด Response Time
- ยังไม่ได้ทดสอบความเข้ากันได้ของหลายเบราว์เซอร์
- ผลการทดสอบร้อยละ 100 ครอบคลุมเฉพาะ 8 กรณีที่กำหนด

ดังนั้น ผลการทดลองยืนยันความถูกต้องของ
การทำงานเบื้องต้นของ Web Application
แต่ยังไม่สามารถยืนยันการสื่อสารกับฮาร์ดแวร์จริงได้

##### Application to Teaching and Learning

กิจกรรม Device Dashboard สามารถนำไปใช้เป็น
กิจกรรมพื้นฐานสำหรับนักศึกษาด้านอิเล็กทรอนิกส์
และเมคาทรอนิกส์ ก่อนเริ่มเรียนรู้การเชื่อมต่อ
เว็บแอปพลิเคชันกับไมโครคอนโทรลเลอร์จริง

| Learning Activity | Expected Learning Outcome |
|---|---|
| Create HTML interface | เข้าใจโครงสร้างหน้าเว็บ |
| Apply CSS styling | เข้าใจการออกแบบส่วนติดต่อผู้ใช้ |
| Adjust temperature slider | เข้าใจการรับข้อมูลจาก User Input |
| Define threshold | เข้าใจการตรวจสอบเงื่อนไข |
| Control virtual LED | เข้าใจ Event-Driven Programming |
| Update device state | เข้าใจการจัดการสถานะ |
| Display JSON | เข้าใจรูปแบบข้อมูล |
| Execute functional tests | เข้าใจการตรวจสอบการทำงานของโปรแกรม |

สามารถออกแบบกิจกรรมต่อยอดให้นักศึกษาเพิ่ม
ตัวแปรความชื้น ความเร็วรอบมอเตอร์ และจำนวนชิ้นงาน
พร้อมกำหนดเงื่อนไขการทำงานของอุปกรณ์จำลอง

```mermaid
flowchart TD
    A["Basic Device Dashboard"]
    A --> B["Simulated Temperature"]
    A --> C["Virtual LED"]
    B --> D["Application State"]
    C --> D
    D --> E["JSON Data"]
    E --> F["Web Serial or Web Bluetooth"]
    F --> G["Physical Microcontroller"]
    G --> H["Sensors and Actuators"]
    H --> I["Integrated Monitor and Control App"]
```

แผนภาพแสดงแนวทางต่อยอดสำหรับกิจกรรมในอนาคต
โดยส่วนของ Hardware Communication
ยังไม่ได้ดำเนินการในการทดลองครั้งนี้

##### Learning Reflection

จากการทดลองสร้าง Device Dashboard
ทำให้เข้าใจการทำงานร่วมกันของ HTML, CSS
และ JavaScript ได้ชัดเจนขึ้น

HTML ใช้กำหนดองค์ประกอบของหน้าเว็บ
CSS ใช้กำหนดรูปแบบการแสดงผล
ส่วน JavaScript ใช้รับเหตุการณ์จากผู้ใช้งาน
ประมวลผล และปรับปรุงสถานะของระบบ

การกำหนด Application State เป็นแหล่งข้อมูลกลาง
ช่วยให้การแสดงผลอุณหภูมิ สถานะ LED และ JSON
สามารถเปลี่ยนแปลงตามข้อมูลชุดเดียวกันได้

การทดลองตรวจสอบเงื่อนไขอุณหภูมิ
ยังทำให้เข้าใจความสำคัญของการกำหนดขอบเขต
และการออกแบบกรณีทดสอบให้ครอบคลุม
ค่าที่อยู่ตรงจุดเปลี่ยนของเงื่อนไข

องค์ความรู้ที่ได้รับสามารถใช้เป็นพื้นฐาน
สำหรับพัฒนา Web Application ที่รับข้อมูล
จากเซนเซอร์และส่งคำสั่งควบคุมอุปกรณ์จริง
ผ่าน Web Serial และ Web Bluetooth ต่อไป

##### Laboratory Conclusion

การพัฒนาและทดลอง Basic Device Monitor
and Control Application บนเครื่องคอมพิวเตอร์จริง
ดำเนินการสำเร็จ

ผลการทดสอบผ่านครบทั้ง 8 รายการ
คิดเป็นร้อยละ 100 ของกรณีทดสอบที่กำหนด

โปรแกรมสามารถแสดงข้อมูลอุณหภูมิ
ตรวจสอบเงื่อนไข ควบคุม LED แบบจำลอง
และปรับปรุงข้อมูล JSON ได้ถูกต้อง

การทดลองนี้เป็นพื้นฐานสำหรับการศึกษา
Browser Hardware APIs และการพัฒนา
Monitor and Control Application
ในบทเรียนถัดไป

**Laboratory Result: PASS (8/8)**

**Hardware Integration: Not Tested**

**Experiment Type: Software Simulation**


### 1.24 Application to IoT Systems

Web Application สามารถใช้เป็นส่วนหนึ่งของระบบ Internet of Things สำหรับแสดงข้อมูลและควบคุมอุปกรณ์

ตัวอย่างสถาปัตยกรรมระบบ IoT ที่ใช้ MQTT

```mermaid
flowchart LR
    A["Sensors"]
    A --> B["ESP32"]
    B <-->|MQTT| C["MQTT Broker"]
    C <-->|MQTT over WebSocket| D["Web Dashboard"]
    D <--> E["User"]
    B --> F["Actuators"]
```

| Component | Responsibility |
|---|---|
| Sensor | ตรวจวัดข้อมูล |
| ESP32 | ประมวลผลข้อมูลและควบคุมอุปกรณ์ |
| MQTT Broker | จัดการการรับส่งข้อความ |
| Web Dashboard | แสดงข้อมูลและรับคำสั่ง |
| Actuator | ดำเนินการตามคำสั่งควบคุม |

ตัวอย่างนี้เป็นแนวทางต่อยอดเพิ่มเติมจาก Browser Hardware APIs ไปสู่ Network-Based Applications ไม่ใช่การทดลอง MQTT ที่ยืนยันผลแล้วใน Week 01

### 1.25 Application to Digital Twin

Digital Twin สามารถนำ Web Application มาใช้เป็นส่วนแสดงผลและจัดการสถานะของระบบจริง

ตัวอย่างพื้นฐานคือการแสดงสถานะ Switch และ LED บนหน้าเว็บให้สอดคล้องกับอุปกรณ์จริง

```mermaid
flowchart LR
    subgraph P["Physical System"]
        A["Physical Switch"]
        B["ESP32"]
        C["Physical LED"]

        A --> B
        B --> C
    end

    subgraph D["Digital System"]
        E["Virtual Switch"]
        F["Web Application"]
        G["Virtual LED"]

        E --> F
        F --> G
    end

    B -->|Telemetry and state| F
    F -->|Control command| B
```

องค์ประกอบสำคัญในการออกแบบ ได้แก่

- การเชื่อมต่ออุปกรณ์
- การรับข้อมูลสถานะจริง
- การส่งคำสั่งควบคุม
- การยืนยันผลการดำเนินการ
- การจัดการสถานะเมื่อการเชื่อมต่อขาดหาย
- การตรวจสอบความสอดคล้องระหว่างระบบจริงกับระบบดิจิทัล

แบบจำลอง LED ที่ยังไม่เชื่อมต่อกับฮาร์ดแวร์ควรเรียกว่า Simulation ไม่ควรสรุปว่าเป็น Digital Twin ที่เชื่อมโยงกับอุปกรณ์จริงแล้ว

### 1.26 Application to Teaching and Learning

องค์ความรู้ด้าน Application Development สามารถนำไปประยุกต์ใช้ในการจัดการเรียนการสอนด้านอิเล็กทรอนิกส์ เมคาทรอนิกส์ ระบบอัตโนมัติ IoT และเทคโนโลยีการศึกษา

| Learning Activity | Learning Outcome |
|---|---|
| Build Web Dashboard | เข้าใจ HTML, CSS และ JavaScript |
| Simulate Sensor Data | เข้าใจการแสดงผลข้อมูล |
| Virtual LED Control | เข้าใจ Event และ State Management |
| JSON Data Experiment | เข้าใจรูปแบบการแลกเปลี่ยนข้อมูล |
| Web Serial Laboratory | เข้าใจการสื่อสารผ่าน Serial Port |
| Web Bluetooth Laboratory | เข้าใจการเชื่อมต่อ BLE |
| Digital Twin Project | เข้าใจความสัมพันธ์ระหว่างระบบจริงและดิจิทัล |
| GitHub Portfolio | ฝึกการบันทึกและนำเสนอผลงาน |

#### Proposed Learning Process

```mermaid
flowchart TD
    A["Study basic concepts"]
    A --> B["Create web interface"]
    B --> C["Simulate device data"]
    C --> D["Understand data communication"]
    D --> E["Connect real hardware"]
    E --> F["Test system behavior"]
    F --> G["Analyze problems"]
    G --> H["Develop mini-project"]
    H --> I["Document and reflect"]
```

แนวทางนี้เปิดโอกาสให้นักศึกษาเรียนรู้การพัฒนาระบบเป็นลำดับ จากการสร้างเว็บที่ใช้ข้อมูลจำลองไปสู่การเชื่อมต่อฮาร์ดแวร์จริง

### 1.27 Proposed Student Projects

| Project | Main Components |
|---|---|
| Smart LED Dashboard | Switch, LED, Web Application |
| Temperature Monitoring | Temperature Sensor, ESP32, Dashboard |
| Virtual MCU Laboratory | Virtual Board, Code Editor, Simulation |
| Robot Control Dashboard | Robot, Motor Status, Control Panel |
| Smart Conveyor Dashboard | Sensors, Motor, Production Counter |
| Digital Twin Learning System | Physical Device, Virtual Model, State Synchronization |

โครงการเหล่านี้เป็นข้อเสนอสำหรับนำองค์ความรู้จาก ND01 และ ND02 มาบูรณาการเป็นกิจกรรมการเรียนรู้ ยังไม่ได้ทดลองหรือประเมินผลกับนักศึกษาจริงในรายงานนี้

### 1.28 Learning Reflection

การศึกษาเบื้องต้นใน Week 01 ทำให้เห็นความสัมพันธ์ระหว่างการพัฒนา Firmware และการพัฒนา Application สำหรับระบบสมองกลฝังตัว

Firmware มีหน้าที่ประมวลผลข้อมูลและควบคุมฮาร์ดแวร์ ขณะที่ Application ช่วยให้ผู้ใช้งานสามารถตรวจสอบสถานะ รับข้อมูล และส่งคำสั่งผ่านส่วนติดต่อผู้ใช้ได้

Browser Hardware APIs เป็นแนวทางสำคัญสำหรับพัฒนาเว็บที่สามารถสื่อสารกับอุปกรณ์ได้โดยตรงในสภาพแวดล้อมที่รองรับ

การศึกษา HTML, CSS, JavaScript และ TypeScript เป็นพื้นฐานสำหรับการพัฒนา Application ที่สามารถจัดการข้อมูลและแสดงสถานะของอุปกรณ์ได้อย่างเป็นระบบ

องค์ความรู้ในส่วนนี้สามารถนำไปเชื่อมโยงกับการพัฒนาสื่อจำลองไมโครคอนโทรลเลอร์ ห้องปฏิบัติการเสมือน ระบบ IoT และ Digital Twin สำหรับการจัดการเรียนการสอนด้านอิเล็กทรอนิกส์และเมคาทรอนิกส์

ประเด็นที่จะศึกษาและทดลองเพิ่มเติมในสัปดาห์ถัดไป ได้แก่ การใช้งาน Web Serial, Web Bluetooth การจัดการ Protocol และการสร้าง Monitor and Control Application ที่เชื่อมต่ออุปกรณ์จริง

### 1.29 Conclusion

Week 01 เป็นการเตรียมพื้นฐานสำหรับการศึกษา Application Development ที่เชื่อมโยง Web Application กับระบบสมองกลฝังตัว

องค์ความรู้สำคัญประกอบด้วย Web Technologies, Browser Hardware APIs, Application Architecture, Data Communication, State Management และ Development Tools

การพัฒนา Application ที่สามารถสื่อสารกับฮาร์ดแวร์ต้องพิจารณาความถูกต้องของข้อมูล ความพร้อมของการเชื่อมต่อ สิทธิ์การเข้าถึงอุปกรณ์ และการจัดการสถานะระหว่างระบบ

เนื้อหาในสัปดาห์นี้เป็นพื้นฐานสำหรับศึกษาการเข้าถึงฮาร์ดแวร์ผ่าน Web Serial และ Web Bluetooth รวมถึงการพัฒนาโปรแกรมด้วย TypeScript และ Vite ในสัปดาห์ถัดไป

### 1.30 References

#### Course Materials

1. [ND02 - Application Developers](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/README.md)

2. [ND02 Week 01 - Introduction](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week01/README.md)

3. [ND02 Week 01 - Canva Presentation](https://canva.link/10fpkgi2j1lzde3)

   ลิงก์สไลด์จากเอกสารผู้สอน โดยยังไม่สามารถตรวจสอบเนื้อหาภายในสไลด์ได้ครบถ้วน

4. [ND02 Week 02 - Hardware Access from the Browser](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week02)

5. [ND02 Week 06 - Mini-Project #1](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week06/README.md)

#### Supplementary Technical References

6. [MDN - Web Serial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API)

7. [MDN - Web Bluetooth API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API)

8. [MDN - HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)

9. [MDN - CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)

10. [MDN - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

11. [MDN - JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON)

12. [TypeScript Documentation](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)

13. [Node.js Documentation](https://nodejs.org/docs/latest/api/)

14. [Vite - Getting Started](https://vite.dev/guide/)

15. [GitHub Desktop Documentation](https://docs.github.com/en/desktop)

16. [ND01 Mini-Project #1 - Previous Learning Portfolio](https://github.com/Thawach/nd01-mini-project-01)

---

## Week 02

### Hardware Access from the Browser

เนื้อหาจะเพิ่มเติมจากบทเรียนทั้ง 11 บท
ในเอกสาร Week 02 ของผู้สอน

---

## Week 03

### Browser Apps that Reach Hardware

เนื้อหาจะเพิ่มเติมจากการศึกษาและทดลอง
ตามชุดฝึกปฏิบัติ Week 03

---

## Week 04

### The Real Board

เนื้อหาจะเพิ่มเติมจากการศึกษาเอกสารฉบับร่าง
และผลการทดลองกับฮาร์ดแวร์จริง หากได้ดำเนินการ

---

## Week 05

### Learning Summary

รอตรวจสอบเอกสารและขอบเขตเนื้อหาเพิ่มเติม

---

## Conclusion

รอสังเคราะห์องค์ความรู้จาก Week 01–05

---

## Overall Learning Reflection

รอบันทึกการสะท้อนคิดและผลการเรียนรู้

---

## Application to Teaching and Learning

รอสรุปแนวทางประยุกต์ใช้องค์ความรู้
ในการจัดการเรียนการสอนด้านอิเล็กทรอนิกส์
เมคาทรอนิกส์ ระบบอัตโนมัติ IoT
และเทคโนโลยีการศึกษา

---

## References

- [ND02 — Application Developers](https://github.com/drsanti/kmutt-nd69/tree/main/nd2)

- [ND02 — Week 01](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week01)

- [ND02 — Week 02](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week02)

- [ND02 — Week 03](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week03)

- [ND02 — Week 04](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week04)

- [ND02 — Week 06: Mini-Project #1](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week06)

---

ND02 Application Developers

Mini-Project #1 — Learning Portfolio
  