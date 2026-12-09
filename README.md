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
| Week 02 | Hardware Access from the Browser | Completed — Defined Tests PASS (12/12), BLE Picker Pending |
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

### 2.1 Introduction

การพัฒนา Software สำหรับระบบสมองกลฝังตัว
จำเป็นต้องเข้าใจความสัมพันธ์ระหว่างโปรแกรม
กับอุปกรณ์ที่ทำงานในโลกกายภาพ

เว็บแอปพลิเคชันสามารถใช้เป็นเครื่องมือสำหรับ
ตรวจสอบข้อมูลจากเซนเซอร์ แสดงสถานะอุปกรณ์
และส่งคำสั่งควบคุมไปยังไมโครคอนโทรลเลอร์
ผ่าน Browser Hardware APIs

เนื้อหา Week 02 อ้างอิงจากเอกสารของผู้สอน
จำนวน 11 บท โดยแบ่งออกเป็นสองกลุ่ม ได้แก่

- ช่องทางการเชื่อมต่อฮาร์ดแวร์
- การออกแบบ Application ที่สื่อสารกับ Device

ตัวอย่างโปรแกรมและกิจกรรมทดลองเพิ่มเติม
ในรายงานนี้จัดทำขึ้นเพื่อเสริมความเข้าใจ
โดยแยกจาก Source Code ต้นฉบับของผู้สอน
และแยกผลที่คาดหวังออกจากผลทดลองจริง

### 2.2 Learning Objectives

- อธิบายความสำคัญของ Hardware Access ได้
- เข้าใจหลักการ Sense, Decide and Act
- อธิบายข้อจำกัดด้านความปลอดภัยของ Browser
- เข้าใจการสื่อสารผ่าน Web Serial
- เข้าใจการสื่อสารผ่าน Web Bluetooth
- เปรียบเทียบ Serial, BLE และ Wi-Fi
- ออกแบบการแบ่งหน้าที่ระหว่าง Device และ Application
- เข้าใจ Telemetry, Command และ Event
- เข้าใจ Device Shadow และ Transport Abstraction
- อธิบายสถาปัตยกรรม Gateway และ Central Service
- สามารถเตรียม Node.js, Vite และ TypeScript
- ออกแบบ Monitor and Control Application เบื้องต้น

### 2.3 Learning Roadmap

| Lesson | Topic | Learning Focus |
|---|---|---|
| 01 | Why Hardware Access | Physical World Integration |
| 02 | Browser Hardware APIs | Security and Permissions |
| 03 | Web Serial Concept | Byte Stream and Protocol |
| 04 | Web Serial in the Wild | Real Device Applications |
| 05 | Web Bluetooth Concept | BLE and GATT |
| 06 | Choosing the Channel | Serial, BLE and Wi-Fi |
| 07 | Cooperation Design | Telemetry, Command and Event |
| 08 | App Anatomy | Application Architecture |
| 09 | Beyond One Device | Gateway and Central Services |
| 10 | First App | LED Color and Audio Level |
| 11 | Toolchain Setup | Node.js, Vite+ and TypeScript |

```mermaid
flowchart TD
    A["Hardware Access from Browser"]

    A --> B["Communication Channels"]
    A --> C["Application Design"]

    B --> D["Web Serial"]
    B --> E["Web Bluetooth"]
    B --> F["Wi-Fi"]

    C --> G["Cooperation Design"]
    C --> H["Monitor and Control Architecture"]
    C --> I["Gateway and Central Service"]

    D --> J["Device Communication"]
    E --> J
    F --> J

    G --> K["Application Development"]
    H --> K
    I --> K

    J --> L["Integrated System"]
    K --> L

    L --> M["Node.js, TypeScript and Vite"]
```

---

### 2.4 Lesson 01: Why Hardware Access Matters

#### 2.4.1 Software and the Physical World

ผู้สอนเสนอให้ Software Developer พัฒนาทักษะ
ในการเชื่อมต่อโปรแกรมกับอุปกรณ์จริง
ควบคู่กับทักษะการเขียนโปรแกรมทั่วไป

การทำงานกับระบบกายภาพต้องพิจารณา
ข้อจำกัดด้านฮาร์ดแวร์ พลังงาน สัญญาณรบกวน
ระยะเวลาตอบสนอง และความผิดพลาดที่อาจเกิดขึ้น
ระหว่างการทำงาน

#### 2.4.2 Sense, Decide and Act

ระบบควบคุมสามารถอธิบายด้วยกระบวนการ
Sense, Decide และ Act

| Process | Description | Example |
|---|---|---|
| Sense | รับข้อมูลจากสภาพแวดล้อม | อ่านอุณหภูมิ |
| Decide | ประมวลผลและตัดสินใจ | ตรวจสอบค่า Threshold |
| Act | ควบคุมอุปกรณ์ | เปิดพัดลม |

```mermaid
flowchart LR
    A["Physical Environment"]
    A --> B["Sense: Sensor"]
    B --> C["Decide: Software"]
    C --> D["Act: Actuator"]
    D --> A
```

ตัวอย่างเสริมสำหรับการเรียนรู้

ระบบควบคุมพัดลมตามอุณหภูมิ

```typescript
function shouldTurnOnFan(
    temperature: number
): boolean {
    return temperature > 35;
}

const temperature = 40;

console.log(
    shouldTurnOnFan(temperature)
);
```

Expected output:

```text
true
```

ตัวอย่างนี้แสดงเฉพาะกระบวนการ Decide
ยังไม่ได้อ่านเซนเซอร์หรือควบคุมพัดลมจริง

#### 2.4.3 Application Areas

| Application | Sense | Decide | Act |
|---|---|---|---|
| Smart Home | Temperature | Threshold | Fan |
| Robotics | Distance | Obstacle detection | Motor |
| Smart Factory | Object detection | Sorting logic | Conveyor |
| Edge AI | Image or sound | AI inference | Control output |
| Digital Twin | Device telemetry | State processing | Remote command |

การเชื่อมโยง Software กับ Hardware
ช่วยให้สามารถพัฒนาระบบที่รับข้อมูล
และสร้างผลต่อสภาพแวดล้อมจริงได้

Source:

[Lesson 01 - Why Hardware Access](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/01-why-hardware-access.md)

---

### 2.5 Lesson 02: Browser Hardware APIs

#### 2.5.1 Browser Sandbox

เว็บเบราว์เซอร์จำกัดการเข้าถึงทรัพยากร
ของเครื่องผู้ใช้งานเพื่อรักษาความปลอดภัย

Browser Hardware APIs เป็นช่องทางที่กำหนดไว้
สำหรับให้เว็บเข้าถึงอุปกรณ์บางประเภท
ภายใต้ข้อกำหนดด้านสิทธิ์และความปลอดภัย

#### 2.5.2 Available Hardware APIs

| API | Device or Capability |
|---|---|
| Web Serial | Serial communication |
| Web Bluetooth | Bluetooth Low Energy |
| WebUSB | Compatible USB devices |
| WebHID | Human Interface Devices |
| Web MIDI | Musical instruments |
| Gamepad API | Game controllers |
| MediaDevices | Camera and microphone |
| Web Audio | Audio processing |

การรองรับ API แตกต่างกันตามเบราว์เซอร์
ระบบปฏิบัติการ และประเภทอุปกรณ์

ในการทดลองนี้เลือกใช้ Google Chrome บน Windows
และตรวจสอบ API Support ก่อนใช้งานจริง

#### 2.5.3 Security Requirements

หลักการด้านความปลอดภัยที่สำคัญ
สำหรับ Web Serial และ Web Bluetooth ได้แก่

| Requirement | Description |
|---|---|
| Secure Context | HTTPS หรือ localhost |
| User Activation | ขอเลือกอุปกรณ์จากการกระทำของผู้ใช้ |
| Device Picker | Browser แสดงอุปกรณ์ให้ผู้ใช้เลือก |
| Permission | ผู้ใช้อนุญาตการเข้าถึง |
| Revocation | ผู้ใช้สามารถถอนสิทธิ์ได้ |
| Error Handling | Application ต้องจัดการกรณีเชื่อมต่อล้มเหลว |

```mermaid
sequenceDiagram
    participant U as User
    participant A as Web Application
    participant B as Browser
    participant D as Device

    U->>A: Click Connect
    A->>B: Request device
    B->>U: Show device picker
    U->>B: Select and grant access
    B-->>A: Return permitted device
    A->>D: Establish connection
```

การได้รับสิทธิ์เลือกอุปกรณ์ยังไม่หมายความว่า
Application เชื่อมต่อหรือสื่อสารสำเร็จแล้ว

#### 2.5.4 Browser Capability Detection

ตัวอย่างเสริมสำหรับตรวจสอบ API ที่ Browser เปิดให้ใช้

```javascript
console.table({
    secureContext: window.isSecureContext,
    webSerial: "serial" in navigator,
    webBluetooth: "bluetooth" in navigator,
    webUSB: "usb" in navigator,
    webHID: "hid" in navigator
});
```

ผล true หมายถึงตรวจพบความสามารถหรือ
Interface ของ API ในสภาพแวดล้อมปัจจุบัน

ยังไม่ได้ยืนยันว่ามีอุปกรณ์ที่รองรับ
ผู้ใช้งานอนุญาตแล้ว หรือสามารถรับส่งข้อมูลได้

Source:

[Lesson 02 - Browser Hardware APIs](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/02-browser-hardware-apis.md)

---

### 2.6 Lesson 03: Web Serial Concept

#### 2.6.1 Serial Communication

Serial Communication เป็นการส่งข้อมูล
ในรูปแบบลำดับของ Byte ระหว่างอุปกรณ์

Serial Interface ที่รองรับ Full Duplex
สามารถรับและส่งข้อมูลพร้อมกันได้

Web Serial API ช่วยให้เว็บเบราว์เซอร์
เข้าถึง Serial Port ที่ระบบปฏิบัติการเปิดให้ใช้งาน

```mermaid
flowchart LR
    A["Web Application"]
    A <-->|Web Serial API| B["Browser"]
    B <-->|OS Serial Port| C["USB Serial Interface"]
    C <-->|Byte Stream| D["Microcontroller"]
```

#### 2.6.2 Serial Configuration

| Parameter | Example | Description |
|---|---|---|
| Baud Rate | 115200 | อัตราสัญลักษณ์ต่อวินาที |
| Data Bits | 8 | จำนวนบิตข้อมูล |
| Parity | None | รูปแบบตรวจสอบ Parity |
| Stop Bits | 1 | จำนวน Stop Bit |
| Flow Control | None | การควบคุมการไหลของข้อมูล |

ตัวเลขในตารางเป็นตัวอย่างการตั้งค่า UART แบบ 8N1
ไม่ใช่ค่าที่ตรวจสอบแล้วจาก Firmware ของผู้สอน

การตั้งค่าต้องตรงกับอุปกรณ์ที่นำมาใช้งาน

#### 2.6.3 Web Serial Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Disconnected

    Disconnected --> Requesting: User clicks
    Requesting --> Opening: Port selected
    Requesting --> Disconnected: Cancelled

    Opening --> Connected: Open success
    Opening --> Error: Open failed

    Connected --> Closing: Disconnect
    Connected --> Error: Device removed

    Closing --> Disconnected
    Error --> Disconnected: Cleanup
```

| Step | Operation |
|---|---|
| Request | ขอเลือก Serial Port |
| Open | เปิด Port และกำหนด Configuration |
| Read | รับข้อมูลจาก ReadableStream |
| Write | ส่งข้อมูลผ่าน WritableStream |
| Close | คืน Stream Lock และปิด Port |

Serial Port โดยทั่วไปไม่สามารถเปิดใช้งาน
พร้อมกันจากหลายโปรแกรมได้

จึงควรปิด Arduino Serial Monitor,
PuTTY หรือโปรแกรมที่ใช้ Port เดียวกัน
ก่อนเริ่มการทดลอง Web Serial

#### 2.6.4 Byte Stream and Message Framing

ประเด็นสำคัญคือข้อมูลจาก Serial Stream
อาจถูกแบ่งออกเป็นหลาย Chunk

หนึ่ง Chunk อาจมีข้อมูลเพียงบางส่วน
หรือประกอบด้วยหลาย Message

ตัวอย่างสมมติของ Line-Based Protocol

| Received Chunk | Content |
|---|---|
| Chunk 1 | `{"temp":` |
| Chunk 2 | `28.5}` ตามด้วย newline |
| Complete Message | `{"temp":28.5}` |

```mermaid
flowchart LR
    A["Incoming Bytes"]
    A --> B["Chunk 1"]
    A --> C["Chunk 2"]
    A --> D["Chunk 3"]

    B --> E["Receive Buffer"]
    C --> E
    D --> E

    E --> F["Message Framing"]
    F --> G["Complete Message"]
    G --> H["Decode and Validate"]
```

#### 2.6.5 Example of Line-Based Framing

ตัวอย่างเพิ่มเติมสำหรับ Protocol ที่ใช้ newline
เป็นตัวกำหนดจุดสิ้นสุดของข้อความ

```typescript
let buffer = "";

function receiveChunk(
    chunk: string
): string[] {
    buffer += chunk;

    const lines = buffer.split("\n");

    buffer = lines.pop() ?? "";

    return lines.map(
        line => line.trimEnd()
    );
}

console.log(
    receiveChunk('{"temp":')
);

console.log(
    receiveChunk('28.5}\n')
);
```

Expected output:

```text
[]
['{"temp":28.5}']
```

ตัวอย่างนี้แสดงหลักการประกอบข้อความจาก Chunk
สำหรับ Text Protocol เท่านั้น

บอร์ดตามเอกสารของผู้สอนใช้ Framed Binary Protocol
จึงไม่สามารถนำตัวอย่าง JSON Line Parser นี้
ไปใช้แทน Protocol ของบอร์ดได้โดยตรง

ในระบบจริงควรกำหนดขนาด Buffer สูงสุด
ตรวจสอบความถูกต้องของข้อมูล
และจัดการข้อความที่เสียหายด้วย

#### 2.6.6 Protocol Responsibilities

| Responsibility | Purpose |
|---|---|
| Framing | ระบุขอบเขต Message |
| Message Type | ระบุชนิดข้อมูล |
| Error Detection | ตรวจสอบความเสียหาย |
| Acknowledgement | ยืนยันการรับหรือดำเนินคำสั่ง |
| Timeout | จัดการกรณีไม่ได้รับการตอบกลับ |

Source:

[Lesson 03 - Web Serial Concept](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/03-web-serial-concept.md)

---

### 2.7 Lesson 04: Web Serial in the Wild

Serial Communication สามารถพบได้
ในเครื่องมือวัด อุปกรณ์สมองกลฝังตัว
เครื่องจักร หุ่นยนต์ และระบบอุตสาหกรรม

#### 2.7.1 Examples of Real Applications

| Device | Protocol or Interface | Application |
|---|---|---|
| ESP32 | UART / USB Serial | Debug and telemetry |
| GPS Receiver | NMEA | Position data |
| Laboratory Instrument | SCPI where supported | Measurement and configuration |
| 3D Printer | G-code | Machine control |
| PLC | Modbus RTU where supported | Industrial communication |
| Network Equipment | Serial console | Maintenance |
| Barcode Reader | Serial interface | Product identification |
| Flight Controller | Device-specific protocol | Configuration |

Protocol ที่ใช้จริงขึ้นอยู่กับรุ่นอุปกรณ์
และข้อกำหนดของผู้ผลิต

SCPI สามารถใช้งานผ่าน Interface อื่น
นอกเหนือจาก Serial ได้เช่นกัน

#### 2.7.2 Browser-Based Configuration

Web Serial สามารถใช้พัฒนาเครื่องมือ
สำหรับตั้งค่าอุปกรณ์ ตรวจสอบข้อมูล
และอ่าน Diagnostic Log ผ่านเบราว์เซอร์

```mermaid
flowchart TD
    A["Technician"]
    A --> B["Browser Diagnostic Application"]
    B --> C["Web Serial"]
    C --> D["Physical Device"]

    D --> E["Device Log"]
    E --> B

    B --> F["Display and Analysis"]
    F --> A
```

#### 2.7.3 Application to PLC and Automation

ตัวอย่างเชิงแนวคิดของระบบตรวจสอบ PLC

```mermaid
flowchart LR
    A["Sensors"]
    A --> B["PLC"]
    B --> C["Industrial Communication Interface"]
    C <--> D["Compatible Serial Adapter"]
    D <--> E["Web Application"]
    E --> F["Dashboard"]
```

การเชื่อมต่อ PLC ต้องเลือก Interface
และระดับสัญญาณไฟฟ้าให้เหมาะสม

ตัวอย่างเช่น RS-232, RS-485 และ UART ระดับ TTL
มีคุณสมบัติทางไฟฟ้าแตกต่างกัน
ไม่ควรนำมาต่อเข้าด้วยกันโดยตรง

ระบบควบคุมเครื่องจักรจริงต้องพิจารณา
มาตรการความปลอดภัยแยกจาก Dashboard

Source:

[Lesson 04 - Web Serial in the Wild](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/04-web-serial-in-the-wild.md)

---

### 2.8 Lesson 05: Web Bluetooth Concept

#### 2.8.1 Bluetooth Low Energy

Web Bluetooth ใช้สำหรับสื่อสารกับอุปกรณ์
Bluetooth Low Energy ผ่าน GATT

ไม่ใช่ API สำหรับเชื่อมต่อ Bluetooth Classic
หรือรับ Audio Profile ของหูฟังโดยตรง

| Comparison | Bluetooth Classic | BLE |
|---|---|---|
| Typical Use | Audio and legacy data | Sensor and control data |
| Power Consumption | Generally higher | Designed for low power |
| Communication Model | Profile dependent | GATT among common models |
| Web Bluetooth | Not supported directly | Supported on compatible platforms |

#### 2.8.2 GATT Architecture

GATT ย่อมาจาก Generic Attribute Profile

ข้อมูลของอุปกรณ์ถูกจัดโครงสร้าง
เป็น Service และ Characteristic

```mermaid
flowchart TD
    A["BLE Device"]

    A --> B["Battery Service"]
    A --> C["Custom Device Service"]

    B --> D["Battery Level"]

    C --> E["LED Color"]
    C --> F["Audio Level"]
    C --> G["Device Status"]

    D --> H["Read or Notify"]
    E --> I["Write"]
    F --> J["Notify"]
    G --> K["Read or Notify"]
```

Custom Device Service ในแผนภาพ
เป็นตัวอย่างการออกแบบ ไม่ใช่ Service UUID
ที่ยืนยันจาก Firmware ของผู้สอน

#### 2.8.3 GATT Operations

| Operation | Direction | Purpose |
|---|---|---|
| Read | Device to App | อ่านค่าปัจจุบัน |
| Write | App to Device | ส่งข้อมูลหรือคำสั่ง |
| Notify | Device to App | รับข้อมูลเมื่ออุปกรณ์ส่งมา |
| Indicate | Device to App | ส่งข้อมูลแบบมีการยืนยันระดับ GATT |

#### 2.8.4 BLE Connection Lifecycle

```mermaid
sequenceDiagram
    participant U as User
    participant A as Application
    participant B as Browser
    participant D as BLE Device

    U->>A: Connect
    A->>B: requestDevice
    B-->>A: Selected device

    A->>D: GATT Connect
    A->>D: Discover Service
    A->>D: Discover Characteristic
    A->>D: Start Notifications

    D-->>A: Telemetry
    D-->>A: Telemetry

    U->>A: Disconnect
    A->>D: Disconnect
```

#### 2.8.5 Example: Reading Battery Level

ตัวอย่างเสริมสำหรับอุปกรณ์ BLE
ที่รองรับ Standard Battery Service

```javascript
async function readBatteryLevel() {
    if (!("bluetooth" in navigator)) {
        throw new Error("Web Bluetooth unavailable");
    }

    const device =
        await navigator.bluetooth.requestDevice({
            filters: [
                {
                    services: ["battery_service"]
                }
            ]
        });

    try {
        const server =
            await device.gatt.connect();

        const service =
            await server.getPrimaryService(
                "battery_service"
            );

        const characteristic =
            await service.getCharacteristic(
                "battery_level"
            );

        const value =
            await characteristic.readValue();

        return value.getUint8(0);

    } finally {
        if (device.gatt?.connected) {
            device.gatt.disconnect();
        }
    }
}
```

ฟังก์ชันนี้ต้องเรียกจากการกดปุ่มของผู้ใช้งาน

จะใช้งานได้เมื่อ Browser และอุปกรณ์
รองรับ API และ Battery Service ดังกล่าว

ยังไม่ได้ทดสอบกับ BLE Device จริงในรายงานนี้

#### 2.8.6 BLE Limitations

- การส่งข้อมูลมีข้อจำกัดด้าน Throughput
- ข้อมูลแต่ละครั้งมีขนาดตามข้อกำหนด GATT และ MTU
- สัญญาณได้รับผลกระทบจากระยะและสิ่งกีดขวาง
- การส่งข้อมูลถี่ส่งผลต่อการใช้พลังงาน
- Application ต้องจัดการกรณี Device Disconnect

การส่งค่า Audio Level ที่ประมวลผลแล้ว
แตกต่างจากการส่งสัญญาณเสียงดิบแบบต่อเนื่อง

Source:

[Lesson 05 - Web Bluetooth Concept](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/05-web-bluetooth-concept.md)

---

### 2.9 Lesson 06: Choosing the Communication Channel

#### 2.9.1 Serial versus BLE versus Wi-Fi

| Feature | Serial | BLE | Wi-Fi |
|---|---|---|---|
| Connection | Wired or virtual serial | Short-range wireless | IP network |
| Typical Topology | Point-to-point | Local GATT connection | Network |
| Bandwidth | Depends on interface | Suitable for small payloads | Generally higher |
| Power | Device dependent | Designed for low power | Generally higher |
| Infrastructure | Cable / adapter | BLE radio | Network or access point |
| Remote Access | Not directly | Not directly | Possible through network |
| Application | Debug and configuration | Wearable and sensor | IoT and remote monitoring |

ค่าด้านระยะทาง อัตราการรับส่งข้อมูล
และการใช้พลังงานขึ้นอยู่กับอุปกรณ์
และสภาพแวดล้อมจริง

#### 2.9.2 Selection Guide

```mermaid
flowchart TD
    A["Communication Requirement"]

    A --> B{"Remote or multi-user access?"}

    B -->|Yes| C["Wi-Fi and Network Service"]
    B -->|No| D{"Reliable wired access?"}

    D -->|Yes| E["Serial"]
    D -->|No| F{"Small data and low power?"}

    F -->|Yes| G["BLE"]
    F -->|No| H["Reassess system requirements"]
```

#### 2.9.3 Examples

| Scenario | Proposed Channel | Reason |
|---|---|---|
| Firmware Debugging | Serial | Local troubleshooting |
| Machine Configuration | Serial | Direct service connection |
| Wearable Sensor | BLE | Low power |
| Mobile Sensor | BLE | Wireless local access |
| Factory Dashboard | Wi-Fi | Network integration |
| Multiple Sensor Nodes | Wi-Fi | Centralized monitoring |

Browser สามารถสื่อสารกับ Device บนเครือข่าย
ผ่าน HTTP หรือ WebSocket ได้เมื่อ Device
มีบริการและการตั้งค่าความปลอดภัยที่รองรับ

ต่างจาก Web Serial ที่เปิด Serial Port
ผ่าน Interface ที่ Browser จัดเตรียมให้

Source:

[Lesson 06 - Choosing the Channel](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/06-choosing-the-channel.md)

---

### 2.10 Lesson 07: Cooperation Design

#### 2.10.1 Capability-Based Design

การออกแบบ Application ควรเริ่มจาก
การพิจารณาความสามารถที่ Device เปิดให้ใช้งาน

ตัวอย่าง Capability ได้แก่

| Capability | Example |
|---|---|
| Sensor | Temperature, Motion, Audio Level |
| Actuator | LED, Buzzer, Motor |
| Device State | Battery, Connection, LED Color |
| Event | Button Press, Touch, Fault |

#### 2.10.2 Telemetry, Command and Event

| Message Type | Direction | Example |
|---|---|---|
| Telemetry | Device to App | Audio level |
| Command | App to Device | Set LED color |
| Event | Device to App | Button pressed |

```mermaid
flowchart LR
    A["Device"]
    B["Application"]

    A -->|Telemetry| B
    A -->|Event| B
    B -->|Command| A
```

Telemetry ใช้รายงานค่าที่ตรวจวัดหรือสถานะ
ตามช่วงเวลาหรือเมื่อข้อมูลเปลี่ยนแปลง

Event ใช้รายงานเหตุการณ์ที่เกิดขึ้น
ในช่วงเวลาใดเวลาหนึ่ง

Command ใช้ระบุสิ่งที่ Application
ต้องการให้ Device ดำเนินการ

#### 2.10.3 Example Message Design

ตัวอย่างเสริมของโครงสร้างข้อมูลระดับ Application

Telemetry:

```json
{
    "type": "telemetry",
    "audioLevel": 65,
    "battery": 85
}
```

Command:

```json
{
    "type": "command",
    "action": "setLEDColor",
    "color": "#00ff00"
}
```

Event:

```json
{
    "type": "event",
    "name": "buttonPressed"
}
```

ข้อความ JSON เหล่านี้เป็นตัวอย่างเชิงแนวคิด
ไม่ใช่รูปแบบข้อมูลบนสายของบอร์ดผู้สอน

#### 2.10.4 Polling versus Event-Driven

Polling เป็นการให้ Application ขอข้อมูล
จากอุปกรณ์ตามช่วงเวลาที่กำหนด

Event-Driven เป็นการรับข้อมูลเมื่อ Device
ส่งข้อมูลหรือแจ้งเหตุการณ์เข้ามา

```mermaid
sequenceDiagram
    participant A as Application
    participant D as Device

    Note over A,D: Polling

    A->>D: Request value
    D-->>A: Value
    A->>D: Request value
    D-->>A: Value

    Note over A,D: Event-driven

    A->>D: Subscribe
    D-->>A: New telemetry
    D-->>A: Device event
```

Event-Driven สามารถลดการส่งคำขอที่ไม่จำเป็น
เมื่อ Device รองรับกลไกดังกล่าว

#### 2.10.5 Division of Responsibilities

| Task | Device | Application / Service |
|---|---|---|
| Read hardware sensors | Yes | Receive data |
| Time-critical control | Yes | Send setpoint |
| Immediate safety handling | Local design | Monitoring |
| Data visualization | Optional | Yes |
| Long-term history | Limited | Yes |
| Complex analytics | Where appropriate | Yes |
| User interaction | Limited UI | Yes |

Device ควรสามารถจัดการหน้าที่สำคัญของตนเองได้
แม้ Application จะไม่สามารถเชื่อมต่อได้

#### 2.10.6 Resource Management

| Resource | Design Consideration |
|---|---|
| Memory | จำกัดขนาด Message และ Buffer |
| Bandwidth | เลือกอัตราการส่งข้อมูลที่เหมาะสม |
| Power | ลดการสื่อสารที่ไม่จำเป็น |
| Compute | แบ่งงานตามความสามารถของแต่ละฝั่ง |

ตัวอย่างอัตราการส่งข้อมูลที่เสนอเพื่อการเรียนรู้

| Telemetry | Proposed Interval |
|---|---:|
| Battery Level | 10 seconds |
| Temperature | 1 second |
| Audio Level | 100 milliseconds |
| Touch Event | On occurrence |

ค่าที่กำหนดเป็นตัวอย่างสำหรับการออกแบบ
ยังไม่ได้วัดจากอุปกรณ์จริง

Source:

[Lesson 07 - Cooperation Design](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/07-cooperation-design.md)

---

### 2.11 Device Shadow and State Synchronization

Device Shadow คือข้อมูลที่ Application
เก็บไว้เพื่อแสดงสถานะของ Device
ตามข้อมูลล่าสุดที่ได้รับการยืนยัน

สถานะใน Application ไม่จำเป็นต้องตรงกับ
สถานะจริงเสมอไป โดยเฉพาะเมื่อการเชื่อมต่อขาดหาย

```mermaid
sequenceDiagram
    participant A as Application
    participant D as Device

    D-->>A: LED state = OFF

    A->>D: Set LED ON
    D->>D: Apply command
    D-->>A: Confirm LED ON

    Note over A,D: Connection lost

    Note over A: Mark state as stale

    A->>D: Reconnect
    A->>D: Request current state
    D-->>A: Current LED state
```

ตัวอย่างเสริมของ TypeScript Interface

```typescript
interface DeviceShadow {
    connected: boolean;
    stale: boolean;
    ledColor: string | null;
    audioLevel: number | null;
}

const shadow: DeviceShadow = {
    connected: false,
    stale: true,
    ledColor: null,
    audioLevel: null
};
```

| Connection State | Data Interpretation |
|---|---|
| Connected | ใช้ข้อมูลล่าสุดที่ได้รับ |
| Disconnected | ระบุข้อมูลเดิมว่า Stale |
| Reconnecting | รอตรวจสอบข้อมูลใหม่ |
| No initial data | Unknown |

Application ไม่ควรแสดงว่าคำสั่งสำเร็จ
เพียงเพราะส่งข้อมูลออกไปได้

ต้องพิจารณาข้อมูลตอบกลับหรือ Telemetry
ตาม Protocol ที่ Device รองรับ

---

### 2.12 Lesson 08: Anatomy of Monitor and Control App

#### 2.12.1 Application Components

องค์ประกอบหลักตามแนวทางของผู้สอน ได้แก่

- Transport
- Connection Manager
- Telemetry Binding
- Command Dispatcher

องค์ประกอบเหล่านี้ทำงานร่วมกับ UI
และ Application State

```mermaid
flowchart TD
    A["User Interface and App State"]

    A <--> B["Telemetry Binding"]
    A <--> C["Command Dispatcher"]

    B <--> D["Connection Manager"]
    C <--> D

    D <--> E["Transport"]

    E <--> F["Physical Device"]
```

#### 2.12.2 Responsibilities

| Component | Responsibility |
|---|---|
| Transport | รับส่งข้อมูลผ่านช่องทางที่เลือก |
| Connection Manager | จัดการการเชื่อมต่อและการหลุด |
| Telemetry Binding | แปลงข้อมูลที่ได้รับเป็น Application State |
| Command Dispatcher | จัดการคำสั่ง ลำดับ และ Timeout |
| UI | แสดงสถานะและรับคำสั่งผู้ใช้ |
| Device Shadow | เก็บสถานะล่าสุดของ Device |

#### 2.12.3 Connection Management

```mermaid
stateDiagram-v2
    [*] --> Disconnected

    Disconnected --> Connecting
    Connecting --> Connected
    Connecting --> Error

    Connected --> Disconnected
    Connected --> Reconnecting: Connection lost

    Reconnecting --> Connected: Reconnect success
    Reconnecting --> Disconnected: Reconnect cancelled

    Error --> Disconnected
```

เมื่อเชื่อมต่อใหม่ควรตรวจสอบสถานะ Device
อีกครั้งก่อนแสดงข้อมูลเดิมว่าเป็นข้อมูลปัจจุบัน

#### 2.12.4 Transport Abstraction

Transport Abstraction ช่วยแยก Application Logic
ออกจากรายละเอียดของช่องทางสื่อสาร

```mermaid
flowchart TD
    A["Monitor and Control UI"]
    A --> B["Application Logic"]
    B --> C["Transport Interface"]

    C --> D["Serial Transport"]
    C --> E["BLE Transport"]
    C --> F["Network Transport"]
    C --> G["Mock Transport"]

    D --> H["Physical Device"]
    E --> H
    F --> H
    G --> I["Simulated Device"]
```

ตัวอย่างเสริมของ Interface

```typescript
interface Telemetry {
    ledColor: string;
    audioLevel: number;
}

interface DeviceCommand {
    action: "setLEDColor";
    color: string;
}

interface Transport {
    connect(): Promise<void>;

    disconnect(): Promise<void>;

    send(
        command: DeviceCommand
    ): Promise<void>;

    subscribe(
        handler: (data: Telemetry) => void
    ): () => void;
}
```

ตัวอย่างนี้เป็นข้อเสนอเชิงสถาปัตยกรรม
ไม่ใช่ Interface ของ SDK ผู้สอน

แต่ละ Transport ต้อง Implement
การรับส่งข้อมูลตาม Protocol ที่รองรับจริง

#### 2.12.5 Local State versus Device Shadow

| State Type | Example |
|---|---|
| Local State | Theme, UI selection, chart filter |
| Requested State | สี LED ที่ผู้ใช้ต้องการส่ง |
| Device Shadow | สี LED ที่อุปกรณ์ยืนยัน |
| Connection State | Connected or disconnected |

การแยก Requested State ออกจาก Device Shadow
ช่วยป้องกันการแสดงสถานะที่ยังไม่ได้รับการยืนยัน

Source:

[Lesson 08 - App Anatomy](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/08-app-anatomy.md)

---

### 2.13 Lesson 09: Beyond One Device

#### 2.13.1 Point-to-Point Architecture

การเชื่อมต่อแบบตรงระหว่าง Application
กับ Device เหมาะสำหรับการทดลอง
และงานที่มีผู้ใช้เพียงรายเดียว

```mermaid
flowchart LR
    A["Web Application"]
    A <--> B["Serial or BLE"]
    B <--> C["Device"]
```

ข้อจำกัดของสถาปัตยกรรมแบบตรง
ในการใช้งานทั่วไป ได้แก่ การแบ่งปันข้อมูล
ให้หลาย Application และการจัดเก็บข้อมูลต่อเนื่อง
เมื่อผู้ใช้งานปิดเว็บ

#### 2.13.2 Gateway Architecture

Gateway หรือ Central Service
ทำหน้าที่รับข้อมูลจาก Device
และกระจายข้อมูลให้ Application หลายตัว

```mermaid
flowchart TD
    A["Device 01"]
    B["Device 02"]
    C["Device 03"]

    A <--> D["Gateway"]
    B <--> D
    C <--> D

    D <--> E["Database"]
    D <--> F["Web Application"]
    D <--> G["Mobile Application"]
    D <--> H["Analytics Service"]
```

#### 2.13.3 Gateway Responsibilities

| Responsibility | Description |
|---|---|
| Connection Ownership | จัดการการเชื่อมต่อ Device |
| Fan-out | กระจายข้อมูลให้ผู้รับหลายราย |
| Protocol Bridge | แปลงรูปแบบการสื่อสาร |
| History | จัดเก็บข้อมูลต่อเนื่อง |
| Access Control | ตรวจสอบสิทธิ์การดูและควบคุม |
| Remote Access | เปิดช่องทางผ่านเครือข่าย |

#### 2.13.4 MQTT-Based Architecture

ตัวอย่างเพิ่มเติมของระบบ IoT ที่ใช้ MQTT

```mermaid
flowchart LR
    A["ESP32 Sensor Node"]
    B["ESP32 Controller"]

    A <-->|MQTT| C["MQTT Broker"]
    B <-->|MQTT| C

    C <-->|WebSocket| D["Web Dashboard"]
    C --> E["Data Collection Service"]
    E --> F["Database"]
```

MQTT Broker ทำหน้าที่จัดการการส่งข้อความ
แบบ Publish และ Subscribe

หากต้องการจัดเก็บประวัติข้อมูลระยะยาว
ควรเพิ่ม Data Collection Service และ Database
ตามความเหมาะสม

#### 2.13.5 Advantages and Limitations

| Advantages | Limitations |
|---|---|
| Multiple viewers | Additional infrastructure |
| Centralized data | Additional maintenance |
| Remote access | Network dependency |
| Historical records | Storage requirements |
| Access control | Security configuration |
| Device abstraction | Additional latency |

การมี Gateway เพิ่มขึ้นทำให้ต้องพิจารณา
ความพร้อมใช้งานและความปลอดภัยของบริการกลาง

Source:

[Lesson 09 - Beyond One Device](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/09-beyond-one-device.md)

---

### 2.14 Lesson 10: First App - LED and Audio Level

#### 2.14.1 Application Concept

บทเรียนนี้เสนอแนวคิด Application
ที่สามารถส่งคำสั่งเปลี่ยนสี LED
และรับข้อมูลระดับเสียงจาก Device

Application จึงมีการสื่อสารสองทิศทาง

| Feature | Direction |
|---|---|
| LED Color Control | Application to Device |
| Audio Level Monitoring | Device to Application |

```mermaid
flowchart TD
    A["User Interface"]

    A --> B["LED Color Picker"]
    A --> C["Audio Level Meter"]
    A --> D["Connection Status"]

    B --> E["Command Dispatcher"]
    E --> F["Transport"]
    F --> G["Device LED"]

    H["Device Microphone"]
    H --> I["Device Audio Processing"]
    I --> F

    F --> J["Telemetry Binding"]
    J --> C
```

#### 2.14.2 LED Command Path

```mermaid
sequenceDiagram
    participant U as User
    participant A as Application
    participant T as Transport
    participant D as Device

    U->>A: Select color
    U->>A: Commit selection
    A->>T: Send LED command
    T->>D: Deliver command
    D->>D: Apply LED color
    D-->>T: State update if supported
    T-->>A: Update confirmed state
```

ควรจำกัดการส่งคำสั่งซ้ำ
โดยเฉพาะเมื่อใช้ Color Picker
ที่อาจสร้าง Input Event จำนวนมาก

#### 2.14.3 Audio Telemetry Path

Device ทำหน้าที่รับสัญญาณเสียง
และประมวลผลเป็นค่าระดับเสียง

Application รับค่าที่ประมวลผลแล้ว
เพื่อนำมาแสดงบน Audio Meter

```mermaid
flowchart LR
    A["Microphone"]
    A --> B["Audio Processing"]
    B --> C["Audio Level"]
    C --> D["Telemetry"]
    D --> E["Web Application"]
    E --> F["Level Meter"]
```

ระดับเสียงแบบ 0–100 ในตัวอย่าง
เป็นค่าที่ผ่านการ Normalize

ไม่ควรตีความว่าเป็นค่าเดซิเบล
หากไม่ได้กำหนด Reference และ Calibration

#### 2.14.4 Conceptual Application Interface

ตัวอย่าง Pseudo-API สำหรับอธิบายแนวคิด
โดยไม่ใช่ SDK จริง

```typescript
// Conceptual example only.
// This is not an executable device SDK.

device.command.send(
    "led.setColor",
    "#00ff00"
);

device.telemetry.subscribe(
    "audio.level",
    (level: number) => {
        console.log(level);
    }
);
```

ตามเอกสารผู้สอน ตัวอย่างลักษณะนี้
ใช้แสดงรูปแบบการเรียกใช้งานระดับ Application

ยังต้องมี Library และ Protocol Implementation
ที่ตรงกับ Device ก่อนนำไปเชื่อมต่อจริง

#### 2.14.5 Proposed Supplementary Laboratory

สำหรับการเตรียมความพร้อมก่อนใช้งานฮาร์ดแวร์
สามารถสร้าง Application แบบจำลองด้วย TypeScript

องค์ประกอบที่เสนอ ได้แก่

| Component | Function |
|---|---|
| Connect | โหลดสถานะของ Mock Device |
| Disconnect | ยุติการเชื่อมต่อจำลอง |
| Color Picker | เลือกสีที่ต้องการ |
| Apply Color | ส่งคำสั่งจำลอง |
| Confirmed LED | แสดงสีที่ Mock Device ยืนยัน |
| Audio Slider | จำลองค่าระดับเสียงจาก Device |
| Audio Meter | แสดง Telemetry |
| JSON Output | แสดง Device Shadow |
| API Support | ตรวจสอบ Browser Hardware APIs |

โปรแกรมนี้ใช้ฝึกการแบ่ง Command Path
ออกจาก Telemetry Path

ยังไม่ถือเป็นการควบคุม LED
หรืออ่านไมโครโฟนบน ESP32-S3 จริง

Source:

[Lesson 10 - First App LED and Audio](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/10-first-app-led-and-audio.md)

---

### 2.15 Lesson 11: Development Toolchain

#### 2.15.1 Node.js, npm, Vite and TypeScript

| Tool | Responsibility |
|---|---|
| Node.js | JavaScript Runtime for development tools |
| npm | Dependency and package management |
| Vite | Development server and production build |
| Vite+ | Integrated development toolchain |
| TypeScript | Static type checking |
| VS Code | Source code editing |
| Chrome | Browser execution and debugging |
| Git | Version control |

ผู้สอนกล่าวถึง Vite+ ซึ่งรวมเครื่องมือ
สำหรับพัฒนา Build และตรวจสอบโปรแกรม

คำสั่งสร้างโปรเจกต์ตัวอย่างในเอกสาร
ใช้ npm create vite@latest

ดังนั้นกิจกรรมเสริมครั้งนี้จะใช้
Vite และ Vanilla TypeScript ตามแนวทางดังกล่าว

ไม่ได้อ้างว่าได้ติดตั้งชุด Vite+ ทั้งระบบแล้ว

#### 2.15.2 Development Workflow

```mermaid
flowchart LR
    A["Source Code"]
    A --> B["Vite Dev Server"]
    B --> C["Browser"]
    C --> D["Manual Testing"]

    A --> E["Type Checking"]
    E --> F["Production Build"]
    F --> G["dist Directory"]
```

#### 2.15.3 Environment Verification

```powershell
node --version
npm --version
git --version
code --version
```

ผลการตรวจสอบเวอร์ชันจริง
จะบันทึกใน Laboratory Record

#### 2.15.4 Project Creation

ตัวอย่างคำสั่งสร้าง Vite Project
โดยเลือก Vanilla TypeScript

```powershell
npm create vite@latest monitor-control -- --template vanilla-ts

cd monitor-control

npm install

npm run dev
```

หลังเริ่ม Development Server
ให้เปิด Local URL ที่แสดงใน Terminal

#### 2.15.5 Development and Production Commands

| Command | Purpose |
|---|---|
| npm install | Install project dependencies |
| npm run dev | Start development server |
| npm run build | Build application |
| npm run preview | Preview production build |

ใน Template ที่กำหนด Build Script ให้เรียก
TypeScript Compiler ร่วมด้วย
คำสั่ง npm run build จะตรวจสอบ TypeScript
ก่อนเข้าสู่กระบวนการ Build

ควรตรวจสอบ Script จริงใน package.json

Source:

[Lesson 11 - Toolchain Setup](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/11-toolchain-setup.md)

---

### 2.16 TypeScript Fundamentals

#### 2.16.1 Basic Types

```typescript
let deviceName: string = "ESP32-S3";

let audioLevel: number = 65;

let connected: boolean = false;

let samples: number[] = [
    20, 35, 45, 65
];
```

| Type | Example |
|---|---|
| string | Device name |
| number | Audio level |
| boolean | Connection status |
| array | Historical samples |
| object | Device information |
| null | Unknown state |

#### 2.16.2 Interface

```typescript
interface Telemetry {
    audioLevel: number;
    ledColor: string;
}

const telemetry: Telemetry = {
    audioLevel: 65,
    ledColor: "#00ff00"
};
```

#### 2.16.3 Union Type

```typescript
type ConnectionState =
    | "disconnected"
    | "connecting"
    | "connected"
    | "error";

let connection: ConnectionState =
    "disconnected";
```

Union Type ช่วยจำกัดค่าที่อนุญาต
ให้เป็นไปตามสถานะที่ออกแบบไว้

#### 2.16.4 Async and Await

การเชื่อมต่อ Device และ Network
มักเป็นการทำงานแบบ Asynchronous

```typescript
async function getDeviceState() {
    const response =
        await fetch("./device.json");

    if (!response.ok) {
        throw new Error("Cannot load state");
    }

    return await response.json();
}
```

ตัวอย่างนี้ต้องมีไฟล์ device.json
ที่ Web Server สามารถให้บริการได้

#### 2.16.5 Runtime Validation

TypeScript ตรวจสอบชนิดข้อมูลระหว่างการพัฒนา
แต่ข้อมูลจากภายนอกต้องตรวจสอบขณะ Runtime

```typescript
function isAudioLevel(
    value: unknown
): value is number {
    return (
        typeof value === "number" &&
        Number.isFinite(value) &&
        value >= 0 &&
        value <= 100
    );
}

console.log(isAudioLevel(65));
console.log(isAudioLevel(120));
console.log(isAudioLevel("65"));
```

Expected output:

```text
true
false
false
```

---

### 2.17 DOM and Event-Driven Programming

DOM ย่อมาจาก Document Object Model

JavaScript และ TypeScript สามารถใช้ DOM
เพื่อเข้าถึงและปรับปรุงองค์ประกอบบนหน้าเว็บ

ตัวอย่าง HTML

```html
<button id="connectButton">
    Connect
</button>

<p id="status">
    Disconnected
</p>
```

ตัวอย่าง TypeScript

```typescript
const button =
    document.querySelector<HTMLButtonElement>(
        "#connectButton"
    );

const status =
    document.querySelector<HTMLElement>(
        "#status"
    );

button?.addEventListener(
    "click",
    () => {
        if (status) {
            status.textContent =
                "Connect requested";
        }
    }
);
```

```mermaid
flowchart LR
    A["User Action"]
    A --> B["DOM Event"]
    B --> C["Event Handler"]
    C --> D["Application Logic"]
    D --> E["State Update"]
    E --> F["UI Rendering"]
```

การใช้ Event Handler ช่วยให้ Application
ตอบสนองเมื่อเกิดเหตุการณ์ที่เกี่ยวข้อง

ข้อความ Connect requested หมายถึง
ผู้ใช้ขอเริ่มการเชื่อมต่อ
ไม่ได้ยืนยันว่าเชื่อมต่อ Device สำเร็จแล้ว

---

### 2.18 Browser Capability Verification

ก่อนเชื่อมต่ออุปกรณ์ควรตรวจสอบ
ความพร้อมของ Secure Context และ API

```javascript
const capabilities = {
    secureContext: window.isSecureContext,
    serial: "serial" in navigator,
    bluetooth: "bluetooth" in navigator,
    usb: "usb" in navigator,
    hid: "hid" in navigator
};

console.table(capabilities);
```

| Verification | Interpretation |
|---|---|
| Secure Context = true | Context ผ่านเงื่อนไขพื้นฐาน |
| Serial = true | ตรวจพบ Web Serial API |
| Bluetooth = true | ตรวจพบ Web Bluetooth API |
| API = false | ไม่สามารถใช้ API ใน Context นี้ |
| Device selected | ผู้ใช้เลือก Device สำเร็จ |
| Device connected | เชื่อมต่อและผ่านการตรวจสอบ |

ต้องแยก API Support, Permission,
Connection และ Data Communication
ออกจากกันในการรายงานผล

---

### 2.19 Application to Digital Twin

Application ที่สื่อสารกับอุปกรณ์จริง
สามารถใช้เป็นส่วนหนึ่งของ Digital Twin
สำหรับการตรวจสอบและควบคุมระบบ

```mermaid
flowchart LR
    subgraph P["Physical System"]
        A["Sensor"]
        B["ESP32-S3"]
        C["LED and Actuator"]

        A --> B
        B --> C
    end

    subgraph D["Digital System"]
        E["Transport"]
        F["Device Shadow"]
        G["Dashboard"]
        H["Control Panel"]

        E --> F
        F --> G
        H --> E
    end

    B -->|Telemetry| E
    E -->|Command| B
```

องค์ประกอบสำคัญในการออกแบบ ได้แก่

- การรับข้อมูลจาก Device จริง
- การตรวจสอบความถูกต้องของข้อมูล
- การจัดการสถานะล่าสุด
- การส่งคำสั่งควบคุม
- การยืนยันผลการดำเนินงาน
- การจัดการข้อมูล Stale
- การตรวจสอบการเชื่อมต่อ

การสร้างหน้าจอจำลองที่ยังไม่มีการเชื่อมโยง
กับอุปกรณ์จริงควรระบุว่าเป็น Simulation

---

### 2.20 Application to Teaching and Learning

องค์ความรู้จาก Week 02 สามารถนำไปใช้
ออกแบบกิจกรรมการเรียนรู้ด้านอิเล็กทรอนิกส์
เมคาทรอนิกส์ IoT และระบบอัตโนมัติ

| Learning Activity | Expected Learning Outcome |
|---|---|
| Browser API Detection | เข้าใจข้อจำกัดของ Browser |
| Serial Framing | เข้าใจการประกอบ Message |
| BLE GATT | เข้าใจโครงสร้างข้อมูล BLE |
| Channel Selection | เลือกช่องทางสื่อสารตามงาน |
| Mock Device | เข้าใจ Application Logic |
| Device Shadow | เข้าใจการจัดการสถานะ |
| Vite Laboratory | ใช้ Development Toolchain |
| Monitor and Control | ออกแบบระบบรับส่งข้อมูล |
| Gateway Design | เข้าใจระบบหลายอุปกรณ์ |

#### Proposed Learning Project

Smart Device Monitor and Control

ให้นักศึกษาออกแบบ Application
สำหรับตรวจสอบและควบคุมอุปกรณ์

ข้อกำหนดเบื้องต้นที่เสนอ

- แสดงสถานะการเชื่อมต่อ
- แสดงข้อมูลเซนเซอร์อย่างน้อยหนึ่งประเภท
- มีส่วนส่งคำสั่งควบคุมอุปกรณ์
- แสดงข้อมูลล่าสุดที่ได้รับการยืนยัน
- จัดการกรณีการเชื่อมต่อขาดหาย
- จัดเก็บและนำเสนอ Source Code ผ่าน GitHub

```mermaid
flowchart TD
    A["Analyze device capabilities"]
    A --> B["Choose communication channel"]
    B --> C["Design application architecture"]
    C --> D["Develop mock application"]
    D --> E["Test application functions"]
    E --> F["Integrate physical device"]
    F --> G["Test communication"]
    G --> H["Document and reflect"]
```

กิจกรรมดังกล่าวเป็นแนวทางเสนอสำหรับการสอน
ยังไม่ได้ทดลองใช้หรือประเมินผลกับนักศึกษาจริง

---

### 2.21 Week 02 Laboratory Plan

| Lab | Activity | Status |
|---|---|---|
| 02A | Verify development tools | PASS |
| 02B | Create Vite TypeScript project | PASS |
| 02C | Browser capability detection | PASS (5/5) |
| 02D | LED and audio level simulation | PASS |
| 02E | Serial port permission | PASS |
| 02E | BLE device picker | Pending |
| 02F | TypeScript type checking | PASS |
| 02F | Production build | PASS |
| 02F | Production preview | PASS |

**Defined Functional and Build Tests: PASS (12/12)**

รายละเอียดผลการทดลองจริงแสดงในหัวข้อ
2.22 Laboratory Record


#### Laboratory Project

Project name: monitor-control

Planned directory:

```text
nd02-mini-project-01/
├── README.md
└── labs/
    ├── week01/
    │   └── index.html
    └── week02/
        └── monitor-control/
            ├── index.html
            ├── package.json
            ├── package-lock.json
            ├── public/
            │   └── device.json
            └── src/
                ├── main.ts
                └── style.css
```

ไฟล์และโฟลเดอร์อื่นที่สร้างจาก Vite Template
อาจแตกต่างกันตามเวอร์ชันที่ติดตั้งจริง

Source Code และผลการทดลอง
จะเพิ่มเติมหลังจากสร้างโปรเจกต์แล้ว

---
### 2.22 Laboratory Record

#### 2.22.1 Experimental Overview

**Experiment:** Monitor and Control Application
with Vite and TypeScript

**Date:** 9 December 2026

**Project:** ND02 Mini-Project #1

**Experiment Type:** Software Simulation and
Browser Hardware API Permission Verification

การทดลองครั้งนี้มีวัตถุประสงค์เพื่อศึกษา
การพัฒนา Web Application สำหรับตรวจสอบข้อมูล
และควบคุมอุปกรณ์ โดยใช้ TypeScript และ Vite

โปรแกรมใช้ Mock Device เพื่อจำลองการทำงาน
ของอุปกรณ์ที่สามารถรับคำสั่งเปลี่ยนสี LED
และส่งข้อมูลระดับเสียงกลับมายัง Application

นอกจากนี้ยังทดลองตรวจสอบความสามารถของ
Browser Hardware APIs และขอสิทธิ์เข้าถึง
Serial Port ผ่าน Web Serial API

กิจกรรมนี้เป็นการทดลองเพิ่มเติมที่ออกแบบขึ้น
ให้สอดคล้องกับเนื้อหา Week 02 ของผู้สอน
ไม่ใช่ SDK หรือ Protocol ต้นฉบับของบอร์ด ES3C28P

#### 2.22.2 Experimental Objectives

- ตรวจสอบความพร้อมของ Development Environment
- สร้าง Web Application ด้วย Vite และ TypeScript
- ศึกษาการปรับปรุงหน้าเว็บระหว่างการพัฒนา
- ตรวจสอบความสามารถของ Browser Hardware APIs
- ศึกษาการจัดการ Connection State
- แยก Requested State และ Confirmed Device State
- ทดลองส่งคำสั่งควบคุม LED แบบจำลอง
- ทดลองแสดงข้อมูล Audio Level
- ศึกษาการจัดการ Device Shadow
- ทดลองจัดการสถานะเมื่อการเชื่อมต่อขาดหาย
- ตรวจสอบชนิดข้อมูลด้วย TypeScript
- สร้างและทดลอง Production Application

#### 2.22.3 Development Environment

| Component | Actual Version / Result |
|---|---|
| Operating System | Windows |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Git | 2.55.0.windows.3 |
| Visual Studio Code | 1.149.0 (x64) |
| Python | 3.11.9 |
| TypeScript | 7.0.2 |
| Vite | 8.4.2 |
| Project | monitor-control@0.0.0 |
| Project Template | Vanilla TypeScript |
| Version Control | Git and GitHub Desktop |
| Development Environment | PASS |

ตรวจสอบเครื่องมือด้วยคำสั่ง

```powershell
node --version
npm --version
git --version
code --version
py -3.11 --version
```

ผลการตรวจสอบจริง

```text
Node.js: v26.13.0
npm: 11.6.4
Git: 2.55.0.windows.3
VS Code: 1.149.0 (x64)
Python: 3.11.9
```

ตรวจสอบตำแหน่งเครื่องมือด้วยคำสั่ง

```powershell
where.exe node
where.exe npm
```

พบ Node.js ทั้งจากการติดตั้งปกติ
และเครื่องมือที่มากับ Vite+

สามารถใช้เครื่องมือที่ติดตั้งอยู่เดิมได้สำเร็จ
จึงไม่จำเป็นต้องติดตั้ง Development Environment ซ้ำ

#### 2.22.4 Project Structure

โครงสร้างไฟล์หลักของโปรเจกต์ที่ใช้ในการทดลอง

```text
nd02-mini-project-01/
├── README.md
└── labs/
    ├── week01/
    │   └── index.html
    └── week02/
        └── monitor-control/
            ├── public/
            │   └── device.json
            ├── src/
            │   ├── main.ts
            │   └── style.css
            ├── index.html
            ├── package.json
            ├── package-lock.json
            ├── tsconfig.json
            ├── node_modules/
            └── dist/
```

แผนผังนี้แสดงไฟล์และโฟลเดอร์หลัก
โดยไม่ได้แสดงไฟล์จาก Vite Template ทั้งหมด

โฟลเดอร์ node_modules และ dist เป็นทรัพยากร
ที่สามารถสร้างใหม่ได้จาก Dependency และ Source Code
จึงไม่จำเป็นต้อง Commit ลง GitHub Repository

#### 2.22.5 Source Code

| File | Responsibility |
|---|---|
| main.ts | Application logic and event handling |
| style.css | User interface design |
| device.json | Initial mock telemetry |
| index.html | Web application entry point |
| package.json | Dependencies and scripts |
| package-lock.json | Dependency version locking |
| tsconfig.json | TypeScript configuration |

Source Code:

- [Application Logic](labs/week02/monitor-control/src/main.ts)
- [Application Styles](labs/week02/monitor-control/src/style.css)
- [Mock Device Data](labs/week02/monitor-control/public/device.json)
- [HTML Entry Point](labs/week02/monitor-control/index.html)
- [Project Configuration](labs/week02/monitor-control/package.json)

#### 2.22.6 Application Architecture

```mermaid
flowchart TD
    A["User Interface"]

    A --> B["Connection Controls"]
    A --> C["LED Color Picker"]
    A --> D["Audio Level Slider"]
    A --> E["Hardware API Detection"]

    B --> F["Connection State"]
    C --> G["Command Dispatcher"]
    D --> H["Simulated Telemetry"]

    G --> I["Mock Transport"]
    H --> I

    I --> J["Mock Device State"]
    J --> K["Telemetry Binding"]

    F --> L["Device Shadow"]
    K --> L

    L --> M["Confirmed LED Color"]
    L --> N["Audio Meter"]
    L --> O["JSON Output"]

    E --> P["Serial Port Picker"]
    E --> Q["BLE Device Picker"]

    P --> R["Permission Verification"]
    Q --> R
```

Application แบ่งหน้าที่การทำงานออกเป็น
ส่วนติดต่อผู้ใช้ การจัดการคำสั่ง
การเชื่อมต่อ และการปรับปรุง Device Shadow

Mock Transport ทำหน้าที่จำลอง Device
และส่งสถานะกลับมายัง Application

ส่วน Web Serial Picker และ BLE Picker
เป็นส่วนทดลองการขอสิทธิ์เข้าถึงอุปกรณ์
แยกจาก Mock Transport

#### 2.22.7 Initial Mock Device Configuration

ไฟล์ public/device.json ใช้กำหนดข้อมูลเริ่มต้น
สำหรับ Mock Device

```json
{
    "ledColor": "#475569",
    "audioLevel": 20
}
```

| Parameter | Initial Value |
|---|---|
| Transport | Mock |
| LED Color | #475569 |
| Audio Level | 20% |
| Audio Range | 0–100 |
| Connection State | Disconnected |
| Device Shadow | Unknown before connection |
| Physical Hardware | Not connected by application |

Audio Level ในการทดลองเป็นข้อมูลจำลอง
ที่กำหนดให้อยู่ในช่วง 0–100
ไม่ใช่ค่าความดังเสียงในหน่วยเดซิเบล

#### 2.22.8 TypeScript Data Model

โปรแกรมใช้ Interface สำหรับกำหนดโครงสร้างข้อมูล
ที่รับจาก Mock Device

```typescript
interface Telemetry {
    ledColor: string;
    audioLevel: number;
}
```

กำหนดสถานะการเชื่อมต่อด้วย Union Type

```typescript
type ConnectionStatus =
    | "disconnected"
    | "connecting"
    | "connected"
    | "error";
```

กำหนดโครงสร้าง Device Shadow

```typescript
interface DeviceShadow {
    status: ConnectionStatus;
    stale: boolean;
    ledColor: string | null;
    audioLevel: number | null;
}
```

การกำหนดชนิดข้อมูลช่วยตรวจสอบความสอดคล้อง
ของโครงสร้างข้อมูลระหว่างการพัฒนา

อย่างไรก็ตาม ข้อมูลจากภายนอกยังต้องได้รับ
การตรวจสอบขณะ Runtime ก่อนนำไปใช้งาน

#### 2.22.9 Runtime Data Validation

โปรแกรมตรวจสอบข้อมูลจากไฟล์ device.json
ก่อนนำไปกำหนดสถานะของ Mock Device

```typescript
function isTelemetry(
    value: unknown
): value is Telemetry {
    if (
        typeof value !== "object" ||
        value === null
    ) {
        return false;
    }

    const data =
        value as Record<string, unknown>;

    return (
        typeof data.ledColor === "string" &&
        /^#[0-9a-fA-F]{6}$/.test(
            data.ledColor
        ) &&
        typeof data.audioLevel === "number" &&
        Number.isFinite(data.audioLevel) &&
        data.audioLevel >= 0 &&
        data.audioLevel <= 100
    );
}
```

| Validation | Requirement |
|---|---|
| Data structure | Non-null object |
| LED color type | String |
| LED color format | Hexadecimal RGB |
| Audio level type | Number |
| Numeric validity | Finite number |
| Audio level range | 0–100 |

Source Code มีการกำหนดเงื่อนไขตรวจสอบข้อมูล
ก่อนนำไปใช้งาน

ผลการทดลองครั้งนี้ตรวจสอบการทำงาน
กับข้อมูลเริ่มต้นที่ถูกต้อง
ยังไม่ได้ทดสอบข้อมูลผิดรูปแบบทุกกรณี

#### 2.22.10 Project Dependency Verification

ตรวจสอบ Dependency ด้วยคำสั่ง

```powershell
npm list vite typescript --depth=0
```

Actual output:

```text
monitor-control@0.0.0
+-- typescript@7.0.2
`-- vite@8.4.2
```

ผลการตรวจสอบยืนยันว่าโปรเจกต์มี
TypeScript และ Vite ตามเวอร์ชันที่ระบุ

#### 2.22.11 Development Server and Source Update

ทดลองเปิด Development Server

```powershell
npm run dev
```

จากนั้นทดลองแก้ไข Source Code
และบันทึกไฟล์

ผลการทดลอง T01 และ T02 ยืนยันว่า
สามารถเปิด Application และปรับปรุงหน้าเว็บ
ตาม Source Code ที่แก้ไขได้

```mermaid
flowchart LR
    A["Edit TypeScript Source"]
    A --> B["Save File"]
    B --> C["Vite Development Server"]
    C --> D["Browser Update"]
    D --> E["Verify Changes"]
```

การทดลองช่วยให้เข้าใจกระบวนการพัฒนาเว็บ
ที่สามารถตรวจสอบผลจากการแก้ไขโปรแกรม
ได้โดยไม่ต้องเริ่ม Development Server ใหม่ทุกครั้ง

ยังไม่ได้วัดระยะเวลาการอัปเดตหน้าเว็บ
หรือแยกตรวจสอบว่าแต่ละการแก้ไขใช้ HMR
หรือ Full Page Reload

#### 2.22.12 Browser Hardware API Verification

ผลการตรวจสอบความสามารถของ Browser จริง

```json
{
    "secureContext": true,
    "webSerial": true,
    "webBluetooth": true,
    "webUSB": true,
    "webHID": true
}
```

| Feature | Actual Result |
|---|---|
| Secure Context | true |
| Web Serial API | true |
| Web Bluetooth API | true |
| WebUSB API | true |
| WebHID API | true |

ผลการตรวจสอบพบความสามารถตามที่กำหนด
ครบทั้ง 5 รายการ

ค่าที่เป็น true แสดงว่า Context หรือ Interface
ที่ตรวจสอบมีความพร้อมตามเงื่อนไขเบื้องต้น

ไม่ได้หมายความว่าอุปกรณ์จริงทุกประเภท
สามารถเชื่อมต่อและรับส่งข้อมูลได้สำเร็จ

#### 2.22.13 Web Serial Permission Experiment

ทดลองกดปุ่ม Test Serial Picker
เพื่อขอเลือก Serial Port ผ่าน Web Serial API

ผลที่ปรากฏบน Application

```text
Serial port selected. Port not opened.
```

Actual Event Log:

```text
[2:34:45 PM] Serial permission granted
[2:34:39 PM] Application initialized
```

| Verification | Actual Result |
|---|---|
| Web Serial API Available | PASS |
| Serial Port Picker | PASS |
| Serial Port Selection | PASS |
| Serial Permission | Granted |
| Serial Port Open | Not tested |
| Serial Data Read | Not tested |
| Serial Data Write | Not tested |
| Physical Device Control | Not tested |

```mermaid
flowchart TD
    A["Browser API Available"]
    A --> B["User Requests Serial Access"]
    B --> C["Serial Port Selected"]
    C --> D["Permission Granted"]

    D -.-> E["Open Serial Port"]
    E -.-> F["Read and Write Data"]
    F -.-> G["Physical Hardware Control"]
```

เส้นประแสดงขั้นตอนที่ยังไม่ได้ทดลอง

ผลการทดลองยืนยันว่า Application สามารถขอสิทธิ์
เข้าถึง Serial Port ที่ผู้ใช้งานเลือกได้

ยังไม่ได้เปิด Port หรือส่งข้อมูลไปยังอุปกรณ์จริง

#### 2.22.14 Web Bluetooth Verification

| Verification | Actual Result |
|---|---|
| Web Bluetooth API Available | true |
| BLE Device Picker | Pending |
| BLE Device Selection | Not tested |
| GATT Connection | Not tested |
| Service Discovery | Not tested |
| Characteristic Read | Not tested |
| Characteristic Write | Not tested |
| BLE Notifications | Not tested |

Web Bluetooth API สามารถตรวจพบได้
ใน Browser ที่ใช้ทดลอง

อย่างไรก็ตาม ยังไม่มีผลการทดลอง
การเลือกอุปกรณ์ BLE และการเชื่อมต่อ GATT

จึงไม่สามารถสรุปว่า BLE Communication
ทำงานสำเร็จแล้ว

#### 2.22.15 Functional Test Results

การตรวจสอบ Application ดำเนินการ
บนเครื่องคอมพิวเตอร์จริง

ผลการทดสอบ T01–T12 มีดังนี้

| Test ID | Test Description | Actual Result | Status |
|---|---|---|---|
| T01 | Open Vite Application | Application displayed successfully | PASS |
| T02 | Edit Source Code | Browser updated after source change | PASS |
| T03 | Secure Context | true | PASS |
| T04 | Connect Mock | Connected successfully | PASS |
| T05 | Change Requested Color | Confirmed Color remains unchanged | PASS |
| T06 | Apply LED Color | Confirmed Color updated | PASS |
| T07 | Adjust Audio Slider | Audio Meter updated correctly | PASS |
| T08 | Device Shadow JSON | Data updated correctly | PASS |
| T09 | Disconnect Mock | STALE displayed and controls disabled | PASS |
| T10 | Reconnect Mock | Latest mock state restored | PASS |
| T11 | TypeScript Type Checking | Exit Code 0 | PASS |
| T12 | Production Build | Exit Code 0 | PASS |

#### 2.22.16 Test Summary

| Result | Number |
|---|---:|
| Total Test Cases | 12 |
| Passed | 12 |
| Failed | 0 |
| Pending within T01–T12 | 0 |
| Pass Rate | 100% |

อัตราการผ่านการทดสอบคำนวณจาก

$$
Pass\ Rate =
\frac{Passed\ Tests}{Total\ Tests}
\times 100
$$

$$
Pass\ Rate =
\frac{12}{12}
\times 100
= 100\%
$$

```mermaid
xychart-beta
    title "Week 02 Laboratory Test Results"
    x-axis ["Passed", "Failed", "Pending"]
    y-axis "Number of Tests" 0 --> 12
    bar [12, 0, 0]
```

ผลการทดลองผ่านครบทั้ง 12 กรณี
คิดเป็นร้อยละ 100 ของกรณีทดสอบที่กำหนด

BLE Picker และการรับส่งข้อมูลกับฮาร์ดแวร์จริง
ไม่ได้รวมอยู่ในชุดทดสอบ T01–T12

ผลการทดสอบจึงไม่สามารถนำไปสรุปว่า
ระบบรองรับการสื่อสารกับฮาร์ดแวร์จริงครบถ้วนแล้ว

#### 2.22.17 Connection State Analysis

ผลการทดลอง T04, T09 และ T10
ยืนยันการจัดการสถานะการเชื่อมต่อของ Mock Device

| Operation | Actual Behavior |
|---|---|
| Connect Mock | Connected state displayed |
| Receive Initial State | Current mock state displayed |
| Disconnect Mock | State marked STALE |
| Control while disconnected | Disabled |
| Reconnect Mock | Latest mock state restored |

```mermaid
stateDiagram-v2
    [*] --> Disconnected

    Disconnected --> Connecting: Connect Mock
    Connecting --> Connected: State loaded
    Connecting --> Error: Connection failure

    Connected --> Disconnected: Disconnect Mock
    Disconnected --> Connecting: Reconnect
    Error --> Connecting: Connect again
```

แผนภาพแสดงสถานะตามการออกแบบโปรแกรม
โดยเส้นทาง Connection failure เป็นความสามารถ
ที่กำหนดไว้ใน Source Code
แต่ยังไม่มีผลทดสอบ Failure Injection

การทดลอง Reconnect ยืนยันการคงอยู่
ของข้อมูลภายใน Mock Transport
ระหว่างการใช้งาน Application ครั้งเดียว

ไม่ได้ยืนยันการเก็บข้อมูลถาวร
หลังปิดหรือ Refresh หน้าเว็บ

#### 2.22.18 Requested and Confirmed State Analysis

องค์ประกอบสำคัญของ Monitor and Control
Application คือการแยกค่าที่ผู้ใช้ต้องการ
ออกจากสถานะที่อุปกรณ์ยืนยันแล้ว

| State | Meaning |
|---|---|
| Requested Color | สีที่ผู้ใช้งานเลือก |
| Confirmed Color | สีที่ Mock Device ยืนยัน |
| Connection Status | สถานะการเชื่อมต่อ |
| Stale | ข้อมูลเดิมที่ไม่ใช่สถานะปัจจุบัน |

ผลการทดลอง T05 ยืนยันว่าเมื่อผู้ใช้งาน
เปลี่ยน Requested Color
ค่า Confirmed Color จะยังไม่เปลี่ยนทันที

ผลการทดลอง T06 ยืนยันว่าเมื่อกด Apply LED Color
ค่า Confirmed Color จะเปลี่ยนตามผลตอบกลับ
จาก Mock Transport

```mermaid
sequenceDiagram
    participant U as User
    participant A as Application
    participant T as Mock Transport
    participant S as Device Shadow

    U->>A: Select new LED color

    Note over A: Requested color changes
    Note over S: Confirmed color unchanged

    U->>A: Apply LED Color
    A->>T: setColor
    T->>T: Update mock device
    T-->>A: Return confirmed telemetry
    A->>S: Update confirmed color
    S-->>U: Render new color
```

ตัวอย่าง Source Code ส่วนส่งคำสั่ง

```typescript
const requestedColor =
    colorPicker.value;

const confirmed =
    transport.setColor(
        requestedColor
    );

applyTelemetry(confirmed);
```

การทดลองนี้ช่วยให้เข้าใจความแตกต่าง
ระหว่างการส่งคำสั่งกับการยืนยันสถานะของอุปกรณ์

สำหรับฮาร์ดแวร์จริง การยืนยันคำสั่ง
จำเป็นต้องอาศัยข้อมูลตอบกลับตาม Protocol
ที่อุปกรณ์รองรับ

#### 2.22.19 Audio Telemetry Analysis

ผลการทดลอง T07 ยืนยันว่าเมื่อปรับ Audio Slider
ตัวเลขระดับเสียงและ Audio Meter
สามารถเปลี่ยนแปลงตามข้อมูลที่กำหนดได้

```mermaid
flowchart LR
    A["Audio Slider"]
    A --> B["Input Event"]
    B --> C["Mock Transport"]
    C --> D["Telemetry"]
    D --> E["Device Shadow"]

    E --> F["Audio Value"]
    E --> G["Audio Meter"]
    E --> H["JSON Output"]
```

ตัวอย่าง Source Code

```typescript
const level =
    Number(audioSlider.value);

const telemetry =
    transport.setAudioLevel(level);

applyTelemetry(telemetry);
```

การทดลองนี้แสดงหลักการ Telemetry Binding
โดยเปลี่ยนข้อมูลที่ได้รับจาก Device
ให้เป็นข้อมูลสำหรับแสดงผลใน Application

เนื่องจากใช้ Slider เป็นแหล่งข้อมูล
จึงยังไม่ถือเป็นการตรวจวัดเสียง
จากไมโครโฟนบน ESP32-S3

#### 2.22.20 Device Shadow Synchronization

ผลการตรวจสอบสถานะเริ่มต้นจริงของ Application
ก่อนเชื่อมต่อ Mock Device

```json
{
    "transport": "mock",
    "status": "disconnected",
    "stale": true,
    "ledColor": null,
    "audioLevel": null
}
```

ค่า null แสดงว่ายังไม่มีข้อมูลที่ได้รับการยืนยัน

หลังเชื่อมต่อ Mock Device
Application จะรับข้อมูลเริ่มต้น
และปรับปรุง Device Shadow

ตัวอย่างสถานะตาม Configuration ของโปรแกรม

```json
{
    "transport": "mock",
    "status": "connected",
    "stale": false,
    "ledColor": "#475569",
    "audioLevel": 20
}
```

ตัวอย่างสมมติเมื่อผู้ใช้งานเปลี่ยนสี LED
เป็นสีแดงและกำหนด Audio Level เป็น 75%

```json
{
    "transport": "mock",
    "status": "connected",
    "stale": false,
    "ledColor": "#ff0000",
    "audioLevel": 75
}
```

เมื่อ Disconnect ค่าเดิมจะยังถูกเก็บไว้
แต่ระบุว่าเป็นข้อมูล Stale

```json
{
    "transport": "mock",
    "status": "disconnected",
    "stale": true,
    "ledColor": "#ff0000",
    "audioLevel": 75
}
```

JSON หลังการเชื่อมต่อทั้งสามชุด
เป็นตัวอย่างอธิบายพฤติกรรมตาม Source Code
ไม่ใช่ข้อความ JSON ที่คัดลอกจาก Console จริง

ผลการทดลอง T08, T09 และ T10
ยืนยันพฤติกรรมการปรับปรุง JSON
การระบุสถานะ Stale และการเรียกคืนข้อมูลล่าสุด
หลังเชื่อมต่อ Mock Device อีกครั้ง

```mermaid
flowchart TD
    A["Device Shadow"]

    A --> B{"Connected?"}

    B -->|Yes| C["Receive mock telemetry"]
    C --> D["Update confirmed state"]
    D --> E["stale = false"]
    E --> F["Render current data"]

    B -->|No| G["Retain last known values"]
    G --> H["stale = true"]
    H --> I["Disable hardware controls"]

    I --> J["Reconnect"]
    J --> C
```

องค์ความรู้จากการทดลองสามารถนำไปใช้
เป็นพื้นฐานในการพัฒนา Digital Twin
ที่ต้องจัดการความสอดคล้องของข้อมูลระหว่าง
Application และอุปกรณ์จริง

#### 2.22.21 TypeScript Type Checking

ตรวจสอบ Source Code ด้วยคำสั่ง

```powershell
npx --no-install tsc --noEmit

$LASTEXITCODE
```

Actual output:

```text
0
```

| Verification | Actual Result |
|---|---|
| TypeScript Version | 7.0.2 |
| Command | tsc --noEmit |
| Reported Type Errors | 0 |
| Exit Code | 0 |
| Type Checking | PASS |

ผลการตรวจสอบยืนยันว่า Source Code
ผ่านการตรวจสอบของ TypeScript Compiler
ภายใต้ Configuration ของโปรเจกต์

คำสั่ง --noEmit ใช้ตรวจสอบโปรแกรม
โดยไม่สร้างไฟล์ผลลัพธ์จาก Compiler
ในขั้นตอนนี้

การผ่าน Type Checking ไม่ได้รับประกันว่า
โปรแกรมไม่มี Runtime Error ทุกประเภท

#### 2.22.22 Production Build

ดำเนินการ Build ด้วยคำสั่ง

```powershell
npm run build
```

Actual build output:

```text
> monitor-control@0.0.0 build
> tsc && vite build

vite v8.4.2 building client environment for production...
✓ 5 modules transformed.
computing gzip size...
dist/index.html                 0.46 kB │ gzip: 0.29 kB
dist/assets/index-DbHaJld8.css   1.26 kB │ gzip: 0.62 kB
dist/assets/index-QbDDyAbg.js    7.45 kB │ gzip: 2.51 kB

✓ built in 66ms
```

ตรวจสอบ Exit Code

```powershell
$LASTEXITCODE
```

Actual output:

```text
0
```

| Build Parameter | Actual Result |
|---|---|
| Build Script | tsc && vite build |
| Vite Version | 8.4.2 |
| Modules Transformed | 5 |
| Reported Build Time | 66 ms |
| Output Directory | dist |
| Exit Code | 0 |
| Build Status | PASS |

```mermaid
flowchart LR
    A["TypeScript Source"]
    A --> B["TypeScript Compiler"]
    B --> C{"Compilation successful?"}

    C -->|No| D["Build stopped"]
    C -->|Yes| E["Vite Build"]

    E --> F["Module Transformation"]
    F --> G["Production Files"]
    G --> H["dist Directory"]
```

ระยะเวลา 66 ms เป็นเวลาที่ Vite รายงาน
ไม่ใช่ระยะเวลารวมทั้งหมด
ของคำสั่ง npm run build

#### 2.22.23 Production File Verification

ตรวจสอบไฟล์ที่สร้างขึ้นด้วยคำสั่ง

```powershell
Get-ChildItem .\dist -Recurse
```

Actual production directory:

```text
dist/
├── assets/
│   ├── index-DbHaJld8.css
│   └── index-QbDDyAbg.js
├── device.json
├── favicon.svg
├── icons.svg
└── index.html
```

| File | Actual Size (Bytes) |
|---|---:|
| index.html | 464 |
| index-DbHaJld8.css | 1,265 |
| index-QbDDyAbg.js | 7,459 |
| device.json | 54 |
| favicon.svg | 9,522 |
| icons.svg | 5,031 |
| Total | 23,795 |

ขนาดไฟล์ทั้งหมดใน Production Directory

$$
Total\ Size =
\frac{23795}{1024}
\approx 23.24\ KiB
$$

เมื่อพิจารณาเฉพาะ HTML, CSS, JavaScript
และ device.json มีขนาดรวม 9,242 Bytes
หรือประมาณ 9.03 KiB

ไฟล์ favicon.svg และ icons.svg
เป็นทรัพยากรที่มากับ Vite Template

ไม่ได้ใช้เป็นภาพประกอบรายงานการทดลองนี้

#### 2.22.24 Production File Size Analysis

```mermaid
pie showData
    title Production File Size Distribution
    "JavaScript" : 7459
    "CSS" : 1265
    "HTML" : 464
    "JSON" : 54
    "favicon.svg" : 9522
    "icons.svg" : 5031
```

| Resource Category | Size (Bytes) | Percentage |
|---|---:|---:|
| HTML, CSS, JavaScript and JSON | 9,242 | 38.84% |
| SVG Assets | 14,553 | 61.16% |
| Total | 23,795 | 100% |

ผลการวิเคราะห์แสดงให้เห็นว่า
ทรัพยากร SVG จาก Vite Template
มีสัดส่วนค่อนข้างสูงเมื่อเทียบกับไฟล์โปรแกรมหลัก

หากต้องการลดขนาด Application เพิ่มเติม
ควรตรวจสอบว่าทรัพยากรใดไม่ได้ใช้งาน
ก่อนนำออกจากโปรเจกต์

การทดลองครั้งนี้ยังไม่ได้ปรับลดทรัพยากรดังกล่าว

#### 2.22.25 Gzip Size Analysis

ผลการรายงานขนาดไฟล์ของ Vite

| File | Original (kB) | Gzip (kB) |
|---|---:|---:|
| HTML | 0.46 | 0.29 |
| CSS | 1.26 | 0.62 |
| JavaScript | 7.45 | 2.51 |
| Total | 9.17 | 3.42 |

```mermaid
xychart-beta
    title "Original versus Gzip Size"
    x-axis ["HTML", "CSS", "JavaScript"]
    y-axis "Size (kB)" 0 --> 8
    bar [0.46, 1.26, 7.45]
    bar [0.29, 0.62, 2.51]
```

ชุดข้อมูลแรกแสดงขนาดก่อน Gzip
ชุดข้อมูลที่สองแสดงขนาดหลัง Gzip

คำนวณอัตราการลดขนาด

$$
Reduction =
\frac{9.17-3.42}{9.17}
\times 100
\approx 62.70\%
$$

ผลการคำนวณเป็นค่าประมาณ
จากตัวเลขที่ Vite รายงานแบบปัดเศษ

ยังไม่ได้วัดปริมาณข้อมูลที่รับส่งจริง
ผ่านเครือข่าย หรือยืนยันว่า Web Server
เปิดใช้งาน Gzip Compression

#### 2.22.26 Production Preview Verification

ทดลองเปิด Production Application

```powershell
npm run preview
```

ผลการทดลองยืนยันว่า Application
ที่ผ่านการ Build แล้วสามารถเปิด
และทดลองใช้งานผ่าน Browser ได้สำเร็จ

| Verification | Actual Result |
|---|---|
| Production Preview | PASS |
| Production Application Execution | PASS |

```mermaid
flowchart LR
    A["Source Code"]
    A --> B["TypeScript Check"]
    B --> C["Production Build"]
    C --> D["dist Directory"]
    D --> E["Vite Preview"]
    E --> F["Browser Verification"]
```

ผลการทดลอง Preview ยืนยันการใช้งาน
Production Application ในเครื่องที่ทดลอง

ยังไม่ได้เผยแพร่ Application ผ่าน Hosting Service
หรือทดสอบการทำงานในสภาพแวดล้อมอื่น

#### 2.22.27 Overall Laboratory Results

| Lab | Activity | Actual Result |
|---|---|---|
| LAB 02A | Development Environment | PASS |
| LAB 02B | Vite Application and Source Update | PASS |
| LAB 02C | Browser Capability Detection | PASS (5/5) |
| LAB 02D | Mock Monitor and Control | PASS |
| LAB 02E | Serial Port Permission | PASS |
| LAB 02E | BLE Device Picker | Pending |
| LAB 02F | TypeScript Type Checking | PASS |
| LAB 02F | Production Build | PASS |
| LAB 02F | Production Preview | PASS |

| Overall Indicator | Result |
|---|---|
| Defined Test Cases | 12 |
| Passed Test Cases | 12 |
| Failed Test Cases | 0 |
| Defined Test Pass Rate | 100% |
| Browser Capabilities | 5/5 |
| Serial Permission | Granted |
| BLE Picker | Pending |
| Physical Hardware Communication | Not tested |
| Production Build Size | 23,795 Bytes |
| Reported Vite Build Time | 66 ms |

#### 2.22.28 Discussion

การทดลองพัฒนา Monitor and Control Application
ด้วย TypeScript และ Vite สามารถดำเนินการได้สำเร็จ

ผลการทดสอบแสดงให้เห็นว่า Application
สามารถจัดการสถานะการเชื่อมต่อ
รับข้อมูลจำลอง และตอบสนองต่อคำสั่ง
ของผู้ใช้งานได้ตามที่ออกแบบ

การแยก Requested Color และ Confirmed Color
ช่วยให้เข้าใจว่าการเปลี่ยนค่าบน User Interface
ไม่ควรถูกนำไปตีความว่าอุปกรณ์
ได้ดำเนินการตามคำสั่งแล้ว

Application ควรใช้ข้อมูลที่ได้รับการยืนยัน
จาก Device เป็นข้อมูลสำหรับปรับปรุง Device Shadow

ผลการทดลอง Disconnect และ Reconnect
ช่วยให้เข้าใจความสำคัญของข้อมูล Stale
เนื่องจากข้อมูลล่าสุดที่เคยได้รับ
อาจไม่ตรงกับสถานะปัจจุบันของอุปกรณ์

การตรวจสอบ Browser Hardware APIs
และการเลือก Serial Port สำเร็จ
แสดงให้เห็นว่า Browser มีความพร้อม
สำหรับเริ่มทดลองการสื่อสารผ่าน Web Serial

อย่างไรก็ตาม การรับส่งข้อมูลจริง
ยังต้องอาศัยการเปิด Serial Port
การจัดการ Stream และ Protocol
ที่สอดคล้องกับอุปกรณ์

การตรวจสอบ TypeScript และ Production Build
ช่วยให้เข้าใจกระบวนการพัฒนา Web Application
ตั้งแต่การกำหนดโครงสร้างข้อมูล
การตรวจสอบ Source Code
ไปจนถึงการสร้างไฟล์สำหรับนำไปใช้งาน

#### 2.22.29 Comparison between Week 01 and Week 02

| Comparison | Week 01 | Week 02 |
|---|---|---|
| Application | Device Dashboard | Monitor and Control |
| Languages | HTML, CSS, JavaScript | HTML, CSS, TypeScript |
| Development Tool | Browser and VS Code | Vite and VS Code |
| Data Source | UI simulation | Mock Transport |
| Data Model | JavaScript Object | TypeScript Interface |
| State Management | Basic State | Device Shadow |
| LED Control | ON/OFF | RGB Color |
| Sensor Simulation | Temperature | Audio Level |
| Connection State | Not implemented | Implemented |
| Stale Data Management | Not implemented | Implemented |
| Hardware API Detection | Not tested | Verified |
| Serial Permission | Not tested | Granted |
| Type Checking | Not tested | PASS |
| Production Build | Not required | PASS |
| Defined Tests | 8 | 12 |
| Passed Tests | 8 | 12 |
| Hardware Data Communication | Not tested | Not tested |

```mermaid
flowchart TD
    A["Week 01: Device Dashboard"]

    A --> B["Basic HTML CSS JavaScript"]
    A --> C["Application State"]
    A --> D["Simulation and JSON"]

    B --> E["Week 02: TypeScript and Vite"]
    C --> F["Device Shadow"]
    D --> G["Mock Transport"]

    E --> H["Monitor and Control App"]
    F --> H
    G --> H

    H --> I["Week 03: Serial Communication"]
```

จาก Week 01 ถึง Week 02
สามารถพัฒนา Application ที่มีโครงสร้าง
และการจัดการข้อมูลซับซ้อนขึ้น

ผลการทดลองทั้งสองสัปดาห์ผ่านครบ
20 จาก 20 กรณีทดสอบที่กำหนด

อย่างไรก็ตาม กรณีทดสอบทั้งสองชุด
มีวัตถุประสงค์แตกต่างกัน
จึงไม่ควรใช้จำนวนกรณีทดสอบ
เป็นตัวชี้วัดประสิทธิภาพของโปรแกรมโดยตรง

#### 2.22.30 Limitations of the Experiment

การทดลองครั้งนี้มีข้อจำกัดดังนี้

- ใช้ Mock Device ภายใน Application
- ใช้ข้อมูล Audio Level จาก Slider
- ยังไม่ได้ควบคุม RGB LED จริง
- ยังไม่ได้ตรวจวัดเสียงจากไมโครโฟนจริง
- Web Serial ผ่านเฉพาะการเลือกและขอสิทธิ์
- ยังไม่ได้เปิด Serial Port
- ยังไม่ได้ทดลอง Serial Read and Write
- ยังไม่ได้ทดลอง BLE Device Picker
- ยังไม่ได้เชื่อมต่อ BLE GATT
- ยังไม่ได้ทดสอบ Protocol ของบอร์ด ES3C28P
- ยังไม่ได้ทดสอบความผิดพลาดของข้อมูลทุกกรณี
- ยังไม่ได้วัด Latency หรือ Throughput
- ยังไม่ได้ทดสอบกับหลาย Browser
- ยังไม่ได้ทดสอบการเก็บข้อมูลหลังปิด Application
- ยังไม่ได้เผยแพร่ Production App ผ่าน Hosting Service

ผล PASS ทั้ง 12 รายการ
จึงครอบคลุมเฉพาะการทำงานตามกรณีทดสอบ
ที่กำหนดไว้ในการทดลองครั้งนี้

#### 2.22.31 Application to Teaching and Learning

กิจกรรม Monitor and Control Application
สามารถนำไปประยุกต์ใช้ในการจัดการเรียนการสอน
ด้านอิเล็กทรอนิกส์และเมคาทรอนิกส์

| Learning Activity | Expected Learning Outcome |
|---|---|
| Create Vite Project | เข้าใจกระบวนการพัฒนาเว็บ |
| Define TypeScript Interface | เข้าใจการกำหนดโครงสร้างข้อมูล |
| Runtime Validation | เข้าใจการตรวจสอบข้อมูลจากอุปกรณ์ |
| Mock Device Connection | เข้าใจสถานะการเชื่อมต่อ |
| RGB LED Control | เข้าใจ Command Path |
| Audio Level Monitoring | เข้าใจ Telemetry Path |
| Device Shadow | เข้าใจการจัดการสถานะอุปกรณ์ |
| Disconnect and Reconnect | เข้าใจข้อมูล Stale |
| Browser API Detection | เข้าใจข้อจำกัดของ Browser |
| Serial Port Picker | เข้าใจการขอสิทธิ์เข้าถึงฮาร์ดแวร์ |
| Type Checking | เข้าใจการตรวจสอบ Source Code |
| Production Build | เข้าใจกระบวนการเตรียมโปรแกรมใช้งาน |

เสนอให้จัดกิจกรรมการเรียนรู้
จากระบบจำลองไปสู่การเชื่อมต่ออุปกรณ์จริง

```mermaid
flowchart TD
    A["Study Web Application"]
    A --> B["Build Mock Dashboard"]
    B --> C["Test Commands and Telemetry"]
    C --> D["Test Device Shadow"]
    D --> E["Verify Browser Permissions"]
    E --> F["Connect Serial or BLE Device"]
    F --> G["Integrate Physical Hardware"]
    G --> H["Develop Learning Project"]
    H --> I["Analyze and Reflect"]
```

แนวทางนี้ช่วยแยกปัญหาที่เกิดจาก Application
ออกจากปัญหาการสื่อสารและฮาร์ดแวร์
ก่อนนำองค์ประกอบทั้งหมดมาทำงานร่วมกัน

กิจกรรมดังกล่าวเป็นข้อเสนอในการจัดการเรียนรู้
ยังไม่ได้ทดลองใช้หรือประเมินผลกับนักศึกษาจริง

#### 2.22.32 Learning Reflection

จากการทดลอง Week 02 ทำให้เข้าใจการพัฒนา
Web Application ที่มีการแบ่งหน้าที่
ระหว่าง User Interface, Application Logic,
Transport และ Device State ได้ชัดเจนขึ้น

การใช้ TypeScript ช่วยให้สามารถกำหนด
โครงสร้างข้อมูลและสถานะการเชื่อมต่อ
ได้อย่างเป็นระบบ

การใช้ Vite ทำให้สามารถพัฒนา
ตรวจสอบการเปลี่ยนแปลงของ Source Code
และสร้าง Production Application ได้สะดวกขึ้น

การทดลอง Requested Color และ Confirmed Color
ช่วยให้เห็นความสำคัญของการยืนยันสถานะอุปกรณ์
ก่อนนำข้อมูลมาแสดงบน Dashboard

การจัดการ Device Shadow และข้อมูล Stale
เป็นองค์ความรู้ที่สามารถนำไปประยุกต์ใช้
กับการพัฒนาระบบ IoT และ Digital Twin

การตรวจสอบ Serial Port Permission
ยังช่วยให้เข้าใจว่า Browser มีขั้นตอนควบคุม
การเข้าถึงอุปกรณ์เพื่อรักษาความปลอดภัย

ประเด็นที่ต้องศึกษาเพิ่มเติมคือ
การเปิด Serial Port การอ่านและเขียนข้อมูล
การจัดการ Byte Stream และ Message Framing
รวมถึงการเชื่อมต่อ BLE GATT

องค์ความรู้ดังกล่าวจะนำไปใช้
ในการทดลอง Browser Applications
ใน Week 03 ต่อไป

#### 2.22.33 Laboratory Conclusion

การพัฒนาและทดลอง Monitor and Control
Application ด้วย TypeScript และ Vite
ดำเนินการสำเร็จ

ผลการทดสอบผ่านครบทั้ง 12 รายการ
คิดเป็นร้อยละ 100 ของกรณีทดสอบที่กำหนด

สามารถตรวจสอบ Browser Capabilities
ได้ครบทั้ง 5 รายการ
และขอสิทธิ์เข้าถึง Serial Port ได้สำเร็จ

TypeScript Type Checking และ Production Build
สำเร็จด้วย Exit Code 0

Production Application มีขนาดรวม
23,795 Bytes และสามารถเปิดทดลองผ่าน Preview ได้

ผลการทดลองเป็นพื้นฐานสำหรับพัฒนา
Web Application ที่สามารถสื่อสารกับอุปกรณ์
ผ่าน Serial และ BLE ในบทเรียนถัดไป

**Laboratory Result: PASS (12/12)**

**Browser Capabilities: VERIFIED (5/5)**

**Serial Permission: GRANTED**

**BLE Picker: PENDING**

**TypeScript Type Checking: PASS**

**Production Build: PASS**

**Production Preview: PASS**

**Physical Hardware Communication: NOT TESTED**

**Experiment Type: Software Simulation and Permission Verification**



---

### 2.23 Common Problems and Solutions

| Problem | Possible Cause | Proposed Solution |
|---|---|---|
| node not recognized | Node.js or PATH unavailable | Inspect installation |
| npm not recognized | npm unavailable | Verify Node.js installation |
| Unsupported Node version | Vite requirement | Use compatible LTS |
| Serial API unavailable | Browser or context | Check Chrome and localhost |
| Cannot open serial port | Port already in use | Close other serial applications |
| Incorrect serial data | Configuration or protocol mismatch | Verify device specifications |
| Incomplete messages | Stream chunk boundaries | Implement appropriate framing |
| BLE device not found | Advertising or compatibility | Verify target BLE device |
| Cannot access GATT service | Incorrect UUID or permission | Verify service specification |
| UI displays outdated values | Stale device shadow | Mark stale and refresh |
| Command sent repeatedly | Frequent UI events | Rate-limit or commit selection |
| TypeScript build error | Type mismatch | Inspect reported compiler error |

---

### 2.24 Learning Reflection

การศึกษา Week 02 ทำให้เข้าใจแนวทาง
การพัฒนา Application ที่สามารถสื่อสาร
กับระบบสมองกลฝังตัวผ่านเว็บเบราว์เซอร์

Web Serial และ Web Bluetooth
มีรูปแบบการสื่อสารและข้อจำกัดแตกต่างกัน

Web Serial ต้องพิจารณาการรับข้อมูลแบบ Stream
และการจัดการขอบเขต Message

Web Bluetooth ใช้โครงสร้าง Service
และ Characteristic เพื่อเข้าถึงข้อมูล
และความสามารถของอุปกรณ์ BLE

การออกแบบ Application จำเป็นต้องพิจารณา
การแบ่งหน้าที่ระหว่าง Device และ Application
การจัดการ Telemetry, Command และ Event
รวมถึงความถูกต้องของสถานะอุปกรณ์

แนวคิด Device Shadow ช่วยให้เข้าใจว่า
ข้อมูลบน Dashboard เป็นข้อมูลที่ Application
ได้รับจาก Device และอาจล้าสมัยเมื่อการเชื่อมต่อขาดหาย

การแยก Transport ออกจาก Application Logic
เป็นแนวทางที่สามารถนำไปใช้พัฒนาระบบ
ซึ่งรองรับหลายช่องทางการสื่อสาร

ในฐานะผู้สอนด้านอิเล็กทรอนิกส์และเมคาทรอนิกส์
องค์ความรู้เหล่านี้สามารถนำไปใช้
ออกแบบกิจกรรมการเรียนรู้ด้าน IoT,
Virtual Laboratory และ Digital Twin ได้

ผลการทดลอง Week 02 จะนำมาประกอบ
การสะท้อนคิดเพิ่มเติมหลังจากดำเนินการจริง

### 2.25 Conclusion

Week 02 ครอบคลุมหลักการเข้าถึงฮาร์ดแวร์
ผ่านเว็บเบราว์เซอร์ การเลือกช่องทางสื่อสาร
และการออกแบบ Application ที่ทำงานร่วมกับ Device

องค์ความรู้สำคัญประกอบด้วย
Web Serial, Web Bluetooth, Protocol Framing,
Cooperation Design, Device Shadow,
Transport Abstraction และ Gateway Architecture

Node.js, TypeScript และ Vite
เป็นเครื่องมือสำหรับเตรียมความพร้อม
ในการพัฒนา Monitor and Control Application

การศึกษาในสัปดาห์นี้เป็นพื้นฐานสำหรับ
การทดลอง Browser Applications ใน Week 03
และการเชื่อมต่อกับฮาร์ดแวร์จริงในลำดับถัดไป

### 2.26 References

#### Course Materials

1. [ND02 Week 02 - Hardware Access from the Browser](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/README.md)

2. [Lesson 01 - Why Hardware Access](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/01-why-hardware-access.md)

3. [Lesson 02 - Browser Hardware APIs](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/02-browser-hardware-apis.md)

4. [Lesson 03 - Web Serial Concept](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/03-web-serial-concept.md)

5. [Lesson 04 - Web Serial in the Wild](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/04-web-serial-in-the-wild.md)

6. [Lesson 05 - Web Bluetooth Concept](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/05-web-bluetooth-concept.md)

7. [Lesson 06 - Choosing the Channel](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/06-choosing-the-channel.md)

8. [Lesson 07 - Cooperation Design](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/07-cooperation-design.md)

9. [Lesson 08 - App Anatomy](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/08-app-anatomy.md)

10. [Lesson 09 - Beyond One Device](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/09-beyond-one-device.md)

11. [Lesson 10 - First App LED and Audio](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/10-first-app-led-and-audio.md)

12. [Lesson 11 - Toolchain Setup](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week02/lessons/11-toolchain-setup.md)

#### Supplementary Technical References

13. [MDN - Web Serial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API)

14. [MDN - Web Bluetooth API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API)

15. [TypeScript Documentation](https://www.typescriptlang.org/docs/)

16. [Vite - Getting Started](https://vite.dev/guide/)

17. [Node.js Documentation](https://nodejs.org/docs/latest/api/)

18. [ND01 Mini-Project 01](https://github.com/Thawach/nd01-mini-project-01)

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
  