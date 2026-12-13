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

## Project Overview

**ND02 Mini-Project 01: Learning Portfolio**

Web and Mobile Application Developer
for IoT and Edge Devices

KMUTT ND69 — ND02 Application Developers

### บทสรุปโครงการ

โครงการนี้จัดทำขึ้นเพื่อรวบรวม
และสังเคราะห์ความรู้จากการศึกษา
ND02 ในช่วง Week 01 ถึง Week 05

ครอบคลุมการพัฒนา Web Application
การใช้ TypeScript และ Vite
การเข้าถึงฮาร์ดแวร์ผ่าน Browser

การสื่อสารกับ Embedded Device
ผ่าน Web Serial และ Web Bluetooth

รวมถึงการนำ AI มาสนับสนุน
การวิเคราะห์ Source Code
การพัฒนาโปรแกรม
และการตรวจสอบผลการทำงาน

ผลงานสำคัญของโครงการคือ

**WS28P Smart Hardware Dashboard v0.1**

เป็น Web Application สำหรับติดตามข้อมูล
และควบคุมอุปกรณ์บนบอร์ด WS28P

สามารถรับข้อมูล Battery, IMU,
RTC และ Physical Button Events

รองรับการควบคุม Speaker
และการตรวจจับ Shake Event

โดยใช้ SDK ต้นฉบับของผู้สอน
ร่วมกับ Application Logic
ที่พัฒนาขึ้นเพิ่มเติม

ดำเนินการตรวจสอบโปรแกรม
ทั้งใน Development Environment
และ Production Preview

รวมถึงทดสอบกับฮาร์ดแวร์จริง

### Learning Portfolio

| Week | Topic | Learning Outcome |
|---|---|---|
| 01 | Web Application Foundation | Web Dashboard |
| 02 | Application Development Tools | TypeScript Application |
| 03 | Browser Hardware Communication | Monitor and Control |
| 04 | Real Hardware Integration | WS28P Smart Hardware Dashboard |
| 05 | Self-learning and Integration | Source Review and Software Testing |

กิจกรรม Week 05 เป็นกิจกรรม Self-study
ที่จัดทำเพิ่มเติมตามแนวทาง Mini-Project

### Highlighted Project

**WS28P Smart Hardware Dashboard v0.1**

- [Capstone README](labs/week04/ws28p-dashboard/README.md)
- [Application Source Code](labs/week04/ws28p-dashboard/main.ts)
- [Application Logic](labs/week04/ws28p-dashboard/logic.ts)
- [Automated Logic Tests](labs/week04/ws28p-dashboard/tests/logic.test.mjs)
- [Source Preparation Script](labs/week04/ws28p-dashboard/prepare.ps1)

### Key Technologies

| Category | Technology |
|---|---|
| Frontend | HTML, CSS, TypeScript |
| Development environment | Node.js, Vite, Vite+ |
| Browser hardware access | Web Serial, Web Bluetooth |
| Embedded hardware | WS28P / ESP32-S3 |
| Communication protocol | Protobuf, COBS, CRC16 |
| Testing | Node.js Test Runner, Browser Console |
| Version control | Git, GitHub |
| Documentation | Markdown, Mermaid |

### Key Verification Results

| Verification | Result |
|---|---|
| Week 04 laboratory checklist | PASS 161/161 |
| Capstone checklist | PASS 20/20 |
| Original logic tests | PASS 8/8 |
| TypeScript checking | PASS |
| Final production verification | 15 PASS + 1 indirect |
| Production application size | 144087 bytes |
| Week 05 protocol tests | PASS 10/10 |
| Week 05 application state tests | Reported PASS 13/13 |
| Week 05 sensor-to-actuator tests | Reported PASS 14/14 |
| Week 05 software testing | PASS 14/14 |
| AI-assisted learning activities | Completed 8/8 |
| AI knowledge check | 6/8 (75%) |

ผลการตรวจสอบมีทั้งหลักฐานจาก
Automated Tests, Compiler Output,
Browser Console, Hardware Observation
และการยืนยันของผู้ทดลอง

ผลการตรวจสอบบางรายการ
เป็นรายการย่อยหรือการทดสอบซ้ำ

จึงไม่นำมารวมเป็นจำนวน
Unique Test Cases ทั้งหมด

### Documented Limitations

- Volume NVS persistence: Not verified.
- Backlight NVS persistence: Not verified.
- Microphone laboratory adapted to IMU.
- Physical ES3C28P testing: Not performed.
- Code coverage: Not measured.
- Long-duration stability: Not tested.
- Original production build exit code: Not recorded.
- Firmware flashing: Not performed.

---

## Detailed Learning Portfolio

เนื้อหาส่วนถัดไปแสดงรายละเอียดการศึกษา
และผลการทดลองในแต่ละสัปดาห์

ตั้งแต่ Week 01 ถึง Week 05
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

### 3.1 Introduction

การศึกษาในสัปดาห์ที่ 3 มุ่งเน้นการพัฒนา Web Application
ที่สามารถสื่อสารกับอุปกรณ์ผ่านเว็บเบราว์เซอร์
โดยใช้ Web Serial และ Web Bluetooth
ร่วมกับ TypeScript และ Vite

จากการทดลองใน Week 01 และ Week 02
ได้ศึกษาการสร้าง User Interface การจัดการสถานะ
การแสดงข้อมูล JSON และการควบคุม Mock Device
ภายใน Web Application

สำหรับ Week 03 จะเปลี่ยนจากการจำลองข้อมูลภายในเว็บ
ไปสู่การรับส่งข้อมูลระหว่างโปรแกรมที่ทำงานแยกกัน
ผ่าน Virtual Serial Port โดยใช้ Python Fake Device

นอกจากนี้ยังศึกษา Bluetooth Low Energy (BLE)
โดยใช้ Smartphone เป็นอุปกรณ์สำหรับทดลอง
การเชื่อมต่อผ่าน Web Bluetooth API

กิจกรรมการทดลองใช้ Source Code ต้นฉบับ
จาก GitHub ของผู้สอนเป็นหลัก

### 3.2 Learning Objectives

- สามารถตรวจสอบ Development Environment ได้
- เข้าใจ DOM และ Event-Driven Programming
- สามารถจัดการ Application State ได้
- เข้าใจหลักการทำงานของ Virtual Serial Port
- สามารถใช้ Python จำลองอุปกรณ์ได้
- สามารถรับข้อมูลผ่าน Web Serial API ได้
- เข้าใจ Byte Stream และ Message Framing
- เข้าใจรูปแบบการสื่อสาร JSON-lines
- สามารถส่งคำสั่งควบคุมผ่าน Serial Port ได้
- เข้าใจหลักการทำงานของ Web Bluetooth
- เข้าใจ BLE GATT Service และ Characteristic
- สามารถพัฒนา Monitor and Control Dashboard ได้
- เข้าใจการจัดการ Connection และ Disconnection
- สามารถนำความรู้ไปประยุกต์ใช้กับ IoT และ Digital Twin ได้

### 3.3 Workshop Overview

| Workshop | Topic | Learning Focus |
|---|---|---|
| 01 | Getting Started | Development Environment |
| 02 | DOM and State | User Interface and Event Handling |
| 03 | Serial Plumbing | Virtual Serial Port and Python |
| 04 | Web Serial Read | Telemetry and JSON Parsing |
| 05 | Web Serial Write | Commands and Device Control |
| 06 | Web Bluetooth | BLE and GATT |
| 07 | Capstone Dashboard | Integrated Monitor and Control |

### 3.4 Learning Roadmap

```mermaid
flowchart TD
    A["Workshop 01: Getting Started"]
    A --> B["Workshop 02: DOM and State"]
    B --> C["Workshop 03: Serial Plumbing"]
    C --> D["Workshop 04: Web Serial Read"]
    D --> E["Workshop 05: Web Serial Write"]
    E --> G["Workshop 07: Capstone Dashboard"]
    B --> F["Workshop 06: Web Bluetooth"]
    F --> H["Week 04: Physical Hardware"]
    G --> H
```

### 3.5 Comparison of Week 01–03

| Component | Week 01 | Week 02 | Week 03 |
|---|---|---|---|
| Application | Device Dashboard | Monitor and Control | Device Dashboard |
| Language | JavaScript | TypeScript | TypeScript |
| Development Tool | Browser | Vite | Vite |
| Device | UI Simulation | Mock Transport | Python Fake Device |
| Communication | In-memory | In-memory | Virtual Serial Port |
| Data Format | JSON | JSON | JSON-lines |
| LED Control | ON/OFF | RGB Simulation | Serial Command |
| Sensor Data | Temperature | Audio Level | Simulated Telemetry |
| BLE | Not tested | API Detection | GATT Experiment |
| Actual Test Results | PASS 8/8 | PASS 12/12 | Pending |

### 3.6 Development Environment

จากการตรวจสอบเครื่องมือบนระบบปฏิบัติการ Windows
พบว่าเครื่องคอมพิวเตอร์มีเครื่องมือที่จำเป็น
สำหรับการทดลอง Week 03 อยู่แล้ว

#### 3.6.1 Actual Environment

| Component | Actual Version / Result |
|---|---|
| Operating System | Windows |
| PowerShell | 7.6.11 |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite+ CLI | v1.4.0 |
| Vite+ Managed Node.js | v26.15.0 |
| Python | 3.11.9 |
| pyserial | 3.5 |
| Virtual Serial Driver | Eltima Software |
| Virtual Serial Port Pair | COM3 and COM8 |
| Original Workshop Project | Found |
| package-lock.json | Found |

#### 3.6.2 Environment Verification

คำสั่งที่ใช้ตรวจสอบเครื่องมือ

```powershell
node --version

npm --version

vp --version

py -3.11 --version

py -3.11 -m pip show pyserial
```

ผลการตรวจสอบจริง

```text
Node.js: v26.13.0
npm: 11.6.4
Vite+: v1.4.0
Python: 3.11.9
pyserial: 3.5
```

จากผลการตรวจสอบพบว่าไม่จำเป็นต้องติดตั้ง
Node.js, npm, Python หรือ pyserial เพิ่มเติม

#### 3.6.3 Virtual Serial Port Verification

ตรวจสอบ Serial Port ที่มีอยู่บน Windows

```powershell
[System.IO.Ports.SerialPort]::GetPortNames()
```

Actual output:

```text
COM5
COM6
COM4
COM7
COM3
COM8
```

ตรวจสอบ Virtual Serial Device

```powershell
Get-PnpDevice -PresentOnly |
    Where-Object {
        $_.FriendlyName -match 'com0com|CNCA|CNCB|Virtual Serial|Eltima'
    } |
    Format-Table Status, FriendlyName -AutoSize
```

Actual output:

```text
Status FriendlyName
------ ------------
OK     ELTIMA Virtual Serial Port (COM3->COM8)
OK     ELTIMA Virtual Serial Port (COM8->COM3)
OK     Virtual Serial Bus Enumerator (Eltima Software)
```

ผลการตรวจสอบพบ Virtual Serial Port ของ Eltima
ที่ติดตั้งอยู่เดิมบนเครื่องคอมพิวเตอร์

จึงสามารถวางแผนใช้ COM3 และ COM8
แทนการติดตั้ง com0com เพิ่มเติม

#### 3.6.4 Virtual Serial Port Assignment

| Port | Assigned Application |
|---|---|
| COM3 | Python Fake Device |
| COM8 | Chrome Web Serial |

```mermaid
flowchart LR
    A["Python Fake Device"]
    A <--> B["COM3"]
    B <-->|Virtual Serial Cable| C["COM8"]
    C <--> D["Web Serial API"]
    D <--> E["TypeScript Application"]
```

การกำหนด COM Port ข้างต้นเป็นแผนการทดลอง
ยังไม่ได้เปิด Port หรือทดลองรับส่งข้อมูลจริง

### 3.7 Original Workshop Project

Source Code ต้นฉบับจาก GitHub ของผู้สอน

[Week 03 Application Project](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week03/workshops/week03-app)

จากการตรวจสอบพบ Source Code ของผู้สอน
อยู่ในเครื่องคอมพิวเตอร์แล้ว

#### 3.7.1 Project Configuration

| Parameter | Value |
|---|---|
| Project Name | week03-app |
| Project Version | 0.1.0 |
| Module Type | module |
| Vite Dependency | ^7.0.0 |
| TypeScript Dependency | ^5.6.0 |
| Web Serial Type Definitions | ^1.0.8 |
| Web Bluetooth Type Definitions | ^0.0.21 |

#### 3.7.2 Project Scripts

| Command | Responsibility |
|---|---|
| npm run dev | Start development server |
| npm run check | TypeScript type checking |
| npm run build | Production build |
| npm run preview | Preview production application |

จะใช้ Dependency ตามที่ผู้สอนกำหนด
โดยไม่อัปเกรดให้เหมือนกับโปรเจกต์ Week 02

### 3.8 System Architecture

```mermaid
flowchart TD
    U["User"]
    U <--> A["Web Application"]
    A <--> B["TypeScript Application Logic"]
    B <--> C["Communication Layer"]

    C <--> D["Web Serial"]
    C <--> E["Web Bluetooth"]

    D <--> F["Virtual COM Port"]
    F <--> G["Python Fake Device"]

    E <--> H["BLE GATT Server"]
    H <--> I["Smartphone"]
```

---

### 3.9 Workshop 01: Getting Started

#### 3.9.1 Introduction

Workshop 01 เป็นกิจกรรมเตรียมความพร้อม
สำหรับการพัฒนา Web Application
ที่สามารถเข้าถึงฮาร์ดแวร์ผ่าน Browser

กิจกรรมประกอบด้วยการตรวจสอบเครื่องมือ
การเปิด Development Server
การสลับ Workshop และการตรวจสอบ
Browser Hardware APIs

การทดลองใช้โปรเจกต์ week03-app
จาก Source Code ต้นฉบับของผู้สอน

#### 3.9.2 Learning Objectives

- ตรวจสอบ Development Environment
- ใช้งาน Vite Development Server
- เข้าใจการจัดโครงสร้างโปรแกรมแบบ Module
- สามารถสลับ Workshop ผ่าน main.ts
- ตรวจสอบ Web Serial API
- ตรวจสอบ Web Bluetooth API
- เข้าใจ Secure Context
- ตรวจสอบ Streams API

#### 3.9.3 Source Code

Source Code ต้นฉบับของผู้สอน

- [Workshop 01 Documentation](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/01-getting-started.md)
- [Environment Check Source Code](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/workshops/w01_env_check.ts)

ไฟล์หลักที่เกี่ยวข้อง

| File | Responsibility |
|---|---|
| src/main.ts | Workshop selection |
| src/workshops/w01_env_check.ts | Browser capability detection |
| src/lib/ui.ts | Shared UI components |
| src/styles.css | Shared application styling |
| package.json | Project configuration |
| package-lock.json | Dependency version locking |

#### 3.9.4 Software Architecture

```mermaid
flowchart TD
    A["Workshop Module"]
    A --> B["Shared Libraries"]
    B --> C["Browser Hardware APIs"]
    C --> D["Chromium Browser"]
    D --> E["Operating System Drivers"]
    E --> F["Physical or Simulated Device"]
```

Application ไม่ได้เข้าถึง Driver
ของระบบปฏิบัติการโดยตรง

การเข้าถึงอุปกรณ์ต้องดำเนินการผ่าน
Browser Hardware APIs ภายใต้ข้อกำหนด
ด้านความปลอดภัยและสิทธิ์ของผู้ใช้งาน

#### 3.9.5 Workshop Selection

โปรเจกต์ของผู้สอนใช้ main.ts
เป็นจุดเริ่มต้นสำหรับเลือก Workshop

```typescript
import "./styles.css";
import { run } from "./workshops/w01_env_check";

run();
```

คำสั่ง import ใช้นำฟังก์ชัน run()
จากโมดูล Workshop ที่ต้องการมาใช้งาน

แต่ละ Workshop ใช้ Dependency
และ Shared Library ร่วมกัน

แนวทางนี้ช่วยลดการสร้างโปรเจกต์ซ้ำ
และช่วยให้สามารถทดลองแต่ละบทได้อย่างต่อเนื่อง

#### 3.9.6 Development Workflow

```mermaid
sequenceDiagram
    participant U as Developer
    participant V as VS Code
    participant S as Vite Server
    participant B as Browser

    U->>S: npm run dev
    S->>B: Serve application
    U->>V: Edit main.ts
    V->>S: Save source file
    S->>B: Update application
    B->>B: Execute selected workshop
    B-->>U: Display capability results
```

Vite สามารถตรวจสอบการเปลี่ยนแปลง
ของ Source Code ระหว่างการพัฒนา

การอัปเดตอาจใช้ Hot Module Replacement
หรือการโหลดหน้าใหม่โดยอัตโนมัติ
ขึ้นอยู่กับ Module และ Configuration

#### 3.9.7 Browser Capability Detection

| Capability | Purpose |
|---|---|
| Web Serial | Detect serial communication API |
| Web Bluetooth | Detect Bluetooth Low Energy API |
| Secure Context | Verify trusted execution context |
| Streams API | Detect stream processing capability |

ตัวอย่างโค้ดเทียบเท่าสำหรับอธิบายหลักการ

```typescript
const capabilities = {
    serial: "serial" in navigator,
    bluetooth: "bluetooth" in navigator,
    secureContext: window.isSecureContext,
    streams: "ReadableStream" in window
};

console.table(capabilities);
```

การตรวจสอบดังกล่าวเป็นการตรวจพบ
API หรือความสามารถของ Browser

ยังไม่ได้ยืนยันว่าการเชื่อมต่อ
กับอุปกรณ์จริงสามารถทำงานได้สำเร็จ

#### 3.9.8 Environment Verdict

โปรแกรมตรวจสอบผลรวมของความสามารถ
ทั้งสี่รายการโดยใช้หลักการ every()

ตัวอย่างเพิ่มเติม

```typescript
const allPassed = Object
    .values(capabilities)
    .every(value => value === true);
```

```mermaid
flowchart TD
    A["Start Environment Check"]
    A --> B["Check Browser Capabilities"]
    B --> C{"All four checks passed?"}
    C -->|Yes| D["ready"]
    C -->|No| E["something is missing"]
    D --> F["Display results"]
    E --> F
```

#### 3.9.9 Secure Context

Browser Hardware APIs มีข้อกำหนด
ด้านความปลอดภัยในการเข้าถึงอุปกรณ์

| URL | General Secure Context Behavior |
|---|---|
| http://localhost:5173 | Trusted local context |
| HTTPS with valid certificate | Secure context |
| Ordinary HTTP LAN address | Generally not secure |

การใช้ localhost สำหรับ Development Server
ช่วยให้สามารถทดลอง Hardware APIs
โดยไม่ต้องจัดเตรียม HTTPS Server เพิ่มเติม

#### 3.9.10 Experimental Procedure

1. ตรวจสอบ Source Code ของผู้สอนในเครื่อง
2. เตรียมสำเนาโปรเจกต์ week03-app
3. ตรวจสอบ Dependency ตาม package-lock.json
4. เปิดโปรเจกต์ด้วย Visual Studio Code
5. เปิด Vite Development Server
6. ตรวจสอบ Workshop เริ่มต้น
7. เปลี่ยน main.ts ให้เลือก Workshop 01
8. ตรวจสอบการอัปเดตหน้าเว็บ
9. ตรวจสอบ Browser Capabilities
10. บันทึกและวิเคราะห์ผลการทดลอง

คำสั่งที่ใช้สำหรับโปรเจกต์

```powershell
npm list --depth=0

npm run dev
```

หากยังไม่มี Dependency ให้เตรียมด้วย npm ci
ตาม Lockfile ของผู้สอน

#### 3.9.11 Laboratory Results

การทดลอง Workshop 01 ดำเนินการบนระบบปฏิบัติการ
Windows เมื่อวันที่ 11 ธันวาคม 2026
โดยใช้โปรเจกต์ week03-app ของผู้สอน
และเครื่องมือที่ติดตั้งอยู่เดิม

##### Actual Test Results

| Test ID | Test Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| W01-T01 | Node.js and npm | Available | Available | PASS |
| W01-T02 | Start original application | Application opens | Application opened successfully | PASS |
| W01-T03 | Web Serial | yes | yes | PASS |
| W01-T04 | Web Bluetooth | yes | yes | PASS |
| W01-T05 | Secure Context | yes | yes | PASS |
| W01-T06 | Streams API | yes | yes | PASS |
| W01-T07 | Workshop switching | Automatic browser update | Automatic page reload | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Total Test Cases | 7 |
| Passed | 7 |
| Failed | 0 |
| Pending | 0 |
| Pass Rate | 100% |

ผลการทดลองผ่านครบทั้ง 7 รายการ
คิดเป็นร้อยละ 100 ของกรณีทดสอบที่กำหนด

```mermaid
xychart-beta
    title "Workshop 01 Laboratory Results"
    x-axis ["Passed", "Failed", "Pending"]
    y-axis "Number of Tests" 0 --> 7
    bar [7, 0, 0]
```

ผลการทดสอบครอบคลุมการตรวจสอบเครื่องมือ
การเปิด Application การตรวจพบ Browser APIs
และการสลับ Workshop

ยังไม่ครอบคลุมการรับส่งข้อมูลกับอุปกรณ์จริง

#### 3.9.12 Installed Dependencies

ตรวจสอบ Dependency ที่ติดตั้งภายในโปรเจกต์
ด้วยคำสั่ง

```powershell
npm list --depth=0
```

Actual output:

```text
week03-app@0.1.0
+-- @types/w3c-web-serial@1.0.8
+-- @types/web-bluetooth@0.0.21
+-- typescript@5.9.3
`-- vite@7.3.7
```

##### Actual Development Environment

| Component | Actual Version |
|---|---|
| PowerShell | 7.6.11 |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Project | week03-app@0.1.0 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Web Serial Type Definitions | 1.0.8 |
| Web Bluetooth Type Definitions | 0.0.21 |
| Python | 3.11.9 |
| pyserial | 3.5 |

##### Dependency Comparison

| Package | package.json Requirement | Installed Version |
|---|---|---|
| vite | ^7.0.0 | 7.3.7 |
| typescript | ^5.6.0 | 5.9.3 |
| @types/w3c-web-serial | ^1.0.8 | 1.0.8 |
| @types/web-bluetooth | ^0.0.21 | 0.0.21 |

เวอร์ชันที่ติดตั้งอยู่ในช่วงที่กำหนด
ใน package.json ของผู้สอน

โปรเจกต์ Week 03 ใช้ Dependency
ของตนเองแยกจากโปรเจกต์ Week 02
จึงไม่จำเป็นต้องใช้ Vite และ TypeScript
เวอร์ชันเดียวกัน

##### Development Server Verification

เปิด Development Server ด้วยคำสั่ง

```powershell
npm run dev
```

Actual output:

```text
> week03-app@0.1.0 dev
> vite

VITE v7.3.7 ready in 280 ms

Local: http://localhost:5173/
Network: use --host to expose
press h + enter to show help
```

| Parameter | Actual Result |
|---|---|
| Development Server | Vite |
| Vite Version | 7.3.7 |
| Reported Ready Time | 280 ms |
| Local URL | http://localhost:5173/ |
| Local Port | 5173 |
| Server Startup | PASS |

เวลา 280 ms เป็นระยะเวลาเตรียมความพร้อม
ของ Development Server ตามรายงานของ Vite
ไม่ใช่เวลาโหลดหน้าเว็บหรือเวลาเชื่อมต่อฮาร์ดแวร์

##### Workshop Switching Verification

Source Code เริ่มต้นของผู้สอน
เลือก Workshop 02 ดังนี้

```typescript
import "./styles.css";

import { run } from "./workshops/w02_dom_basics";

run();
```

จากนั้นเปลี่ยน Workshop เป็น Workshop 01

```typescript
import "./styles.css";

import { run } from "./workshops/w01_env_check";

run();
```

หลังบันทึก Source Code
พบข้อความจาก Vite ดังนี้

```text
10:57:11 AM [vite] (client) page reload src/main.ts
```

ผลการทดลองยืนยันว่า Vite ตรวจพบ
การเปลี่ยนแปลงของไฟล์ main.ts
และโหลดหน้าเว็บใหม่โดยอัตโนมัติ

```mermaid
sequenceDiagram
    participant U as Developer
    participant F as main.ts
    participant V as Vite Server
    participant B as Browser

    U->>F: Select Workshop 01
    U->>F: Save file
    F->>V: Source file changed
    V->>B: Trigger page reload
    B->>B: Execute w01_env_check
    B-->>U: Display environment result
```

จากหลักฐาน Console Output
การอัปเดตครั้งนี้เป็น Automatic Page Reload

ไม่ได้ระบุว่าเป็น Hot Module Replacement
ในระดับ Module โดยตรง

#### 3.9.13 Environment Result

ผลการตรวจสอบ Browser Capabilities
จากการทดลอง Workshop 01

| Capability | Actual Result | Status |
|---|---|---|
| Web Serial | yes | PASS |
| Web Bluetooth | yes | PASS |
| Secure Context | yes | PASS |
| Streams API | yes | PASS |
| Environment Verdict | ready | PASS |

ตัวอย่างการแทนผลตรวจสอบในรูปแบบ JSON
เพื่ออธิบายข้อมูลที่ได้รับจากหน้าเว็บ

```json
{
    "webSerial": true,
    "webBluetooth": true,
    "secureContext": true,
    "streamsAPI": true,
    "environmentStatus": "ready"
}
```

JSON ข้างต้นเป็นการจัดรูปแบบผลการทดลอง
สำหรับรายงาน ไม่ใช่ Console Output
ที่คัดลอกจากโปรแกรมโดยตรง

##### Environment Decision

```mermaid
flowchart TD
    A["Start Environment Check"]

    A --> B["Web Serial: yes"]
    B --> C["Web Bluetooth: yes"]
    C --> D["Secure Context: yes"]
    D --> E["Streams API: yes"]

    E --> F{"All checks passed?"}

    F -->|Yes| G["Environment: ready"]
    F -->|No| H["Something is missing"]
```

ผลการตรวจสอบจริงแสดงสถานะ ready
ซึ่งสอดคล้องกับการตรวจพบความสามารถ
ของ Browser ครบทั้งสี่รายการ

##### Hardware Communication Boundary

| Verification | Actual Result |
|---|---|
| Browser Capabilities | PASS (4/4) |
| Environment Verdict | ready |
| Virtual Serial Port Detection | COM3 and COM8 detected |
| Virtual Serial Port Open | Not tested |
| Serial Data Read | Not tested |
| Serial Data Write | Not tested |
| BLE Device Selection | Not tested |
| GATT Connection | Not tested |
| Physical Hardware Control | Not tested |

การตรวจพบ API และ Virtual Serial Port
เป็นการยืนยันความพร้อมเบื้องต้น

ยังไม่สามารถใช้ยืนยันการรับส่งข้อมูลจริง
ผ่าน Serial Port หรือ BLE ได้

#### 3.9.14 Discussion

ผลการทดลอง Workshop 01 แสดงให้เห็นว่า
เครื่องมือสำหรับพัฒนา Web Application
สามารถทำงานร่วมกับ Source Code ของผู้สอนได้

การใช้ Vite และ TypeScript ช่วยจัดการ
โครงสร้างโปรแกรมแบบ Module
และ Dependency ของโปรเจกต์

การกำหนด main.ts ให้เป็นจุดเลือก Workshop
ช่วยให้สามารถทดลองกิจกรรมทั้งเจ็ดบท
ภายในโปรเจกต์เดียวกันได้

จากผลการทดลองสลับ Workshop
พบว่า Vite สามารถตรวจพบการเปลี่ยนแปลง
ของ Source Code และโหลดหน้าเว็บใหม่
โดยไม่ต้องเริ่ม Development Server ใหม่

ผลการตรวจสอบ Browser Capabilities
ยืนยันว่า Browser มีความสามารถพื้นฐาน
สำหรับทดลอง Web Serial และ Web Bluetooth

การใช้ localhost ทำให้ Application
ทำงานภายใต้ Secure Context
ตามเงื่อนไขของ Browser

อย่างไรก็ตาม ความสามารถของ API
ไม่ได้หมายความว่าการเชื่อมต่อ Device
จะสำเร็จในทุกกรณี

การเลือก Port การขอสิทธิ์ การเปิด Stream
การจัดการ Protocol และการรับส่งข้อมูล
ยังต้องได้รับการตรวจสอบเพิ่มเติม

##### Learning Reflection

จากการทดลองทำให้เข้าใจการจัดโครงสร้าง
โปรแกรม TypeScript แบบ Module
การเลือก Entry Point และการใช้ Shared Library

นอกจากนี้ยังเข้าใจความสำคัญ
ของการตรวจสอบ Browser Capabilities
ก่อนเริ่มพัฒนา Application
ที่ต้องสื่อสารกับอุปกรณ์จริง

แนวทางดังกล่าวสามารถนำไปใช้
เตรียมกิจกรรมปฏิบัติการด้าน IoT
ไมโครคอนโทรลเลอร์ และ Digital Twin
โดยตรวจสอบเครื่องมือก่อนเริ่มทดลอง
เพื่อลดปัญหาที่เกิดจาก Development Environment

#### 3.9.15 Laboratory Conclusion

การทดลอง Workshop 01: Getting Started
ดำเนินการสำเร็จ

สามารถเปิดโปรเจกต์ week03-app
ด้วย Vite 7.3.7 และ TypeScript 5.9.3

Development Server สามารถเปิดทำงานได้
โดยรายงานเวลาเตรียมความพร้อม 280 ms

การสลับ Workshop ผ่าน main.ts
ทำให้ Browser โหลดหน้าเว็บใหม่โดยอัตโนมัติ

Browser ผ่านการตรวจสอบความสามารถ
ครบทั้งสี่รายการ และแสดงสถานะ ready

ผลการทดสอบผ่านครบทั้ง 7 รายการ
คิดเป็นร้อยละ 100 ของกรณีทดสอบที่กำหนด

**Workshop 01: PASS (7/7)**

**Browser Capabilities: PASS (4/4)**

**Environment Verdict: ready**

**Development Server: PASS**

**Automatic Page Reload: PASS**

**Serial Communication: NOT TESTED**

**BLE Communication: NOT TESTED**

---

#### 3.9.12 Installed Dependencies

| Package | Actual Version |
|---|---|
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite | Pending |
| TypeScript | Pending |
| Web Serial Type Definitions | Pending |
| Web Bluetooth Type Definitions | Pending |

#### 3.9.13 Environment Result

| Verification | Actual Result |
|---|---|
| Browser Capabilities | Pending |
| Environment Verdict | Pending |
| Virtual Serial Communication | Not tested |
| BLE Connection | Not tested |

#### 3.9.14 Discussion

Workshop 01 แสดงให้เห็นความสำคัญ
ของการตรวจสอบความพร้อมของ Browser
ก่อนดำเนินการเชื่อมต่ออุปกรณ์

การตรวจพบ API เป็นเงื่อนไขเบื้องต้น
สำหรับการพัฒนา Application

การเลือกอุปกรณ์ การขอสิทธิ์
การเปิดการเชื่อมต่อ และการรับส่งข้อมูล
ยังต้องตรวจสอบเพิ่มเติมใน Workshop ถัดไป

ผลการวิเคราะห์จากการทดลองจริง
จะเพิ่มเติมหลังจากดำเนินกิจกรรมสำเร็จ

#### 3.9.15 Laboratory Conclusion

ผลการทดลอง Workshop 01: Pending


---

### 3.10 Workshop 02: DOM and State

#### 3.10.1 Introduction

Workshop 02 มุ่งเน้นการพัฒนา User Interface
สำหรับระบบ Monitor and Control
โดยใช้ DOM และ Event-Driven Programming

กิจกรรมนี้ใช้ TypeScript และ Shared UI Library
ในการสร้างส่วนติดต่อผู้ใช้
โดยไม่จำเป็นต้องใช้ JavaScript Framework

โปรแกรมยังทำงานภายใน Browser
และไม่ได้เชื่อมต่อฮาร์ดแวร์จริง

องค์ประกอบของ Control Panel
จะถูกนำไปใช้ในการทดลองสื่อสารกับอุปกรณ์
ใน Workshop ถัดไป

#### 3.10.2 Learning Objectives

- เข้าใจ Document Object Model
- เข้าใจ Event-Driven Programming
- เข้าใจการใช้ Callback Function
- สามารถจัดการ Connection State
- ศึกษาการทำงานของ Color Picker
- เข้าใจการแสดงสีด้วย Hexadecimal และ RGB
- สามารถ Normalize ข้อมูลสำหรับ Gauge
- เข้าใจการใช้ Event Log
- ศึกษาการนำ Shared UI Components กลับมาใช้

#### 3.10.3 Original Source Code

Source Code ต้นฉบับของผู้สอน

- [Workshop 02 Documentation](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/02-dom-basics.md)
- [Workshop 02 Source Code](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/workshops/w02_dom_basics.ts)
- [Shared UI Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/ui.ts)

ไฟล์ภายในโปรเจกต์ทดลอง

| File | Responsibility |
|---|---|
| src/main.ts | Workshop selection |
| src/workshops/w02_dom_basics.ts | Workshop logic |
| src/lib/ui.ts | Shared DOM components |
| src/styles.css | Shared visual styles |

#### 3.10.4 Development Environment

| Component | Actual Version |
|---|---|
| Operating System | Windows |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Project | week03-app@0.1.0 |

ใช้ Development Environment ที่ตรวจสอบแล้ว
จาก Workshop 01 โดยไม่จำเป็นต้องติดตั้งซ้ำ

#### 3.10.5 Workshop Selection

เลือก Workshop 02 ผ่านไฟล์ main.ts

```typescript
import "./styles.css";

import { run } from "./workshops/w02_dom_basics";

run();
```

โปรเจกต์ใช้ฟังก์ชัน run()
เป็นจุดเริ่มต้นของแต่ละ Workshop

#### 3.10.6 Application Architecture

```mermaid
flowchart TD
    A["main.ts"]
    A --> B["Workshop 02"]
    B --> C["run()"]
    C --> D["Shared UI Library"]

    D --> E["Connection Panel"]
    D --> F["LED Color Panel"]
    D --> G["Level Panel"]
    D --> H["Log Panel"]

    E --> I["DOM"]
    F --> I
    G --> I
    H --> I

    I --> J["Browser Rendering"]
```

Shared UI Library ทำหน้าที่สร้าง DOM Elements
และจัดเตรียมฟังก์ชันสำหรับปรับปรุงการแสดงผล

Workshop Logic ทำหน้าที่กำหนดพฤติกรรม
ของแต่ละ Component

#### 3.10.7 Shared UI Components

| Component | Responsibility |
|---|---|
| el | Create DOM element |
| title | Display workshop title |
| panel | Group interface elements |
| grid | Arrange panels |
| button | Handle click event |
| status | Display connection state |
| swatch | Display selected color |
| colorField | Receive color input |
| gauge | Display normalized level |
| slider | Receive numeric input |
| logBox | Display event messages |

การใช้ Shared UI Components
ช่วยลดการเขียน Source Code ซ้ำ
และทำให้สามารถนำ UI ไปใช้
ใน Workshop อื่นได้

#### 3.10.8 Document Object Model

DOM เป็นโครงสร้างที่ Browser ใช้แทน
องค์ประกอบภายในเอกสาร HTML

JavaScript และ TypeScript สามารถเข้าถึง
สร้าง และปรับปรุง DOM Elements
เพื่อให้หน้าเว็บตอบสนองต่อผู้ใช้งาน

ตัวอย่างเพิ่มเติมสำหรับอธิบายหลักการ

```typescript
const message = document.createElement("p");

message.textContent = "ND02 Workshop 02";

document.body.append(message);
```

| Method or Property | Purpose |
|---|---|
| createElement | Create HTML element |
| textContent | Update text |
| append | Add element to DOM |
| className | Define CSS class |
| style | Change visual appearance |

#### 3.10.9 Event-Driven Programming

โปรแกรมใช้แนวคิด Event-Driven Programming
ในการตอบสนองต่อการกระทำของผู้ใช้

```mermaid
flowchart LR
    A["User Action"]
    A --> B["DOM Event"]
    B --> C["Callback"]
    C --> D["Component State"]
    D --> E["DOM Update"]
    E --> F["Browser Repaint"]
```

เมื่อผู้ใช้งานกดปุ่มหรือปรับค่าบนหน้าเว็บ
Browser จะเรียก Callback ที่เกี่ยวข้อง

Application จึงสามารถปรับปรุงการแสดงผล
ตามเหตุการณ์ที่เกิดขึ้นได้

#### 3.10.10 Callback Function

Callback Function เป็นฟังก์ชันที่ถูกส่ง
ไปเป็น Parameter ของฟังก์ชันอื่น

ตัวอย่างเพิ่มเติม

```typescript
function executeTask(
    callback: () => void
): void {
    callback();
}

executeTask(() => {
    console.log("Task completed");
});
```

ในโปรเจกต์ของผู้สอน
Shared UI Library ใช้ Callback
สำหรับรับเหตุการณ์จาก Button,
Color Picker และ Slider

แนวคิดนี้เป็นพื้นฐานสำคัญ
สำหรับการรับ Telemetry และ Event
จากระบบสื่อสารใน Workshop ถัดไป

#### 3.10.11 Connection State

Workshop 02 จำลองการเชื่อมต่อด้วย Stub

| Action | Expected Status |
|---|---|
| Initial state | disconnected |
| Connect stub | connected |
| Disconnect | disconnected |

```mermaid
stateDiagram-v2
    [*] --> Disconnected

    Disconnected --> Connected: Connect stub
    Connected --> Disconnected: Disconnect
```

สถานะ connected ใน Workshop นี้
เป็นสถานะของ User Interface เท่านั้น

ไม่มีการเปิด Serial Port
หรือเชื่อมต่อ BLE Device

#### 3.10.12 LED Color Control

Color Picker ใช้เลือกสี RGB
และแสดงผลในรูปแบบ Hexadecimal

| Color | Hexadecimal | R | G | B |
|---|---|---:|---:|---:|
| Red | #ff0000 | 255 | 0 | 0 |
| Green | #00ff00 | 0 | 255 | 0 |
| Blue | #0000ff | 0 | 0 | 255 |
| Yellow | #ffff00 | 255 | 255 | 0 |
| White | #ffffff | 255 | 255 | 255 |
| Black | #000000 | 0 | 0 | 0 |

```mermaid
sequenceDiagram
    participant U as User
    participant P as Color Picker
    participant C as Callback
    participant S as Swatch
    participant L as Log

    U->>P: Select color
    P->>C: Input event
    C->>S: Update color
    C->>L: Write simulated TX message
```

การเลือกสีทำให้ Swatch เปลี่ยนตาม
และสร้างข้อความ TX ใน Event Log

ตัวอย่างข้อความที่คาดหวัง

```text
→ led #ff0000
→ led #00ff00
→ led #0000ff
```

ข้อความข้างต้นเป็นตัวอย่างผลที่คาดหวัง
ยังไม่ใช่ Log ที่บันทึกจากการทดลองจริง

#### 3.10.13 Hexadecimal Color Representation

รหัสสีแบบ Hexadecimal มีรูปแบบ

```text
#RRGGBB
```

แต่ละ Channel มีค่าระหว่าง 00 ถึง FF
หรือ 0 ถึง 255 ในระบบเลขฐานสิบ

ตัวอย่างเพิ่มเติมสำหรับการแปลงสี

```typescript
const hex = "#ff8000";

const red = parseInt(hex.slice(1, 3), 16);
const green = parseInt(hex.slice(3, 5), 16);
const blue = parseInt(hex.slice(5, 7), 16);

console.log(red, green, blue);
```

Expected output:

```text
255 128 0
```

การแปลงค่า RGB จะมีความสำคัญ
เมื่อส่งคำสั่งควบคุม LED
ผ่าน Serial Protocol ใน Workshop 05

#### 3.10.14 Level Gauge and Normalization

Slider ของ Workshop 02
กำหนดค่าระหว่าง 0 ถึง 100

Gauge รับค่าระหว่าง 0 ถึง 1

จึงต้องแปลงค่าด้วยการ Normalize

$$
L = \frac{x}{100}
$$

เมื่อ x คือค่าจาก Slider
และ L คือค่าที่ Normalize แล้ว

| Slider Value | Normalized Value | Gauge Width |
|---:|---:|---:|
| 0 | 0.00 | 0% |
| 25 | 0.25 | 25% |
| 50 | 0.50 | 50% |
| 75 | 0.75 | 75% |
| 100 | 1.00 | 100% |

```mermaid
flowchart LR
    A["Drive Slider"]
    A --> B["Input Event"]
    B --> C["Convert to Number"]
    C --> D["Divide by 100"]
    D --> E["Normalized Level"]
    E --> F["Gauge Width"]
```

ตัวอย่างเสริมสำหรับอธิบายการ Normalize

```typescript
function normalize(value: number): number {
    return value / 100;
}

console.log(normalize(75));
```

Expected output:

```text
0.75
```

Shared Gauge Component จำกัดค่าที่รับ
ให้อยู่ในช่วง 0 ถึง 1
ก่อนกำหนดความกว้างของแถบแสดงผล

#### 3.10.15 Initial Value Observation

Drive Slider ถูกกำหนดค่าเริ่มต้นเป็น 30

อย่างไรก็ตาม Gauge จะได้รับค่าใหม่
เมื่อ Callback ของ Slider ถูกเรียก

Source Code ไม่ได้เรียก Callback
เพื่อกำหนด Gauge ให้ตรงกับค่าเริ่มต้น
ขณะสร้าง Slider โดยตรง

จึงต้องตรวจสอบการแสดงผลก่อนและหลัง
เกิด Input Event ในการทดลองจริง

ยังไม่ได้แก้ไข Source Code
เพื่อเปลี่ยนพฤติกรรมนี้

#### 3.10.16 Event Log

Shared UI Library รองรับข้อความ
สามประเภท ได้แก่ TX, RX และ SYS

| Log Type | Prefix | Purpose |
|---|---|---|
| tx | → | Outgoing command |
| rx | ← | Incoming data |
| sys | ! | System message |

การแสดง Event Log ช่วยให้ผู้พัฒนา
ติดตามพฤติกรรมของ Application
และตรวจสอบการทำงานของ Callback

Workshop 02 ใช้ข้อความ TX แบบจำลอง
โดยยังไม่มีการส่งข้อมูลผ่าน Serial Port

#### 3.10.17 Comparison with Week 02

| Feature | Week 02 Application | Workshop 02 |
|---|---|---|
| Connection | Mock transport | Stub |
| LED Color | Requested and confirmed | Selected color |
| Command | Apply button | Color input callback |
| Device Shadow | Implemented | Not implemented |
| Level | Simulated audio level | Drive slider |
| Disconnected Control | Partially disabled | Local controls available |
| Communication | In-memory simulation | Local UI only |

Workshop 02 เน้นพื้นฐาน DOM
และ Event-Driven Programming

ยังไม่ได้ออกแบบ Device Shadow
หรือกลไกยืนยันผลจากอุปกรณ์

#### 3.10.18 Experimental Procedure

1. เปิดโปรเจกต์ week03-app
2. เปิด Vite Development Server
3. เลือก Workshop 02 ผ่าน main.ts
4. ตรวจสอบการแสดง Control Panel
5. กด Connect (stub)
6. ตรวจสอบ Connection Status
7. ตรวจสอบ System Log
8. ทดลองเปลี่ยนสี LED
9. ตรวจสอบสี Swatch
10. ตรวจสอบ TX Log
11. ทดลองปรับ Drive Slider
12. ตรวจสอบการแสดง Level Gauge
13. กด Disconnect
14. ตรวจสอบการทำงานขณะ Disconnected
15. บันทึกผลการทดลองจริง

#### 3.10.19 Laboratory Results

| Test ID | Test Description | Expected Result | Actual Result |
|---|---|---|---|
| W02-T01 | Open Workshop 02 | Control panel displayed | Pending |
| W02-T02 | Connect stub | Status becomes connected | Pending |
| W02-T03 | Connect system log | SYS log displayed | Pending |
| W02-T04 | Change LED color | Swatch updated | Pending |
| W02-T05 | Color command log | TX log displayed | Pending |
| W02-T06 | Drive slider | Gauge updated | Pending |
| W02-T07 | Disconnect | Status becomes disconnected | Pending |
| W02-T08 | Controls while disconnected | Local controls remain functional | Pending |

W02-T01 ถึง W02-T06 ครอบคลุม
สาระสำคัญตาม Checkpoint ของผู้สอน

W02-T07 และ W02-T08
เป็นการตรวจสอบเพิ่มเติม
ตามพฤติกรรมของ Source Code

#### 3.10.20 Additional Observations

| Observation | Actual Result |
|---|---|
| Initial Drive Slider value | Pending |
| Initial Gauge display | Pending |
| Gauge at Drive 0 | Pending |
| Gauge at Drive 50 | Pending |
| Gauge at Drive 100 | Pending |
| LED color after Disconnect | Pending |
| Drive Slider after Disconnect | Pending |

#### 3.10.21 Discussion

Workshop 02 แสดงหลักการสร้าง User Interface
ที่ตอบสนองต่อเหตุการณ์ของผู้ใช้งาน

การใช้ Shared UI Library ช่วยให้
สามารถนำ Component กลับมาใช้ได้
และแยก Logic ของ Application
ออกจากรายละเอียดการสร้าง DOM

แนวคิด Event-Driven Programming
สามารถเชื่อมโยงกับการเขียนโปรแกรม
ระบบสมองกลฝังตัวที่ตอบสนองต่อเหตุการณ์

ผลการวิเคราะห์จากการทดลองจริง
จะเพิ่มเติมหลังจากดำเนินการครบตามแผน

#### 3.10.22 Laboratory Conclusion

ผลการทดลอง Workshop 02: Pending

Physical Hardware Communication: Not tested

---

### 3.11 Workshop 03: Serial Plumbing

#### 3.11.1 Introduction

Workshop 03 มุ่งเน้นการสร้างช่องทางสื่อสาร
ระหว่าง Web Application และ Device

การทดลองใช้ Python Fake Device
ทำหน้าที่จำลองไมโครคอนโทรลเลอร์
และใช้ Virtual Serial Port
เป็นช่องทางรับส่งข้อมูล

กิจกรรมนี้แตกต่างจาก Workshop 02
ซึ่งเป็นการจำลองการทำงานภายใน Browser

Workshop 03 มีการรับส่งข้อมูล
ผ่าน Serial Interface ของระบบปฏิบัติการจริง

อย่างไรก็ตาม ข้อมูลยังถูกสร้างจากโปรแกรม Python
ไม่ได้มาจากเซนเซอร์หรือ ESP32-S3 จริง

#### 3.11.2 Learning Objectives

- เข้าใจหลักการ Virtual Serial Port
- เข้าใจการสื่อสารแบบ Full Duplex
- สามารถใช้งาน Python Fake Device
- เข้าใจการเปิด Serial Port ผ่าน Browser
- เข้าใจ Byte Stream และ Text Decoding
- เข้าใจ JSON-lines Protocol
- สามารถตรวจสอบ Raw Telemetry
- เข้าใจ Sequence Number และ Timestamp
- สามารถวิเคราะห์ช่องทางสื่อสารเบื้องต้น

#### 3.11.3 Original Source Code

ใช้ Source Code ต้นฉบับของผู้สอน

- [Workshop 03 Documentation](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/03-serial-plumbing.md)
- [Python Fake Device](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/device/fake_device.py)
- [Raw Console](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/workshops/w03_raw_console.ts)
- [Web Serial Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/serial.ts)

| File | Responsibility |
|---|---|
| device/fake_device.py | Simulated device |
| src/main.ts | Workshop selection |
| src/workshops/w03_raw_console.ts | Raw serial console |
| src/lib/serial.ts | Serial communication |
| src/lib/ui.ts | Shared UI components |

การทดลองใช้ Source Code ของผู้สอน
โดยปรับเฉพาะ Workshop Selection
และหมายเลข COM Port ที่ใช้รันโปรแกรม

#### 3.11.4 Development Environment

| Component | Actual Version / Configuration |
|---|---|
| Operating System | Windows |
| PowerShell | 7.6.11 |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Python | 3.11.9 |
| pyserial | 3.5 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Virtual Serial Driver | Eltima |
| Virtual Serial Pair | COM3 and COM8 |

ใช้เครื่องมือที่ผ่านการตรวจสอบแล้ว
จาก Development Environment และ Workshop 01

ไม่จำเป็นต้องติดตั้ง Python, pyserial
หรือ Virtual Serial Driver เพิ่มเติม

#### 3.11.5 Virtual Serial Port

Virtual Serial Port Pair ทำหน้าที่เสมือน
สายสื่อสาร Serial ที่มีปลายสองด้าน

ข้อมูลที่เขียนจาก Port ด้านหนึ่ง
สามารถรับได้จาก Port อีกด้านหนึ่ง

Virtual Serial Driver ที่ติดตั้งอยู่เดิม
เป็น Eltima Software

จึงเลือกใช้ Eltima แทน com0com
ตามทางเลือกที่ระบุในเอกสารผู้สอน

| Port | Assigned Application |
|---|---|
| COM3 | Python Fake Device |
| COM8 | Browser Web Serial |

```mermaid
flowchart LR
    A["Python Fake Device"]
    A <--> B["COM3"]
    B <-->|Eltima Virtual Cable| C["COM8"]
    C <--> D["Web Serial API"]
    D <--> E["Raw Console"]
```

Python และ Browser ต้องเปิดคนละ Port
ภายในคู่ Virtual Serial Port เดียวกัน

#### 3.11.6 Serial Configuration

| Parameter | Default Configuration |
|---|---|
| Baud Rate | 115200 |
| Data Bits | 8 |
| Parity | None |
| Stop Bits | 1 |
| Read Timeout | 0.1 second |
| Telemetry Rate | 5 Hz |
| Communication | Full Duplex |
| Protocol | JSON-lines |

ค่าความถี่ 5 Hz เป็นค่าที่กำหนด
ในโปรแกรม Fake Device

ยังไม่ได้วัดอัตราการส่งข้อมูลจริง

#### 3.11.7 Python Fake Device

Fake Device ทำหน้าที่จำลองอุปกรณ์
ที่สามารถสร้างข้อมูล Telemetry
และรับคำสั่งควบคุมผ่าน Serial Port

| Component | Responsibility |
|---|---|
| argparse | Read command-line arguments |
| serial | Serial communication |
| math | Generate waveform |
| random | Generate noise |
| json | Encode and decode messages |
| time | Timing and timestamp |
| seq | Telemetry sequence |
| led_state | Simulated RGB state |
| buf | Incoming message buffer |

```mermaid
flowchart TD
    A["Start Fake Device"]
    A --> B["Open COM3"]
    B --> C["Initialize state"]
    C --> D{"Time to send?"}

    D -->|Yes| E["Generate telemetry"]
    E --> F["Encode JSON"]
    F --> G["Write Serial"]
    G --> H["Increment sequence"]

    H --> I["Check incoming commands"]
    D -->|No| I

    I --> J{"Command received?"}
    J -->|Yes| K["Process command"]
    K --> D
    J -->|No| D
```

Fake Device สามารถรับส่งข้อมูล
ผ่าน Serial Port เดียวกันได้

อย่างไรก็ตาม Workshop 03 เน้นการตรวจสอบ
เส้นทางรับข้อมูลจาก Device ไปยัง Browser

#### 3.11.8 Telemetry Signal Generation

จาก Source Code ผู้สอนกำหนดให้ Level
เปลี่ยนแปลงตามฟังก์ชันไซน์ร่วมกับ Random Noise

$$
L(t)=0.5+0.4\sin(2t)+\varepsilon
$$

| Parameter | Value |
|---|---|
| Offset | 0.5 |
| Amplitude | 0.4 |
| Angular Frequency | 2 rad/s |
| Noise Range | -0.05 to 0.05 |
| Output Range | 0–1 |
| Decimal Precision | 3 digits |

โปรแกรมจำกัดค่า Level ให้อยู่ในช่วง 0–1
ก่อนนำไปสร้าง Telemetry

ข้อมูลดังกล่าวเป็นข้อมูลจำลอง
ไม่ได้มาจากการตรวจวัดเซนเซอร์จริง

ตัวอย่างเสริมสำหรับอธิบายหลักการ
จำกัดช่วงข้อมูล

```python
def clamp_level(value):
    return round(max(0.0, min(1.0, value)), 3)
```

ตัวอย่างนี้ใช้ประกอบการศึกษา
ไม่ได้เพิ่มลงใน Source Code ผู้สอน

#### 3.11.9 Telemetry Rate

Fake Device กำหนด Telemetry Rate
เริ่มต้นเป็น 5 Hz

ความสัมพันธ์ระหว่างความถี่และคาบเวลาคือ

$$
T=\frac{1}{f}
$$

เมื่อกำหนดความถี่เป็น 5 Hz

$$
T=\frac{1}{5}=0.2\ seconds
$$

| Telemetry Rate | Nominal Period |
|---:|---:|
| 1 Hz | 1000 ms |
| 5 Hz | 200 ms |
| 10 Hz | 100 ms |
| 20 Hz | 50 ms |

ค่าดังกล่าวเป็นค่าจากการคำนวณ
ไม่ใช่ผลการวัด Sampling Rate จริง

#### 3.11.10 JSON-lines Protocol

JSON-lines ใช้ JSON Object
หนึ่งข้อความต่อหนึ่งบรรทัด

จุดสิ้นสุดของข้อความกำหนดด้วย newline

ตัวอย่างข้อมูล Telemetry สำหรับการอธิบาย

```json
{"type":"telemetry","seq":25,"level":0.75,"ts_ms":1796960000000}
```

| Field | Type | Description |
|---|---|---|
| type | string | Message type |
| seq | number | Sequence number |
| level | number | Normalized telemetry level |
| ts_ms | number | Device timestamp in milliseconds |

ตัวอย่าง JSON ข้างต้นเป็นข้อมูลสมมติ
ไม่ใช่ผลที่คัดลอกจากการทดลองจริง

```mermaid
flowchart LR
    A["Python Dictionary"]
    A --> B["JSON Encoding"]
    B --> C["Append newline"]
    C --> D["Encode to Bytes"]
    D --> E["Serial COM3"]
    E --> F["Serial COM8"]
    F --> G["Browser"]
```

#### 3.11.11 Web Serial Library

ไฟล์ serial.ts ทำหน้าที่จัดการ
การเชื่อมต่อ Serial Port
และการรับส่งข้อมูลในรูปแบบ Stream

| API or Function | Responsibility |
|---|---|
| requestPort | Request serial device |
| port.open | Open serial port |
| TextDecoderStream | Decode incoming bytes |
| TextEncoderStream | Encode outgoing text |
| reader.read | Read incoming data |
| buffer | Accumulate incomplete messages |
| onLine | Deliver complete line |
| write | Send text with newline |
| close | Close connection |

การแยก Serial Library ออกจาก Workshop
ช่วยให้สามารถนำการสื่อสารไปใช้
ใน Workshop อื่นได้

#### 3.11.12 Byte Stream and Message Framing

ข้อมูลที่ได้รับจาก Serial Port
อาจมาเป็นหลาย Chunk

Application จึงต้องสะสมข้อมูล
จนพบตัวกำหนดจุดสิ้นสุดของข้อความ

```mermaid
flowchart TD
    A["Incoming Serial Bytes"]
    A --> B["Decode Text"]
    B --> C["Append to Buffer"]
    C --> D{"Newline found?"}

    D -->|No| E["Wait for next chunk"]
    E --> A

    D -->|Yes| F["Extract complete line"]
    F --> G["Invoke onLine callback"]
    G --> H["Display raw message"]
    H --> D
```

Source Code ต้นฉบับใช้ newline
ในการแยกข้อความแต่ละบรรทัด

Workshop 03 ยังไม่ได้ Parse JSON
เพื่อแสดงค่าบน Gauge

#### 3.11.13 Raw Serial Console

Raw Console ทำหน้าที่แสดงข้อมูล
ที่รับผ่าน Serial Port ทีละบรรทัด

| Component | Responsibility |
|---|---|
| Connect Button | Open serial connection |
| Connection Status | Display connection result |
| Line Counter | Count received lines |
| Raw Log | Display incoming text |

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant V as Virtual Serial
    participant P as Python Device

    P->>V: Generate telemetry

    U->>B: Click Connect
    B->>U: Show serial port picker
    U->>B: Select COM8
    B->>V: Open serial port

    loop Telemetry transmission
        P->>V: Send JSON line via COM3
        V->>B: Deliver bytes via COM8
        B->>B: Decode and frame line
        B-->>U: Display raw data
    end
```

#### 3.11.14 Experimental Procedure

ตรวจสอบ Python และ pyserial

```powershell
py -3.11 --version

py -3.11 -c "import serial; print(serial.__version__)"

py -3.11 -m serial.tools.list_ports -v
```

เปิดโปรแกรม Fake Device

```powershell
py -3.11 .\device\fake_device.py COM3
```

เปิด Development Server
หาก Server เดิมไม่ได้ทำงานอยู่

```powershell
npm run dev
```

เลือก Workshop 03 ผ่าน main.ts

```typescript
import "./styles.css";

import { run } from "./workshops/w03_raw_console";

run();
```

ขั้นตอนการทดลอง

1. ตรวจสอบ Virtual Serial Port COM3 และ COM8
2. เปิด Python Fake Device ผ่าน COM3
3. เปิด Workshop 03 ใน Chrome
4. กด Connect
5. เลือก COM8
6. ตรวจสอบ Connection Status
7. ตรวจสอบ Raw JSON Lines
8. สังเกต Browser Line Counter
9. สังเกต Sequence Number
10. ตรวจสอบ Level และ Timestamp
11. บันทึกผลการทดลองจริง

#### 3.11.15 Laboratory Results

การทดลอง Workshop 03: Serial Plumbing
มีวัตถุประสงค์เพื่อศึกษาการรับส่งข้อมูล
ระหว่าง Python Fake Device และ Web Application
ผ่าน Virtual Serial Port ของ Windows

การทดลองใช้ Virtual Serial Driver ของ Eltima
ที่ติดตั้งอยู่เดิม โดยกำหนดคู่ COM3 และ COM8
สำหรับ Python และ Browser ตามลำดับ

##### Actual Test Results

| Test ID | Test Description | Actual Result | Status |
|---|---|---|---|
| W03-T01 | Virtual Serial Pair | COM3 and COM8 previously detected | PASS |
| W03-T02 | Start Python Fake Device | Telemetry received; startup log not recorded | Indirectly verified |
| W03-T03 | Browser Serial Picker | Exact selected port not recorded | Not recorded |
| W03-T04 | Connect Serial | Port open — listening | PASS |
| W03-T05 | Receive Raw Data | 34 JSON lines recorded | PASS |
| W03-T06 | Sequence Verification | Sequence 233–266, no gaps | PASS |
| W03-T07 | Telemetry Level | All observed levels within 0–1 | PASS |
| W03-T08 | Timestamp | Increasing timestamps | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Defined Test Cases | 8 |
| Directly Confirmed PASS | 6 |
| Indirectly Verified | 1 |
| Not Recorded | 1 |
| Confirmed Failures | 0 |

ผลการทดลองยืนยันการเปิด Serial Port
และการรับข้อมูล Telemetry ได้สำเร็จ

อย่างไรก็ตาม ยังไม่ได้บันทึกข้อความ
จาก Python Terminal และหมายเลข Port
ที่เลือกใน Browser โดยตรง

จึงแยกการยืนยันความสำเร็จของการรับข้อมูล
ออกจากความครบถ้วนของหลักฐานการทดลอง

##### Serial Communication Result

ข้อความจาก Raw Console จริง

```text
! port open — listening
```

ผลดังกล่าวแสดงว่า Application
สามารถเปิด Serial Port ได้สำเร็จ
และเริ่มรับข้อมูลจาก Serial Stream

```mermaid
flowchart LR
    A["Python Fake Device"]
    A --> B["Virtual Serial Port"]
    B --> C["Windows Serial Interface"]
    C --> D["Web Serial API"]
    D --> E["Raw Console"]
    E --> F["34 Received JSON Lines"]
```

แผนภาพแสดงเส้นทางการสื่อสาร
ตามสถาปัตยกรรมที่กำหนดไว้ในการทดลอง

#### 3.11.16 Actual Telemetry Record

##### Raw Serial Data

ข้อมูลที่คัดลอกจาก Raw Console
จำนวน 34 ข้อความ

```text
! port open — listening

← #1  {"type": "telemetry", "seq": 233, "level": 0.891, "ts_ms": 1796962821817}
← #2  {"type": "telemetry", "seq": 234, "level": 0.784, "ts_ms": 1796962822039}
← #3  {"type": "telemetry", "seq": 235, "level": 0.664, "ts_ms": 1796962822261}
← #4  {"type": "telemetry", "seq": 236, "level": 0.453, "ts_ms": 1796962822483}
← #5  {"type": "telemetry", "seq": 237, "level": 0.332, "ts_ms": 1796962822706}
← #6  {"type": "telemetry", "seq": 238, "level": 0.176, "ts_ms": 1796962822927}
← #7  {"type": "telemetry", "seq": 239, "level": 0.077, "ts_ms": 1796962823148}
← #8  {"type": "telemetry", "seq": 240, "level": 0.157, "ts_ms": 1796962823370}
← #9  {"type": "telemetry", "seq": 241, "level": 0.182, "ts_ms": 1796962823591}
← #10  {"type": "telemetry", "seq": 242, "level": 0.281, "ts_ms": 1796962823813}
← #11  {"type": "telemetry", "seq": 243, "level": 0.447, "ts_ms": 1796962824036}
← #12  {"type": "telemetry", "seq": 244, "level": 0.643, "ts_ms": 1796962824257}
← #13  {"type": "telemetry", "seq": 245, "level": 0.784, "ts_ms": 1796962824479}
← #14  {"type": "telemetry", "seq": 246, "level": 0.857, "ts_ms": 1796962824701}
← #15  {"type": "telemetry", "seq": 247, "level": 0.875, "ts_ms": 1796962824922}
← #16  {"type": "telemetry", "seq": 248, "level": 0.874, "ts_ms": 1796962825144}
← #17  {"type": "telemetry", "seq": 249, "level": 0.702, "ts_ms": 1796962825366}
← #18  {"type": "telemetry", "seq": 250, "level": 0.489, "ts_ms": 1796962825588}
← #19  {"type": "telemetry", "seq": 251, "level": 0.327, "ts_ms": 1796962825810}
← #20  {"type": "telemetry", "seq": 252, "level": 0.246, "ts_ms": 1796962826032}
← #21  {"type": "telemetry", "seq": 253, "level": 0.138, "ts_ms": 1796962826255}
← #22  {"type": "telemetry", "seq": 254, "level": 0.092, "ts_ms": 1796962826478}
← #23  {"type": "telemetry", "seq": 255, "level": 0.186, "ts_ms": 1796962826701}
← #24  {"type": "telemetry", "seq": 256, "level": 0.332, "ts_ms": 1796962826923}
← #25  {"type": "telemetry", "seq": 257, "level": 0.482, "ts_ms": 1796962827145}
← #26  {"type": "telemetry", "seq": 258, "level": 0.641, "ts_ms": 1796962827367}
← #27  {"type": "telemetry", "seq": 259, "level": 0.789, "ts_ms": 1796962827588}
← #28  {"type": "telemetry", "seq": 260, "level": 0.926, "ts_ms": 1796962827810}
← #29  {"type": "telemetry", "seq": 261, "level": 0.868, "ts_ms": 1796962828031}
← #30  {"type": "telemetry", "seq": 262, "level": 0.791, "ts_ms": 1796962828253}
← #31  {"type": "telemetry", "seq": 263, "level": 0.729, "ts_ms": 1796962828476}
← #32  {"type": "telemetry", "seq": 264, "level": 0.535, "ts_ms": 1796962828699}
← #33  {"type": "telemetry", "seq": 265, "level": 0.326, "ts_ms": 1796962828920}
← #34  {"type": "telemetry", "seq": 266, "level": 0.202, "ts_ms": 1796962829142}
```

##### Telemetry Data Structure

ตัวอย่างข้อมูลจริงจากข้อความแรก

```json
{
    "type": "telemetry",
    "seq": 233,
    "level": 0.891,
    "ts_ms": 1796962821817
}
```

| Field | Actual Value | Description |
|---|---|---|
| type | telemetry | Message classification |
| seq | 233 | Device sequence number |
| level | 0.891 | Normalized telemetry level |
| ts_ms | 1796962821817 | Device timestamp |

หมายเลข #1 ใน Raw Console
เป็นตัวนับบรรทัดที่ Browser ได้รับ

ส่วน seq เป็นตัวนับข้อความจาก Device

ทั้งสองค่าไม่จำเป็นต้องเริ่มต้นพร้อมกัน
เนื่องจาก Device สามารถเริ่มส่งข้อมูล
ก่อน Browser เปิด Serial Port

##### Descriptive Statistics

| Parameter | Actual Result |
|---|---:|
| Recorded Messages | 34 |
| First Sequence Number | 233 |
| Last Sequence Number | 266 |
| Minimum Level | 0.077 |
| Maximum Level | 0.926 |
| Mean Level | 0.50818 |
| Level Range | 0.849 |
| First Timestamp | 1796962821817 |
| Last Timestamp | 1796962829142 |

##### Sequence Continuity Analysis

จำนวนข้อความที่คาดว่าจะได้รับ
ภายในช่วง Sequence ที่บันทึก

$$
N_{expected}=Seq_{last}-Seq_{first}+1
$$

$$
N_{expected}=266-233+1=34
$$

จำนวนข้อความที่ได้รับจริงเท่ากับ 34

$$
Missing\ Messages=34-34=0
$$

$$
Observed\ Loss\ Rate=
\frac{0}{34}\times100=0\%
$$

| Verification | Actual Result |
|---|---|
| Expected Messages in Recorded Range | 34 |
| Received Messages | 34 |
| Missing Sequence Numbers | 0 |
| Duplicate Sequence Numbers | 0 |
| Sequence Continuity | PASS |

ไม่พบ Sequence Number ที่ขาดหาย
หรือซ้ำกันในชุดข้อมูลที่บันทึก

ผลดังกล่าวครอบคลุมเฉพาะช่วง
Sequence 233–266

ไม่สามารถนำไปสรุปอัตราการสูญหาย
ตลอดระยะเวลาการทำงานทั้งหมดได้

##### Actual Signal Characteristics

ค่าระดับ Telemetry ทั้ง 34 ข้อความ
สามารถนำมาแสดงด้วย Mermaid ดังนี้

```mermaid
xychart-beta
    title "Actual Received Telemetry"
    x-axis "Sequence Number" 233 --> 266
    y-axis "Normalized Level" 0 --> 1
    line [0.891, 0.784, 0.664, 0.453, 0.332, 0.176, 0.077, 0.157, 0.182, 0.281, 0.447, 0.643, 0.784, 0.857, 0.875, 0.874, 0.702, 0.489, 0.327, 0.246, 0.138, 0.092, 0.186, 0.332, 0.482, 0.641, 0.789, 0.926, 0.868, 0.791, 0.729, 0.535, 0.326, 0.202]
```

ข้อมูลมีลักษณะเพิ่มขึ้นและลดลงเป็นคาบ
สอดคล้องกับหลักการสร้างข้อมูลใน
fake_device.py ของผู้สอน

สมการที่ใช้สร้างสัญญาณจำลองคือ

$$
L(t)=0.5+0.4\sin(2t)+\varepsilon
$$

โดย Random Noise มีค่าอยู่ในช่วง
-0.05 ถึง 0.05

ค่าเฉลี่ยจากข้อมูลที่บันทึกเท่ากับ 0.50818
ซึ่งใกล้เคียงกับ Offset 0.5
ที่กำหนดใน Source Code

ค่า Level ทุกข้อความที่บันทึก
อยู่ภายในช่วง 0–1

##### Telemetry Timing Analysis

ระยะเวลาระหว่างข้อความแรก
และข้อความสุดท้าย

$$
\Delta t=1796962829142-1796962821817
$$

$$
\Delta t=7325\ ms
$$

ข้อมูล 34 ข้อความมีช่วงเวลา
ระหว่างข้อความทั้งหมด 33 ช่วง

$$
T_{avg}=\frac{7325}{33}
$$

$$
T_{avg}=221.97\ ms
$$

ประมาณอัตราการส่งข้อมูลจาก Timestamp

$$
f_{actual}=\frac{1000}{221.97}
$$

$$
f_{actual}\approx4.505\ Hz
$$

| Timing Parameter | Actual Result |
|---|---:|
| Number of Samples | 34 |
| Number of Intervals | 33 |
| Observation Duration | 7.325 s |
| Minimum Interval | 221 ms |
| Maximum Interval | 223 ms |
| Mean Interval | 221.97 ms |
| Sample Standard Deviation of Interval | 0.684 ms |
| Estimated Telemetry Rate | 4.505 Hz |

ระยะเวลาระหว่างข้อความที่บันทึก
มีค่าอยู่ระหว่าง 221–223 milliseconds

ผลดังกล่าวแสดงความสม่ำเสมอ
ของ Timestamp ในช่วงที่นำมาวิเคราะห์

ยังไม่ได้วัดระยะเวลาที่ Browser
รับหรือแสดงข้อมูลแต่ละข้อความโดยตรง

##### Comparison with Default Telemetry Rate

โปรแกรม fake_device.py ของผู้สอน
กำหนดค่า Telemetry Rate เริ่มต้นเป็น 5 Hz

คาบเวลาตามค่าที่กำหนด

$$
T_{target}=\frac{1000}{5}=200\ ms
$$

| Parameter | Default Target | Observed Result |
|---|---:|---:|
| Telemetry Rate | 5.000 Hz | 4.505 Hz |
| Telemetry Interval | 200 ms | 221.97 ms |
| Rate Deviation | 0% | -9.90% |

```mermaid
xychart-beta
    title "Target and Observed Telemetry Rate"
    x-axis ["Default Target", "Observed"]
    y-axis "Telemetry Rate (Hz)" 0 --> 6
    bar [5.000, 4.505]
```

ค่าที่ประมาณได้จาก Timestamp
ต่ำกว่าความถี่เริ่มต้นที่กำหนดประมาณ 9.90%

อย่างไรก็ตาม ยังไม่ได้บันทึก Startup Log
เพื่อยืนยัน Parameter ที่ใช้รัน Python โดยตรง

ผลการเปรียบเทียบนี้จึงใช้ค่า Default Rate
ใน Source Code เป็นค่าอ้างอิง

##### Timing Behavior Discussion

จากการตรวจสอบ Source Code พบว่า
องค์ประกอบที่อาจมีผลต่อระยะเวลาการส่งข้อมูล
ประกอบด้วย

- Serial Read Timeout
- Python Sleep Interval
- การกำหนดเวลาส่งข้อมูลรอบถัดไป
- Windows Process Scheduling

โปรแกรม Fake Device ใช้ Serial Read
ที่กำหนด Timeout เป็น 0.1 วินาที

เมื่อไม่มีข้อมูลคำสั่งเข้ามา
โปรแกรมยังมีการหยุดรอช่วงเวลาสั้น ๆ
ก่อนทำงานรอบถัดไป

องค์ประกอบเหล่านี้อาจทำให้
อัตราการส่งข้อมูลจริงแตกต่างจากค่าที่กำหนด

การทดลองครั้งนี้ยังไม่ได้แยกวัด
ระยะเวลาการทำงานของแต่ละองค์ประกอบ
จึงไม่สามารถยืนยันสาเหตุของความคลาดเคลื่อน
ได้โดยตรง

##### Communication Evidence Summary

| Evidence | Result |
|---|---|
| Virtual Serial Driver Detection | PASS |
| Planned Python Port | COM3 |
| Planned Browser Port | COM8 |
| Exact Python Startup Log | Not recorded |
| Exact Selected Browser Port | Not recorded |
| Serial Port Open | PASS |
| Raw JSON Reception | PASS |
| Received Message Count | 34 |
| Sequence Continuity | PASS |
| Observed Level Range | PASS |
| Timestamp Continuity | PASS |
| Actual Serial Write | Not tested |
| Physical Hardware | Not tested |

#### 3.11.17 Limitations

การทดลองมีข้อจำกัดดังนี้

- ใช้ข้อมูลจาก Python Fake Device
- ใช้ Virtual Serial Port แทนสายสื่อสารจริง
- วิเคราะห์ข้อมูลที่บันทึกเพียง 34 ข้อความ
- ไม่ได้บันทึกข้อความ Python Startup Log
- ไม่ได้บันทึกหมายเลข Port ที่เลือกใน Browser
- ยังไม่ได้วัด End-to-End Latency
- ยังไม่ได้วัด Serial Throughput
- ยังไม่ได้ทดสอบ Fragmented Chunk โดยเฉพาะ
- ยังไม่ได้ทดสอบ Serial Write
- ยังไม่ได้เชื่อมต่อ ESP32-S3 จริง
- ยังไม่ได้ทดสอบความเสถียรระยะยาว

ค่า Telemetry Rate ที่คำนวณได้
มาจาก Timestamp ที่ Device สร้างขึ้น

ไม่ใช่การวัดเวลาระหว่างการรับข้อมูล
หรือการวาด Gauge ของ Browser

ผลการทดลองจึงไม่สามารถนำไปสรุป
ประสิทธิภาพด้าน Latency และ Throughput
ของระบบทั้งหมดได้

#### 3.11.18 Discussion

ผลการทดลอง Workshop 03 ยืนยันว่า
Web Application สามารถเปิด Serial Port
และรับข้อมูลในรูปแบบ JSON-lines ได้สำเร็จ

กิจกรรมนี้แตกต่างจาก Workshop 02
เนื่องจากข้อมูลไม่ได้เกิดจากการปรับค่า
ภายใน User Interface โดยตรง

ข้อมูลถูกสร้างจากโปรแกรม Device
ที่ทำงานแยกจาก Browser
และส่งผ่าน Serial Interface

##### Comparison with Workshop 02

| Feature | Workshop 02 | Workshop 03 |
|---|---|---|
| Connection | Stub | Serial Port |
| Device | Local UI | Python Fake Device |
| Data Source | Slider | Simulated waveform |
| Transport | None | Virtual Serial |
| Message Format | Local event | JSON-lines |
| Sequence Number | None | Available |
| Timestamp | None | Available |
| Raw Data Reception | Not tested | PASS |
| Physical Hardware | Not tested | Not tested |

##### Layered Communication Architecture

```mermaid
flowchart TD
    A["Device Data Generation"]
    A --> B["JSON Encoding"]
    B --> C["Serial Transport"]
    C --> D["Byte Stream"]
    D --> E["Text Decoding"]
    E --> F["Line Framing"]
    F --> G["Raw Console"]
    G --> H["Workshop 04: Protocol Parsing"]
    H --> I["Live Telemetry Gauge"]
```

การแยกหน้าที่ของระบบสื่อสาร
ออกเป็นหลาย Layer
ช่วยให้สามารถตรวจสอบปัญหา
ได้ตามลำดับการทำงาน

เมื่อสามารถรับ Raw JSON Lines ได้แล้ว
จึงสามารถพัฒนา Protocol Parser
และส่วนแสดงข้อมูล Telemetry ต่อไปได้

##### Application to Teaching and Learning

การใช้ Python Fake Device
ร่วมกับ Virtual Serial Port
สามารถนำไปใช้จัดกิจกรรมการเรียนรู้
ด้านไมโครคอนโทรลเลอร์และ IoT

นักศึกษาสามารถทดลองสร้างข้อมูล
และพัฒนา Application สำหรับรับข้อมูล
ก่อนนำไปเชื่อมต่อกับอุปกรณ์จริง

| Learning Activity | Expected Learning Outcome |
|---|---|
| Generate simulated signal | Understand sensor data models |
| Encode JSON | Understand data structures |
| Send through serial port | Understand communication interfaces |
| Inspect raw messages | Develop debugging skills |
| Analyze sequence numbers | Understand message continuity |
| Analyze timestamps | Understand telemetry timing |
| Compare target and actual rate | Understand timing limitations |

กิจกรรมดังกล่าวเป็นข้อเสนอ
สำหรับการนำองค์ความรู้ไปใช้ในการสอน

ยังไม่ได้ประเมินผลการเรียนรู้
กับนักศึกษาจริง

##### Learning Reflection

จากการทดลองทำให้เข้าใจความแตกต่าง
ระหว่างการจำลองข้อมูลภายใน Application
กับการจำลอง Device ที่ส่งข้อมูล
ผ่าน Communication Interface

การใช้ Virtual Serial Port
ช่วยให้สามารถพัฒนาและตรวจสอบระบบ
โดยไม่ต้องรอ Firmware หรือฮาร์ดแวร์จริง

Sequence Number และ Timestamp
เป็นข้อมูลสำคัญสำหรับตรวจสอบ
ความต่อเนื่องและช่วงเวลาของ Telemetry

ผลการวิเคราะห์ยังแสดงให้เห็นว่า
ความถี่ที่กำหนดในโปรแกรม
อาจแตกต่างจากความถี่ที่เกิดขึ้นจริง

องค์ความรู้ดังกล่าวมีความสำคัญ
ต่อการพัฒนาระบบ Monitor and Control
ระบบ IoT และ Digital Twin

#### 3.11.19 Laboratory Conclusion

การทดลอง Workshop 03: Serial Plumbing
บรรลุเป้าหมายหลักด้านการรับข้อมูล
ผ่าน Serial Port

สามารถรับข้อความ JSON-lines
และบันทึกข้อมูลได้จำนวน 34 ข้อความ

Sequence Number อยู่ในช่วง 233–266
โดยไม่พบ Sequence Number ที่ขาดหาย
ในชุดข้อมูลที่บันทึกไว้

ค่า Level อยู่ระหว่าง 0.077–0.926
และมีค่าเฉลี่ย 0.50818

จากการวิเคราะห์ Timestamp
พบคาบเวลาเฉลี่ย 221.97 milliseconds
และประมาณ Telemetry Rate ได้ 4.505 Hz

ผลการทดลองเป็นพื้นฐานสำหรับ
Workshop 04 ซึ่งจะนำ Raw JSON
ไป Parse และแสดงผลบน Live Gauge

**Core Serial Read Objective: PASS**

**Received Telemetry Samples: 34**

**Sequence Continuity: PASS**

**Observed Sequence Gaps: 0**

**Estimated Telemetry Rate: 4.505 Hz**

**Complete Test Record: 6/8 Direct PASS,
1 Indirectly Verified, 1 Not Recorded**

**Serial Write: NOT TESTED**

**Physical Hardware: NOT TESTED**

---

### 3.12 Workshop 04: Web Serial Read

#### 3.12.1 Introduction

Workshop 04 มุ่งเน้นการพัฒนา
Live Telemetry Application
ที่สามารถรับข้อมูลผ่าน Serial Port
และแสดงผลบน User Interface

จาก Workshop 03 สามารถรับข้อมูล
ในรูปแบบ JSON-lines ได้สำเร็จ

Workshop 04 จะนำข้อมูลที่ได้รับ
มาแปลงเป็น Telemetry Object
และนำค่า Level ไปแสดงบน Gauge

#### 3.12.2 Learning Objectives

- เข้าใจ Web Serial Read Pipeline
- เข้าใจ ReadableStream
- เข้าใจ TextDecoderStream
- เข้าใจ Message Framing
- สามารถแปลง JSON เป็น Telemetry Object
- เข้าใจ TypeScript Interface
- เข้าใจ Callback สำหรับรับข้อมูล
- สามารถแสดง Live Telemetry
- เข้าใจการแบ่งหน้าที่ของ Communication Layers

#### 3.12.3 Original Source Code

- [Workshop 04 Documentation](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/04-serial-read.md)
- [Workshop 04 Source Code](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/workshops/w04_serial_read.ts)
- [Serial Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/serial.ts)
- [Protocol Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/protocol.ts)
- [Shared UI Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/ui.ts)

ใช้ Source Code ต้นฉบับของผู้สอน
โดยเปลี่ยนเฉพาะ Workshop Selection
ในไฟล์ main.ts

#### 3.12.4 Development Environment

| Component | Verified Environment |
|---|---|
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Python | 3.11.9 |
| pyserial | 3.5 |
| Virtual Serial Driver | Eltima |
| Virtual Serial Pair | COM3 and COM8 |
| Workshop 03 Serial Reception | PASS |

ไม่จำเป็นต้องติดตั้งเครื่องมือเพิ่มเติม

#### 3.12.5 Workshop Selection

```typescript
import "./styles.css";

import { run } from "./workshops/w04_serial_read";

run();
```

#### 3.12.6 System Architecture

```mermaid
flowchart LR
    A["Python Fake Device"]
    A --> B["Serial Transport"]
    B --> C["Text Decoder"]
    C --> D["Line Buffer"]
    D --> E["Protocol Parser"]
    E --> F["Telemetry Object"]
    F --> G["Live Gauge"]
    D --> H["RX Log"]
```

Application รับข้อมูลจาก Serial Interface
และแปลงข้อมูลตามลำดับการทำงาน

แต่ละ Layer มีหน้าที่แตกต่างกัน
และสามารถตรวจสอบแยกจากกันได้

#### 3.12.7 Communication Layers

| Layer | Responsibility |
|---|---|
| Transport | Transfer bytes |
| Framing | Extract complete lines |
| Meaning | Parse and classify messages |
| UI | Render telemetry |

การแยกหน้าที่ดังกล่าวช่วยให้
สามารถนำ Serial Library และ Protocol Library
กลับมาใช้ใน Workshop อื่นได้

#### 3.12.8 Web Serial Read Pipeline

```mermaid
flowchart TD
    A["Request Serial Port"]
    A --> B["Open Port"]
    B --> C["ReadableStream"]
    C --> D["TextDecoderStream"]
    D --> E["Read Text Chunk"]
    E --> F["Append to Buffer"]
    F --> G{"Newline found?"}

    G -->|No| E
    G -->|Yes| H["Extract Line"]

    H --> I["RX Log"]
    H --> J["Parse Telemetry"]

    J --> K{"Telemetry recognized?"}
    K -->|Yes| L["Update Gauge"]
    K -->|No| M["Do not update Gauge"]

    L --> G
    M --> G
```

Serial Interface ส่งข้อมูลในรูปแบบ Byte Stream

โปรแกรมใช้ TextDecoderStream
เพื่อแปลง Byte เป็นข้อความ
และใช้ Buffer สะสมข้อมูล
ก่อนแยกข้อความตาม newline

#### 3.12.9 Telemetry Data Model

| Field | Data Type | Meaning |
|---|---|---|
| type | string | Message classification |
| seq | number | Sequence number |
| level | number | Normalized level |
| ts_ms | number | Device timestamp |

ตัวอย่างข้อมูลจริงจาก Workshop 03

```json
{
    "type": "telemetry",
    "seq": 233,
    "level": 0.891,
    "ts_ms": 1796962821817
}
```

#### 3.12.10 Protocol Parser

Protocol Parser มีหน้าที่แปลงข้อความ JSON
เป็นข้อมูลที่ Application สามารถนำไปใช้ได้

ตัวอย่างย่อเพื่ออธิบายหลักการ

```typescript
const data = JSON.parse(line);

if (data.type === "telemetry") {
    console.log(data.level);
}
```

Source Code ต้นฉบับใช้ฟังก์ชัน parseTelemetry()
สำหรับแปลง JSON และตรวจสอบประเภทข้อความ

หากข้อความไม่ตรงกับเงื่อนไข
หรือไม่สามารถ Parse JSON ได้
ฟังก์ชันจะคืนค่า null

อย่างไรก็ตาม Parser ยังไม่ได้ตรวจสอบ
ชนิดและช่วงค่าของทุก Field อย่างครบถ้วน

#### 3.12.11 Live Telemetry Binding

เมื่อได้รับ Telemetry Object
Application จะนำค่า level ไปแสดงบน Gauge

```mermaid
sequenceDiagram
    participant D as Device
    participant S as Serial Library
    participant P as Protocol Parser
    participant U as User Interface

    D->>S: JSON line
    S->>P: Complete message
    P-->>U: Telemetry level
    U->>U: Update Gauge
```

ความกว้างของ Gauge คำนวณจาก

$$
Gauge\ Width=L\times100\%
$$

ตัวอย่างการคำนวณจากข้อมูลจริง Workshop 03

| Sequence | Level | Calculated Gauge Width |
|---:|---:|---:|
| 233 | 0.891 | 89.1% |
| 236 | 0.453 | 45.3% |
| 239 | 0.077 | 7.7% |
| 246 | 0.857 | 85.7% |
| 260 | 0.926 | 92.6% |
| 266 | 0.202 | 20.2% |

ตารางแสดงค่าที่คำนวณจากข้อมูล Workshop 03
ยังไม่ใช่ผลการวัด Gauge จาก Workshop 04

#### 3.12.12 Event-Driven Serial Reading

Web Serial ใช้ Stream สำหรับรับข้อมูลต่อเนื่อง

เมื่อได้รับข้อความครบหนึ่งบรรทัด
Serial Library จะเรียก onLine callback

Application จึงสามารถปรับปรุง Gauge
ตามข้อมูลใหม่ได้โดยไม่ต้องให้ผู้ใช้งาน
กดปุ่มเพื่ออ่านข้อมูลแต่ละครั้ง

#### 3.12.13 Message Framing

ข้อความ JSON อาจถูกแบ่งเป็นหลาย Chunk
ระหว่างการรับข้อมูล

ตัวอย่างข้อมูลสมมติ

| Chunk | Content |
|---|---|
| 1 | `{"type":"telemetry",` |
| 2 | `"seq":233,"level":0.891,` |
| 3 | `"ts_ms":1796962821817}` followed by newline |

โปรแกรมต้องสะสมข้อมูลทั้งหมด
ก่อนนำข้อความไป Parse

```mermaid
flowchart LR
    A["Chunk 1"]
    B["Chunk 2"]
    C["Chunk 3"]

    A --> D["Receive Buffer"]
    B --> D
    C --> D

    D --> E["Complete JSON Line"]
    E --> F["Protocol Parser"]
    F --> G["Gauge"]
```

การรับ JSON ได้ครบหนึ่งบรรทัด
ไม่ได้พิสูจน์ว่ามีการทดสอบ
ข้อความที่ถูกแบ่งข้าม Chunk แล้ว

การยืนยัน Fragmented Message Handling
ต้องมีหลักฐานการแบ่ง Chunk โดยเฉพาะ

#### 3.12.14 Debugging by Layer

| Symptom | Investigation Layer |
|---|---|
| Cannot open Port | Transport |
| No incoming bytes | Transport |
| Bytes received but no complete line | Framing |
| JSON rejected | Meaning |
| Valid JSON but Gauge frozen | Parser or UI |
| Level outside expected range | Runtime validation |

#### 3.12.15 Experimental Procedure

1. ปิดแท็บ Workshop 03 เพื่อคืน Serial Port
2. คง Python Fake Device ให้ทำงาน
3. เลือก Workshop 04 ผ่าน main.ts
4. เปิด Application ใน Chrome
5. กด Connect
6. เลือก COM8 ตามแผนการทดลอง
7. ตรวจสอบ Connection Status
8. ตรวจสอบ Live Gauge
9. ตรวจสอบ RX Log
10. ตรวจสอบข้อมูล Telemetry
11. ศึกษา Communication Layers
12. บันทึกผลการทดลองจริง

คำสั่งเปิด Python กรณีไม่ได้ทำงานอยู่

```powershell
py -3.11 .\device\fake_device.py COM3
```

#### 3.12.16 Laboratory Results

การทดลอง Workshop 04: Web Serial Read
มีวัตถุประสงค์เพื่อศึกษาการรับข้อมูลผ่าน Serial Port
การแปลงข้อมูล JSON และการแสดงผล
Live Telemetry บน User Interface

การทดลองใช้ Python Fake Device ร่วมกับ
Eltima Virtual Serial Port ที่ติดตั้งอยู่เดิม

##### Actual Test Results

| Test ID | Test Description | Actual Result | Status |
|---|---|---|---|
| W04-T01 | Open Workshop 04 | Application displayed | PASS |
| W04-T02 | Connect Serial | COM8 connected successfully | PASS |
| W04-T03 | Receive Telemetry | Continuous RX JSON lines | PASS |
| W04-T04 | Live Gauge | Gauge changes continuously | PASS |
| W04-T05 | Telemetry Binding | Gauge follows received level | PASS |
| W04-T06 | Sequence Continuity | Increasing sequence numbers | PASS |
| W04-T07 | Automatic Update | Gauge updates automatically | PASS |
| W04-T08 | Communication Layers | Four layers identified | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Defined Test Cases | 8 |
| Passed | 8 |
| Failed | 0 |
| Pending within defined tests | 0 |
| Pass Rate | 100% |

```mermaid
xychart-beta
    title "Workshop 04 Laboratory Results"
    x-axis ["Passed", "Failed", "Pending"]
    y-axis "Number of Tests" 0 --> 8
    bar [8, 0, 0]
```

ผลการทดลองผ่านครบทั้ง 8 รายการ
ตามกรณีทดสอบที่กำหนด

W04-T08 เป็นการตรวจสอบความเข้าใจ
เกี่ยวกับการแบ่งหน้าที่ของระบบสื่อสาร
ส่วน W04-T01 ถึง W04-T07
เป็นการตรวจสอบพฤติกรรมของ Application

##### Additional Instructor Checkpoint

| Verification | Actual Result |
|---|---|
| Fragmented JSON across chunks | Not tested |
| Complete JSON line reception | PASS |
| Continuous telemetry reception | PASS |

ยังไม่ได้ทดลองแบ่งข้อความ JSON
ออกเป็นหลาย Chunk โดยเจตนา

จึงไม่สามารถยืนยัน Fragmented Message Handling
จากการทดลองครั้งนี้ได้โดยตรง

#### 3.12.17 Actual Telemetry Record

##### Python Fake Device Startup

คำสั่งที่ใช้เปิด Python Fake Device

```powershell
py -3.11 .\device\fake_device.py COM3
```

Actual Python Terminal Output:

```text
fake_device on COM3 @ 115200 — telemetry 5.0 Hz, Ctrl-C to stop
```

ผลการทดลองยืนยันว่า Python Fake Device
เปิดใช้งานผ่าน COM3 โดยกำหนด
Baud Rate เป็น 115200
และ Telemetry Rate เริ่มต้นเป็น 5 Hz

##### Communication Configuration

| Parameter | Actual Result |
|---|---|
| Operating System | Windows |
| Python | 3.11.9 |
| pyserial | 3.5 |
| Virtual Serial Driver | Eltima |
| Python Port | COM3 |
| Browser Port | COM8 |
| Baud Rate | 115200 |
| Configured Telemetry Rate | 5.0 Hz |
| Serial Connection | PASS |
| Live Telemetry Reception | PASS |

```mermaid
flowchart LR
    A["Python Fake Device"]
    A --> B["COM3"]
    B --> C["Eltima Virtual Serial"]
    C --> D["COM8"]
    D --> E["Web Serial API"]
    E --> F["JSON Parser"]
    F --> G["Live Gauge"]
```

ก่อนเริ่ม Python รอบล่าสุด
พบข้อความรายงานจากการทำงานรอบก่อนหน้า

```text
1364 telemetry messages sent
```

ตัวเลขดังกล่าวเป็นจำนวนข้อความที่โปรแกรม
รายงานว่าส่งออกในรอบก่อนหน้า

ไม่ใช่จำนวนข้อความที่ Browser
ได้รับและตรวจสอบแล้วทั้งหมด

##### Actual RX Log

ข้อมูลที่บันทึกจาก Workshop 04
จำนวน 8 ข้อความ

```text
{"type": "telemetry", "seq": 697, "level": 0.908, "ts_ms": 1796963229990}
← {"type": "telemetry", "seq": 698, "level": 0.903, "ts_ms": 1796963230212}
← {"type": "telemetry", "seq": 699, "level": 0.862, "ts_ms": 1796963230435}
← {"type": "telemetry", "seq": 700, "level": 0.628, "ts_ms": 1796963230656}
← {"type": "telemetry", "seq": 701, "level": 0.489, "ts_ms": 1796963230878}
← {"type": "telemetry", "seq": 702, "level": 0.344, "ts_ms": 1796963231100}
← {"type": "telemetry", "seq": 703, "level": 0.234, "ts_ms": 1796963231323}
← {"type": "telemetry", "seq": 704, "level": 0.15, "ts_ms": 1796963231544}
```

##### Telemetry Data Analysis

| Sequence | Actual Level | Timestamp (ms) | Relative Time (ms) | Calculated Gauge Width |
|---:|---:|---:|---:|---:|
| 697 | 0.908 | 1796963229990 | 0 | 90.8% |
| 698 | 0.903 | 1796963230212 | 222 | 90.3% |
| 699 | 0.862 | 1796963230435 | 445 | 86.2% |
| 700 | 0.628 | 1796963230656 | 666 | 62.8% |
| 701 | 0.489 | 1796963230878 | 888 | 48.9% |
| 702 | 0.344 | 1796963231100 | 1110 | 34.4% |
| 703 | 0.234 | 1796963231323 | 1333 | 23.4% |
| 704 | 0.150 | 1796963231544 | 1554 | 15.0% |

ความกว้างของ Gauge คำนวณจาก

$$
Gauge\ Width=L\times100\%
$$

ตัวอย่างข้อความ Sequence 697

$$
Gauge\ Width=0.908\times100=90.8\%
$$

ค่า Gauge Width ในตาราง
เป็นค่าที่คำนวณจาก Telemetry จริง

ไม่ได้เป็นผลการวัดความกว้าง
ของแถบ Gauge บนหน้าจอโดยตรง

##### Actual Telemetry Graph

```mermaid
xychart-beta
    title "Workshop 04 Recorded Telemetry"
    x-axis ["697", "698", "699", "700", "701", "702", "703", "704"]
    y-axis "Normalized Level" 0 --> 1
    line [0.908, 0.903, 0.862, 0.628, 0.489, 0.344, 0.234, 0.150]
```

ข้อมูลที่บันทึกแสดงการลดลงของ Level
จาก 0.908 เป็น 0.150

เนื่องจากบันทึกข้อมูลเพียงช่วงเวลาสั้น
จึงยังไม่สามารถใช้ข้อมูลชุดนี้
วิเคราะห์คาบของสัญญาณทั้งหมดได้

##### Descriptive Statistics

| Parameter | Actual Result |
|---|---:|
| Recorded Messages | 8 |
| Minimum Level | 0.150 |
| Maximum Level | 0.908 |
| Mean Level | 0.56475 |
| Level Range | 0.758 |
| First Sequence | 697 |
| Last Sequence | 704 |
| Missing Sequence Numbers | 0 |
| Duplicate Sequence Numbers | 0 |

##### Sequence Continuity

จำนวนข้อความที่คาดว่าจะได้รับ
ภายในช่วง Sequence ที่บันทึก

$$
N_{expected}=704-697+1=8
$$

จำนวนข้อความที่บันทึกได้จริงเท่ากับ 8

$$
Observed\ Loss\ Rate=
\frac{8-8}{8}\times100=0\%
$$

ไม่พบ Sequence Number ที่ขาดหาย
หรือซ้ำกันในชุดข้อมูลที่บันทึก

ผลดังกล่าวไม่สามารถใช้สรุป
อัตราการสูญหายตลอดระยะเวลาการทำงานได้

##### Telemetry Interval Analysis

| Interval | Duration (ms) |
|---|---:|
| 697 to 698 | 222 |
| 698 to 699 | 223 |
| 699 to 700 | 221 |
| 700 to 701 | 222 |
| 701 to 702 | 222 |
| 702 to 703 | 223 |
| 703 to 704 | 221 |

ระยะเวลาระหว่างข้อความแรก
และข้อความสุดท้าย

$$
\Delta t=1796963231544-1796963229990
$$

$$
\Delta t=1554\ ms
$$

คาบเวลาเฉลี่ยคำนวณจาก

$$
T_{avg}=\frac{1554}{7}=222\ ms
$$

ประมาณความถี่ของ Telemetry

$$
f_{actual}=\frac{1000}{222}
$$

$$
f_{actual}\approx4.505\ Hz
$$

| Timing Parameter | Actual Result |
|---|---:|
| Samples | 8 |
| Intervals | 7 |
| Observation Duration | 1.554 s |
| Minimum Interval | 221 ms |
| Maximum Interval | 223 ms |
| Mean Interval | 222 ms |
| Estimated Telemetry Rate | 4.505 Hz |
| Configured Telemetry Rate | 5.0 Hz |

##### Target and Observed Rate Comparison

ความคลาดเคลื่อนของความถี่
เมื่อเทียบกับค่าที่กำหนด

$$
Deviation=
\frac{4.5045-5}{5}\times100
$$

$$
Deviation\approx-9.91\%
$$

| Parameter | Configured | Observed |
|---|---:|---:|
| Telemetry Rate | 5.000 Hz | 4.505 Hz |
| Telemetry Interval | 200 ms | 222 ms |
| Rate Deviation | 0% | -9.91% |
| Period Deviation | 0% | +11.00% |

```mermaid
xychart-beta
    title "Configured and Observed Telemetry Rate"
    x-axis ["Configured", "Observed"]
    y-axis "Rate (Hz)" 0 --> 6
    bar [5.000, 4.505]
```

ความถี่ที่ประมาณได้ต่ำกว่า
ค่าที่กำหนดในโปรแกรมประมาณร้อยละ 9.91

ผลการทดลองสะท้อนให้เห็นว่า
Configured Rate และ Actual Rate
อาจแตกต่างกันได้

การคำนวณครั้งนี้ใช้ Timestamp
ที่ Python สร้างขึ้น
ไม่ใช่เวลารับข้อมูลของ Browser

##### Comparison with Workshop 03

| Parameter | Workshop 03 | Workshop 04 |
|---|---:|---:|
| Recorded Messages | 34 | 8 |
| Missing Sequence Numbers | 0 | 0 |
| Minimum Interval | 221 ms | 221 ms |
| Maximum Interval | 223 ms | 223 ms |
| Mean Interval | 221.97 ms | 222.00 ms |
| Estimated Telemetry Rate | 4.505 Hz | 4.505 Hz |
| Raw JSON Reception | PASS | PASS |
| JSON Parsing | Not tested | PASS |
| Live Gauge | Not tested | PASS |

```mermaid
xychart-beta
    title "Telemetry Rate Comparison"
    x-axis ["Target", "Workshop 03", "Workshop 04"]
    y-axis "Rate (Hz)" 0 --> 6
    bar [5.000, 4.505, 4.505]
```

อัตรา Telemetry ที่ประมาณได้
จากทั้งสอง Workshop มีค่าใกล้เคียงกัน

อย่างไรก็ตาม ผลดังกล่าวไม่ได้ใช้ยืนยัน
ประสิทธิภาพการ Parse JSON
หรือระยะเวลาการ Render ของ Browser

##### Live Gauge Verification

| Verification | Actual Result |
|---|---|
| Gauge responds to received data | PASS |
| Gauge changes continuously | PASS |
| Automatic update | PASS |
| Additional manual input required | No |
| Measured rendering latency | Not measured |
| Exact gauge width measurement | Not measured |

ผลการทดลองยืนยันพฤติกรรม
การอัปเดต Gauge จากข้อมูล Telemetry

ไม่ได้วัดระยะเวลาการแสดงผล
ในระดับ Frame หรือ Millisecond

##### Communication Layer Verification

| Layer | Responsibility | Verification |
|---|---|---|
| Transport | Transfer serial bytes | PASS |
| Framing | Extract complete JSON lines | Normal reception verified |
| Meaning | Parse telemetry messages | PASS for observed data |
| UI | Display telemetry level | PASS |

```mermaid
flowchart TD
    A["Transport: Serial Bytes"]
    A --> B["Framing: Complete Lines"]
    B --> C["Meaning: Telemetry Object"]
    C --> D["UI: Live Gauge"]
```

สามารถอธิบายหน้าที่ของระบบสื่อสาร
ได้ครบทั้งสี่ส่วน

การทดสอบ Framing ในกรณีที่ข้อความ
ถูกแบ่งเป็นหลาย Chunk โดยเฉพาะ
ยังไม่ได้ดำเนินการ

#### 3.12.18 Limitations

การทดลอง Workshop 04 มีข้อจำกัดดังนี้

- ใช้ข้อมูลจาก Python Fake Device
- ใช้ Virtual Serial Port
- วิเคราะห์ข้อมูลจากตัวอย่าง 8 ข้อความ
- ยังไม่ได้ทดลอง Fragmented JSON โดยเฉพาะ
- ยังไม่ได้ทดสอบ Malformed JSON ทุกกรณี
- ยังไม่ได้ทดสอบข้อมูลที่อยู่นอกช่วง
- ยังไม่ได้วัด End-to-End Latency
- ยังไม่ได้วัด Browser Rendering Time
- ยังไม่ได้ทดสอบการส่งคำสั่ง Serial
- ยังไม่ได้ทดสอบความเสถียรระยะยาว
- ยังไม่ได้เชื่อมต่อ ESP32-S3 จริง

ผลการทดลองจึงยืนยันการรับข้อมูล
และแสดง Live Telemetry
ภายใต้เงื่อนไขที่กำหนดไว้เท่านั้น

#### 3.12.19 Discussion

ผลการทดลองแสดงให้เห็นว่า
Web Application สามารถนำข้อมูล
ที่ได้รับผ่าน Serial Interface
มาแปลงเป็นข้อมูลสำหรับ User Interface ได้

Workshop 04 เพิ่มความสามารถ
จากการแสดงข้อความดิบใน Workshop 03
เป็นการแสดง Live Telemetry Gauge

การแปลงข้อมูล JSON ทำให้ Application
สามารถเลือกใช้ Field ที่ต้องการได้

ในกรณีนี้ใช้ค่า level
สำหรับกำหนดความกว้างของ Gauge

การใช้ Callback ช่วยให้ Application
ตอบสนองต่อข้อมูลที่ได้รับใหม่
โดยไม่ต้องอาศัยการกดปุ่มอ่านข้อมูล
จากผู้ใช้งานแต่ละครั้ง

##### Software Layer Architecture

```mermaid
flowchart TD
    A["Python Fake Device"]
    A --> B["Serial Transport"]
    B --> C["Byte Stream"]
    C --> D["Text Decoder"]
    D --> E["Message Framing"]
    E --> F["JSON Parser"]
    F --> G["Telemetry Object"]
    G --> H["Live Gauge"]
    E --> I["RX Log"]
```

การแบ่งหน้าที่ของโปรแกรม
ออกเป็น Transport, Framing, Meaning และ UI
ช่วยให้สามารถตรวจสอบปัญหา
ตามลำดับการทำงานของระบบได้

หาก Application รับข้อมูลได้
แต่ไม่สามารถแสดงผลบน Gauge
สามารถตรวจสอบ Protocol Parser
และการเชื่อมโยงข้อมูลกับ UI เพิ่มเติมได้

##### Timing Discussion

จากการวิเคราะห์ Timestamp
พบว่าคาบเวลาเฉลี่ยของ Telemetry
มีค่าเท่ากับ 222 milliseconds

ซึ่งมากกว่าคาบเวลาที่กำหนดไว้
ในโปรแกรมประมาณ 22 milliseconds

ค่าที่แตกต่างกันอาจเกิดจาก
Serial Read Timeout, Sleep Interval
และการจัดตารางการทำงานของระบบปฏิบัติการ

ยังไม่ได้ทดลองแยกสาเหตุ
จึงไม่สามารถยืนยันได้ว่า
ปัจจัยใดเป็นสาเหตุหลักของความคลาดเคลื่อน

##### Application to Teaching and Learning

องค์ความรู้จาก Workshop 04
สามารถนำไปใช้จัดกิจกรรมการเรียนรู้
เกี่ยวกับการพัฒนา IoT Dashboard

| Learning Activity | Expected Learning Outcome |
|---|---|
| Receive Serial Stream | Understand data communication |
| Decode text | Understand byte-to-text conversion |
| Frame messages | Understand communication protocols |
| Parse JSON | Understand structured data |
| Bind telemetry to UI | Understand real-time monitoring |
| Analyze timestamps | Understand sampling interval |
| Compare actual and target rates | Understand timing limitations |

ตัวอย่างกิจกรรมต่อยอด ได้แก่

- Dashboard ตรวจวัดอุณหภูมิ
- Dashboard ตรวจวัดความชื้น
- ระบบแสดงความเร็วรอบมอเตอร์
- ระบบแสดงระดับการสั่นสะเทือน
- ระบบตรวจสอบระดับเสียง
- Digital Twin สำหรับอุปกรณ์สมองกลฝังตัว

กิจกรรมดังกล่าวเป็นข้อเสนอ
สำหรับการประยุกต์ใช้ในการเรียนการสอน

ยังไม่ได้ทดลองประเมินผล
กับนักศึกษาจริง

##### Learning Reflection

จากการทดลองทำให้เข้าใจ
กระบวนการนำข้อมูลจาก Serial Interface
มาแสดงผลบน Web Application

การแยกหน้าที่ของ Serial Library,
Protocol Parser และ UI Components
ช่วยให้สามารถพัฒนาโปรแกรม
และตรวจสอบปัญหาได้อย่างเป็นระบบ

ผลการทดลองยังแสดงให้เห็นว่า
ความถี่ที่กำหนดในโปรแกรม
อาจแตกต่างจากความถี่ที่เกิดขึ้นจริง

องค์ความรู้เรื่อง Telemetry และ Timing
สามารถนำไปใช้ในการพัฒนา
Monitor and Control Application
และระบบ Digital Twin

Workshop ถัดไปจะศึกษา
การส่งคำสั่งกลับไปยัง Device
เพื่อพัฒนาการสื่อสารแบบสองทิศทาง

#### 3.12.20 Laboratory Conclusion

การทดลอง Workshop 04: Web Serial Read
ดำเนินการสำเร็จตามกรณีทดสอบที่กำหนด

Python Fake Device สามารถทำงานผ่าน COM3
และ Web Application เชื่อมต่อผ่าน COM8

Application สามารถรับ JSON Telemetry
แปลงข้อมูล และแสดงค่า Level
บน Live Gauge โดยอัตโนมัติ

ผลการทดสอบผ่านครบทั้ง 8 รายการ

ข้อมูลที่บันทึกจำนวน 8 ข้อความ
มี Sequence ต่อเนื่องระหว่าง 697–704

ไม่พบ Sequence Number ที่ขาดหาย
ในชุดข้อมูลที่บันทึกไว้

จากการวิเคราะห์ Timestamp
พบคาบเวลาเฉลี่ย 222 milliseconds
และประมาณความถี่ได้ 4.505 Hz

ผลการทดลองเป็นพื้นฐานสำหรับ
Workshop 05: Web Serial Write
ซึ่งจะเพิ่มเติมการส่งคำสั่งควบคุม Device

**Workshop 04: PASS (8/8)**

**Python COM3: VERIFIED**

**Browser COM8: VERIFIED**

**JSON Telemetry Reception: PASS**

**Live Gauge: PASS**

**Sequence Continuity: PASS**

**Configured Telemetry Rate: 5.0 Hz**

**Estimated Telemetry Rate: 4.505 Hz**

**Fragmented JSON: NOT TESTED**

**Serial Write: NOT TESTED**

**Physical Hardware: NOT TESTED**

---

### 3.13 Workshop 05: Web Serial Write

#### 3.13.1 Introduction

Workshop 05 มุ่งเน้นการพัฒนา
Monitor and Control Application
ที่สามารถรับส่งข้อมูลผ่าน Serial Port
ได้ทั้งสองทิศทาง

จาก Workshop 04 สามารถรับข้อมูล Telemetry
และแสดงผลบน Live Gauge ได้สำเร็จ

Workshop 05 เพิ่มความสามารถ
ในการส่งคำสั่งจาก Browser
ไปยัง Python Fake Device

คำสั่งหลักประกอบด้วย
LED Command และ Telemetry Rate Command

#### 3.13.2 Learning Objectives

- เข้าใจการสื่อสารสองทิศทาง
- เข้าใจ Web Serial Write Pipeline
- เข้าใจ WritableStream
- เข้าใจ TextEncoderStream
- สามารถสร้าง JSON Command
- สามารถแปลง Hexadecimal เป็น RGB
- สามารถส่งคำสั่ง LED ไปยัง Device
- สามารถปรับ Telemetry Rate
- สามารถตรวจสอบผลการตอบสนองของ Device
- เข้าใจความแตกต่างระหว่าง Command และ Confirmation
- สามารถวิเคราะห์ความถี่ของ Telemetry

#### 3.13.3 Original Source Code

- [Workshop 05 Documentation](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/05-serial-cmd.md)
- [Workshop 05 Source Code](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/workshops/w05_serial_cmd.ts)
- [Protocol Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/protocol.ts)
- [Serial Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/serial.ts)
- [Python Fake Device](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/device/fake_device.py)

| File | Responsibility |
|---|---|
| main.ts | Workshop selection |
| w05_serial_cmd.ts | Monitor and control logic |
| protocol.ts | Command encoding and telemetry parsing |
| serial.ts | Serial transport |
| ui.ts | Shared UI components |
| fake_device.py | Device simulation and command processing |

#### 3.13.4 Development Environment

| Component | Verified Configuration |
|---|---|
| Operating System | Windows |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Python | 3.11.9 |
| pyserial | 3.5 |
| Virtual Serial Driver | Eltima |
| Python Port | COM3 |
| Browser Port | COM8 |
| Baud Rate | 115200 |

ใช้เครื่องมือเดิมที่ผ่านการตรวจสอบแล้ว
จาก Workshop ก่อนหน้า

ไม่จำเป็นต้องติดตั้ง Dependency
หรือ Virtual Serial Driver เพิ่มเติม

#### 3.13.5 Workshop Selection

เลือก Workshop 05 ผ่าน main.ts

```typescript
import "./styles.css";

import { run } from "./workshops/w05_serial_cmd";

run();
```

การทดลองปรับเฉพาะ Workshop Selection
โดยไม่แก้ไข Logic ของ Source Code ผู้สอน

#### 3.13.6 System Architecture

```mermaid
flowchart LR
    subgraph B["Browser"]
        A["Color Picker"]
        C["Rate Slider"]
        D["Command Encoder"]
        E["Telemetry Parser"]
        F["Live Gauge"]

        A --> D
        C --> D
        E --> F
    end

    subgraph P["Python Fake Device"]
        G["Command Receiver"]
        H["Device State"]
        I["Telemetry Generator"]

        G --> H
        H --> I
    end

    D -->|COM8 to COM3| G
    I -->|COM3 to COM8| E
```

ระบบมีการรับส่งข้อมูลสองทิศทาง

Browser ส่งคำสั่งควบคุม
และ Device ส่งข้อมูล Telemetry กลับมา

#### 3.13.7 User Interface Components

| Component | Function |
|---|---|
| Connect | Open serial connection |
| Status | Display connection state |
| Color Picker | Select requested LED color |
| Swatch | Display selected color |
| Rate Slider | Select telemetry rate |
| Gauge | Display received telemetry |
| Log | Display TX, RX and system messages |

#### 3.13.8 Web Serial Write Pipeline

```mermaid
flowchart TD
    A["User Input"]
    A --> B["Command Encoder"]
    B --> C["JSON String"]
    C --> D["Append newline"]
    D --> E["TextEncoderStream"]
    E --> F["WritableStream"]
    F --> G["Serial Port"]
    G --> H["Device"]
```

Application แปลงคำสั่งเป็นข้อความ JSON

Serial Library เติม newline
เพื่อกำหนดจุดสิ้นสุดของข้อความ

จากนั้นแปลงข้อความเป็น Byte
และส่งข้อมูลผ่าน Serial Port

#### 3.13.9 Communication Protocol

โปรเจกต์ใช้ JSON-lines Protocol
สำหรับทั้ง Telemetry และ Command

| Direction | Type | Fields |
|---|---|---|
| Device to App | telemetry | type, seq, level, ts_ms |
| App to Device | led | type, r, g, b |
| App to Device | rate | type, hz |

ตัวอย่าง Telemetry

```json
{"type":"telemetry","seq":100,"level":0.75,"ts_ms":1796963230000}
```

ตัวอย่าง LED Command

```json
{"type":"led","r":255,"g":0,"b":0}
```

ตัวอย่าง Rate Command

```json
{"type":"rate","hz":10}
```

ข้อมูลข้างต้นเป็นตัวอย่างอธิบาย Protocol
ไม่ใช่ผลการทดลองจริงของ Workshop 05

#### 3.13.10 LED Command

คำสั่ง LED ประกอบด้วยข้อมูล RGB

| Field | Type | Description |
|---|---|---|
| type | string | Command type |
| r | number | Red channel |
| g | number | Green channel |
| b | number | Blue channel |

ช่วงค่าของ RGB ตาม Data Model
คือ 0 ถึง 255

| Color | Hexadecimal | R | G | B |
|---|---|---:|---:|---:|
| Red | #ff0000 | 255 | 0 | 0 |
| Green | #00ff00 | 0 | 255 | 0 |
| Blue | #0000ff | 0 | 0 | 255 |
| White | #ffffff | 255 | 255 | 255 |
| Black | #000000 | 0 | 0 | 0 |

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant P as Python Device

    U->>B: Select color
    B->>B: Convert Hex to RGB
    B->>B: Update swatch
    B->>B: Generate JSON command
    B->>P: Send LED command
    P->>P: Update LED state
    P->>P: Print RGB confirmation
```

#### 3.13.11 Hexadecimal to RGB Conversion

รหัสสีแบบ Hexadecimal
ประกอบด้วยข้อมูลสาม Channel

```text
#RRGGBB
```

แต่ละ Channel ใช้ข้อมูล 8 บิต

ตัวอย่างเสริมสำหรับอธิบาย Bitwise Operation

```typescript
const value = parseInt("ff8000", 16);

const r = (value >> 16) & 255;
const g = (value >> 8) & 255;
const b = value & 255;

console.log(r, g, b);
```

Expected output:

```text
255 128 0
```

การใช้ Bitwise Operation
ช่วยแยกข้อมูล RGB
ออกจากค่าตัวเลข 24 บิต

#### 3.13.12 Telemetry Rate Command

Rate Command ใช้กำหนดความถี่
ในการสร้างข้อมูล Telemetry

```json
{"type":"rate","hz":10}
```

| Parameter | Configuration |
|---|---|
| UI Slider Minimum | 1 Hz |
| UI Slider Maximum | 20 Hz |
| UI Initial Value | 5 Hz |
| Device Rate Clamp Minimum | 0.1 Hz |
| Device Rate Clamp Maximum | 100 Hz |

ความสัมพันธ์ระหว่างความถี่และคาบเวลา

$$
T=\frac{1}{f}
$$

| Configured Rate | Nominal Period |
|---:|---:|
| 1 Hz | 1000 ms |
| 5 Hz | 200 ms |
| 10 Hz | 100 ms |
| 20 Hz | 50 ms |

ค่าคาบเวลาในตาราง
เป็นค่าตามการคำนวณทางทฤษฎี

ยังไม่ใช่ผลการวัดจริงของ Workshop 05

#### 3.13.13 Configured Rate and Actual Rate

จากการทดลอง Workshop 03 และ 04
พบว่าความถี่ที่ประมาณได้จาก Timestamp
มีค่าประมาณ 4.505 Hz

ขณะที่ค่าเริ่มต้นของ Device
ถูกกำหนดไว้ที่ 5 Hz

ความถี่ที่เกิดขึ้นจริง
อาจแตกต่างจากค่าที่กำหนด
เนื่องจากการทำงานของโปรแกรม Python
และการจัดตารางของระบบปฏิบัติการ

Fake Device มี Serial Read Timeout
และ Sleep Interval
ซึ่งอาจส่งผลต่อระยะเวลาในแต่ละรอบ

Workshop 05 จะทดลองเปลี่ยน Rate
และวิเคราะห์ผลที่เกิดขึ้นจริงเพิ่มเติม

#### 3.13.14 Bidirectional Communication

```mermaid
sequenceDiagram
    participant B as Browser
    participant V as Virtual Serial
    participant P as Python Device

    P->>V: Telemetry JSON
    V->>B: RX telemetry
    B->>B: Update gauge

    B->>V: TX rate command
    V->>P: Deliver command
    P->>P: Update telemetry rate

    loop Continuous monitoring
        P->>V: New telemetry
        V->>B: RX telemetry
        B->>B: Update gauge
    end
```

ระบบสามารถรับ Telemetry
พร้อมกับส่งคำสั่งควบคุม Device

#### 3.13.15 Command Verification

การสร้าง TX Log ไม่สามารถใช้ยืนยัน
ว่า Device ได้รับคำสั่งสำเร็จ

ต้องตรวจสอบหลักฐานเพิ่มเติม

| Evidence | Interpretation |
|---|---|
| Swatch updated | UI responds to user input |
| TX log displayed | Command generated |
| Python RGB output | LED command processed |
| Python rate output | Rate command processed |
| Telemetry interval changes | Device behavior changed |

Fake Device เก็บค่า RGB
ไว้ในตัวแปร led_state

แต่ยังไม่ได้ส่งค่า RGB กลับมา
ภายในข้อมูล Telemetry

ดังนั้น Swatch แสดง Requested Color
ไม่ใช่ Device-confirmed Color

#### 3.13.16 Device-side Validation

Python Fake Device ตรวจประเภทคำสั่ง
และจำกัด Rate ให้อยู่ในช่วงที่กำหนด

ตัวอย่างแนวคิดการจำกัดค่า

```python
def clamp_rate(hz):
    return max(0.1, min(100.0, hz))
```

ตัวอย่างนี้ใช้ประกอบการอธิบาย
ไม่ได้เพิ่มลงในโปรแกรมต้นฉบับ

การตรวจสอบข้อมูลใน Device
มีความสำคัญเนื่องจากคำสั่ง
อาจมาจาก Client อื่นได้

อย่างไรก็ตาม Source Code ปัจจุบัน
ยังไม่ได้ตรวจสอบชนิดและช่วงค่า
ของทุก Field อย่างครบถ้วน

#### 3.13.17 Experimental Procedure

1. ปิดแท็บ Workshop 04 เพื่อคืน COM8
2. คง Python Fake Device ให้ทำงานผ่าน COM3
3. เลือก Workshop 05 ผ่าน main.ts
4. เปิด Application ใน Chrome
5. กด Connect และเลือก COM8
6. ตรวจสอบการรับ Telemetry
7. ทดลองเลือกสีแดง
8. ตรวจสอบ TX Log และ Python Terminal
9. ทดลองสีเขียว สีน้ำเงิน สีขาว และสีดำ
10. ปรับ Telemetry Rate เป็น 1 Hz
11. ตรวจสอบคำสั่งและความถี่ที่เกิดขึ้น
12. ทดลอง Rate 5 Hz, 10 Hz และ 20 Hz
13. ตรวจสอบว่า Gauge ยังทำงานต่อเนื่อง
14. เก็บข้อมูล RX และ TX จริง
15. วิเคราะห์ผลการทดลอง

#### 3.13.18 Laboratory Results

การทดลอง Workshop 05: Web Serial Write
มีวัตถุประสงค์เพื่อศึกษาการรับส่งข้อมูล
แบบสองทิศทางระหว่าง Web Application
และ Python Fake Device

การทดลองใช้ Python 3.11.9 และ pyserial 3.5
ร่วมกับ Eltima Virtual Serial Port
คู่ COM3 และ COM8 ที่ติดตั้งอยู่เดิม

##### Actual Test Results

| Test ID | Test Description | Actual Result | Status |
|---|---|---|---|
| W05-T01 | Open Workshop 05 | Application displayed | PASS |
| W05-T02 | Connect Serial | COM8 connected | PASS |
| W05-T03 | LED command generation | TX JSON displayed | PASS |
| W05-T04 | LED command reception | Correct RGB reported by experimenter | PASS |
| W05-T05 | Rate command reception | Rate reception reported by experimenter | PASS |
| W05-T06 | Device behavior | Rate variation observed; controlled verification pending | Pending |
| W05-T07 | Bidirectional communication | TX and RX logs interleaved | PASS |
| W05-T08 | Continuous monitoring | Gauge updates during commands | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Defined Test Cases | 8 |
| Reported Passed | 7 |
| Failed | 0 |
| Pending | 1 |
| Reported Pass Rate | 87.5% |

```mermaid
xychart-beta
    title "Workshop 05 Laboratory Results"
    x-axis ["Passed", "Failed", "Pending"]
    y-axis "Number of Tests" 0 --> 8
    bar [7, 0, 1]
```

ผลการทดลองยืนยันการเปิด Application
การเชื่อมต่อ Serial Port
การสร้างคำสั่ง LED และ Rate
และการรับข้อมูล Telemetry ต่อเนื่อง

ผลการยืนยันการรับคำสั่งของ Python
อ้างอิงจากรายงานของผู้ทดลอง

ข้อความยืนยันจาก Python Terminal
ยังไม่ได้บันทึกแยกจาก Browser Log

##### Additional Instructor Exercises

| Exercise | Result |
|---|---|
| Invalid command handling | Not tested |
| Unknown command handling | Not tested |
| Device-confirmed LED swatch | Not implemented |
| Physical RGB LED control | Not tested |

#### 3.13.19 Actual Command Record

##### Communication Configuration

| Parameter | Configuration |
|---|---|
| Python | 3.11.9 |
| pyserial | 3.5 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Virtual Serial Driver | Eltima |
| Python Port | COM3 |
| Browser Port | COM8 |
| Baud Rate | 115200 |
| Protocol | JSON-lines |

##### Actual LED Commands

ตัวอย่างคำสั่งที่คัดเลือกจาก Browser Log จริง

```text
→ {"type":"led","r":32,"g":197,"b":238}
→ {"type":"led","r":32,"g":46,"b":238}
→ {"type":"led","r":235,"g":32,"b":238}
→ {"type":"led","r":32,"g":238,"b":132}
→ {"type":"led","r":183,"g":238,"b":32}
→ {"type":"led","r":32,"g":238,"b":170}
→ {"type":"led","r":32,"g":39,"b":238}
→ {"type":"led","r":32,"g":176,"b":238}
```

คำสั่งดังกล่าวเกิดขึ้นระหว่าง
การเปลี่ยนสีผ่าน Color Picker

ข้อมูล RGB สามารถแปลงกลับเป็น
รหัสสี Hexadecimal ได้ดังนี้

| Red | Green | Blue | Hexadecimal |
|---:|---:|---:|---|
| 32 | 197 | 238 | #20c5ee |
| 32 | 46 | 238 | #202eee |
| 235 | 32 | 238 | #eb20ee |
| 32 | 238 | 132 | #20ee84 |
| 183 | 238 | 32 | #b7ee20 |
| 32 | 238 | 170 | #20eeaa |
| 32 | 39 | 238 | #2027ee |
| 32 | 176 | 238 | #20b0ee |

การปรับ Color Picker อย่างต่อเนื่อง
ทำให้เกิด Input Events หลายครั้ง

Application จึงสร้างคำสั่ง LED
หลายข้อความระหว่างการเลือกสี

```mermaid
flowchart LR
    A["Color Picker"]
    A --> B["Input Event"]
    B --> C["Hex to RGB"]
    C --> D["JSON Command"]
    D --> E["TX Log"]
    D --> F["Serial Write"]
    F --> G["Python Device"]
```

##### LED Command Evidence

| Verification | Result |
|---|---|
| LED command generated | PASS |
| RGB fields present | PASS |
| Observed RGB values within 0–255 | PASS |
| Python receives RGB | PASS — experimenter reported |
| Exact Python confirmation log | Not recorded |
| LED state returned in Telemetry | Not implemented |
| Physical LED response | Not tested |

TX Log ยืนยันว่า Application
สร้างข้อความคำสั่งได้

แต่ไม่สามารถใช้ยืนยัน
การรับคำสั่งของ Device ได้เพียงลำพัง

##### Actual Rate Commands

ข้อมูลคำสั่ง Rate จาก Browser Log จริง

```text
→ {"type":"rate","hz":4}
→ {"type":"rate","hz":5}
→ {"type":"rate","hz":6}
→ {"type":"rate","hz":7}
→ {"type":"rate","hz":8}
→ {"type":"rate","hz":9}
→ {"type":"rate","hz":10}
→ {"type":"rate","hz":11}
→ {"type":"rate","hz":12}
→ {"type":"rate","hz":11}
→ {"type":"rate","hz":10}
→ {"type":"rate","hz":9}
→ {"type":"rate","hz":8}
```

ผลการทดลองพบคำสั่ง Rate จำนวน 13 ข้อความ

ค่าที่ Browser ขอส่งมีช่วงตั้งแต่
4 ถึง 12 Hz

คำสั่ง Rate สุดท้ายที่บันทึกคือ 8 Hz

ค่า 8 Hz ปรากฏบน User Interface
ในข้อมูลที่ผู้ทดลองส่งมาด้วย

อย่างไรก็ตาม ค่า Requested Rate
ต้องแยกจากค่า Device-confirmed Rate

เนื่องจากยังไม่มีข้อความยืนยัน
จาก Python Terminal โดยตรง

##### Actual Bidirectional Communication Record

ตัวอย่างช่วงข้อมูลที่มี TX และ RX
ปรากฏสลับกันจากการทดลองจริง

```text
← {"type": "telemetry", "seq": 34444, "level": 0.691, "ts_ms": 1796967181648}
→ {"type":"rate","hz":4}
→ {"type":"rate","hz":5}
← {"type": "telemetry", "seq": 34445, "level": 0.686, "ts_ms": 1796967181719}
→ {"type":"rate","hz":6}
→ {"type":"rate","hz":7}
→ {"type":"rate","hz":8}
→ {"type":"rate","hz":9}
→ {"type":"rate","hz":10}
→ {"type":"rate","hz":11}
→ {"type":"rate","hz":12}
← {"type": "telemetry", "seq": 34446, "level": 0.873, "ts_ms": 1796967181998}
← {"type": "telemetry", "seq": 34447, "level": 0.933, "ts_ms": 1796967182109}
```

ข้อมูลดังกล่าวแสดงว่า Application
ยังสามารถรับ Telemetry
ระหว่างที่มีการสร้างคำสั่งควบคุม

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant V as Virtual Serial
    participant P as Python Device

    P->>V: Telemetry
    V->>B: RX JSON
    B->>B: Update Gauge

    U->>B: Adjust Rate
    B->>B: Generate TX Command
    B->>V: Serial Write
    V->>P: Command

    P->>V: Subsequent Telemetry
    V->>B: RX JSON
    B->>B: Update Gauge
```

แผนภาพแสดงสถาปัตยกรรมการสื่อสาร
ตามการออกแบบของ Source Code ผู้สอน

#### 3.13.20 Telemetry Rate Analysis

##### Dataset Selection

ข้อมูลที่ผู้ทดลองส่งมาประกอบด้วย
Browser Log สองชุดที่มีข้อมูลซ้ำกัน

การวิเคราะห์เลือกใช้ Browser TX/RX Log
ชุดที่มีข้อมูลครบถ้วนกว่า

ไม่นำข้อมูลซ้ำมารวมกัน
เพื่อป้องกันการนับจำนวนข้อความผิดพลาด

##### Dataset Summary

| Parameter | Actual Result |
|---|---:|
| Telemetry Messages | 214 |
| First Sequence | 34375 |
| Last Sequence | 34588 |
| First Timestamp | 1796967174452 |
| Last Timestamp | 1796967211451 |
| Observation Duration | 36.999 seconds |
| Missing Sequence Numbers | 0 |
| Duplicate Sequence Numbers | 0 |

จำนวนข้อความตามช่วง Sequence

$$
N=34588-34375+1=214
$$

ระยะเวลาระหว่างข้อความแรก
และข้อความสุดท้าย

$$
\Delta t=1796967211451-1796967174452
$$

$$
\Delta t=36999\ ms
$$

ไม่พบ Sequence Number ที่ขาดหาย
ใน Browser Log ชุดที่ครบถ้วน

ข้อมูลชุดแรกไม่มี Sequence 34541
แต่พบข้อความนี้ใน Browser Log ชุดที่สอง

จึงไม่สรุปว่ามี Serial Packet Loss
จากความแตกต่างของข้อมูลที่คัดลอกมา

##### Telemetry Rate Calculation

ความถี่ของ Telemetry สามารถประมาณได้
จาก Timestamp ของข้อความที่มี Sequence ต่อเนื่อง

$$
T_{avg}=\frac{ts_{last}-ts_{first}}{N-1}
$$

$$
f_{observed}=\frac{1000}{T_{avg}}
$$

หรือ

$$
f_{observed}=
\frac{(N-1)\times1000}{ts_{last}-ts_{first}}
$$

เลือกช่วงที่ไม่มี TX Command แทรก
เพื่อลดผลกระทบจากการเปลี่ยน Parameter

ยังไม่ได้ยืนยัน Device Rate
ในทุกช่วงจาก Python Terminal

##### Measurement A: Before LED Commands

| Parameter | Actual Result |
|---|---:|
| First Sequence | 34375 |
| Last Sequence | 34402 |
| Number of Samples | 28 |
| First Timestamp | 1796967174452 |
| Last Timestamp | 1796967177448 |
| Duration | 2996 ms |
| Mean Interval | 110.96 ms |
| Estimated Rate | 9.012 Hz |

$$
f_A=\frac{27\times1000}{2996}
$$

$$
f_A\approx9.012\ Hz
$$

ค่า Device Rate ที่ตั้งไว้ในช่วงนี้
ไม่ได้รับการบันทึกโดยตรง

##### Measurement B: After LED Commands

| Parameter | Actual Result |
|---|---:|
| First Sequence | 34427 |
| Last Sequence | 34444 |
| Number of Samples | 18 |
| First Timestamp | 1796967179760 |
| Last Timestamp | 1796967181648 |
| Duration | 1888 ms |
| Mean Interval | 111.06 ms |
| Estimated Rate | 9.004 Hz |

$$
f_B=\frac{17\times1000}{1888}
$$

$$
f_B\approx9.004\ Hz
$$

อัตรา Telemetry ในช่วงนี้
ใกล้เคียงกับช่วงก่อนส่งคำสั่ง LED

##### Measurement C: After Requested Rate 12 Hz

ข้อมูลที่บันทึกหลังคำสั่ง TX Rate 12 Hz

```text
→ {"type":"rate","hz":12}
← {"type": "telemetry", "seq": 34446, "level": 0.873, "ts_ms": 1796967181998}
← {"type": "telemetry", "seq": 34447, "level": 0.933, "ts_ms": 1796967182109}
← {"type": "telemetry", "seq": 34448, "level": 0.863, "ts_ms": 1796967182220}
← {"type": "telemetry", "seq": 34449, "level": 0.88, "ts_ms": 1796967182330}
```

| Parameter | Actual Result |
|---|---:|
| Last Requested Rate in Selected Window | 12 Hz |
| First Sequence | 34446 |
| Last Sequence | 34449 |
| Number of Samples | 4 |
| Duration | 332 ms |
| Mean Interval | 110.67 ms |
| Estimated Rate | 9.036 Hz |

$$
f_C=\frac{3\times1000}{332}
$$

$$
f_C\approx9.036\ Hz
$$

ข้อมูลช่วงนี้มีเพียง 4 ข้อความ

จึงเป็นการประมาณความถี่เบื้องต้น
ยังไม่ใช่ผลวัด Steady-state Rate
ที่ได้รับการยืนยันจาก Device

##### Measurement D: After Requested Rate 8 Hz

เลือกช่วงข้อมูลหลังคำสั่ง TX Rate 8 Hz
โดยไม่รวมช่วงเปลี่ยนค่า Slider
หรือช่วงส่งคำสั่ง LED

| Parameter | Actual Result |
|---|---:|
| Last Requested Rate | 8 Hz |
| First Sequence | 34520 |
| Last Sequence | 34535 |
| Number of Samples | 16 |
| First Timestamp | 1796967197133 |
| Last Timestamp | 1796967200463 |
| Duration | 3330 ms |
| Mean Interval | 222.00 ms |
| Estimated Rate | 4.505 Hz |

$$
f_D=\frac{15\times1000}{3330}
$$

$$
f_D\approx4.505\ Hz
$$

ผลการวิเคราะห์แสดงว่า
อัตราการสร้าง Telemetry ในช่วงนี้
ลดลงจากช่วงประมาณ 9 Hz

##### Observed Rate Summary

| Measurement | Sequence Range | Mean Interval | Estimated Rate |
|---|---|---:|---:|
| A: Before LED Commands | 34375–34402 | 110.96 ms | 9.012 Hz |
| B: After LED Commands | 34427–34444 | 111.06 ms | 9.004 Hz |
| C: After TX Rate 12 Hz | 34446–34449 | 110.67 ms | 9.036 Hz |
| D: After TX Rate 8 Hz | 34520–34535 | 222.00 ms | 4.505 Hz |

```mermaid
xychart-beta
    title "Observed Telemetry Rate by Selected Window"
    x-axis ["A", "B", "C", "D"]
    y-axis "Estimated Rate (Hz)" 0 --> 12
    bar [9.012, 9.004, 9.036, 4.505]
```

ผลการวิเคราะห์พบการเปลี่ยนแปลง
ของอัตราการสร้าง Telemetry จริง

อย่างไรก็ตาม ยังไม่ได้ยืนยัน
ความสัมพันธ์เชิงสาเหตุระหว่าง
Rate Command แต่ละข้อความ
กับค่า Rate ที่ Device นำไปใช้งาน

##### Configured and Actual Rate Comparison

| Requested or Configured Rate | Nominal Period | Observed Period | Estimated Actual Rate | Evidence |
|---:|---:|---:|---:|---|
| 1 Hz | 1000 ms | Not measured | Not measured | No dedicated experiment |
| 5 Hz | 200 ms | 222.00 ms | 4.505 Hz | Workshop 04 startup and RX |
| 8 Hz | 125 ms | 222.00 ms | 4.505 Hz | Workshop 05 after TX |
| 10 Hz | 100 ms | Not measured | Not measured | TX recorded; no isolated window |
| 12 Hz | 83.33 ms | 110.67 ms | 9.036 Hz | Workshop 05 short RX window |
| 20 Hz | 50 ms | Not measured | Not measured | No dedicated experiment |

หมายเหตุ:

ข้อมูล 5 Hz มาจากผลการทดลอง
Workshop 04 ซึ่งมี Python Startup Log ยืนยัน

ข้อมูล 8 Hz และ 12 Hz มาจาก
การวิเคราะห์ย้อนหลังของ Workshop 05

ค่า Rate ในสองช่วงนี้
เป็น Requested Rate จาก Browser
ยังไม่ได้ยืนยันด้วย Python Terminal

##### Timing Deviation

หากใช้ Requested Rate เป็นค่าอ้างอิง
สามารถคำนวณความแตกต่างได้ดังนี้

$$
Deviation=
\frac{f_{observed}-f_{requested}}
{f_{requested}}\times100
$$

| Requested Rate | Estimated Rate | Relative Deviation |
|---:|---:|---:|
| 5 Hz | 4.505 Hz | -9.91% |
| 8 Hz | 4.505 Hz | -43.69% |
| 12 Hz | 9.036 Hz | -24.70% |

ค่าความแตกต่างสำหรับ 8 Hz และ 12 Hz
เป็นการเปรียบเทียบกับ Requested Rate

ไม่ใช่การวัดความคลาดเคลื่อน
จาก Device-confirmed Rate โดยตรง

#### 3.13.21 Limitations

การทดลอง Workshop 05 มีข้อจำกัดดังนี้

- ใช้ Python Fake Device แทน ESP32-S3
- ใช้ Virtual Serial Port แทน Physical Serial
- ไม่มีการควบคุม RGB LED จริง
- ไม่มีการบันทึก Python Command Log โดยตรง
- ไม่ได้แยกทดลองความถี่ 1, 5, 10 และ 20 Hz
- คำสั่ง Rate บางช่วงเปลี่ยนอย่างต่อเนื่อง
- ไม่ได้วัดเวลาในการส่งคำสั่งแบบ End-to-End
- ไม่ได้วัด Command Processing Latency
- ไม่ได้ทดสอบ Invalid Command
- ไม่ได้ทดสอบการทำงานระยะยาว
- ไม่มี LED Acknowledgement ใน Telemetry

ผลการวิเคราะห์ความถี่ใช้ Timestamp
ที่ Device สร้างขึ้น

ไม่ได้ใช้เวลาที่ Browser รับข้อมูล

จึงไม่สามารถสรุป Serial Throughput
หรือ Browser Rendering Latency ได้โดยตรง

#### 3.13.22 Discussion

##### Bidirectional Communication

Workshop 05 เพิ่มความสามารถ
จากการรับข้อมูล Telemetry
เป็นการสร้างและส่งคำสั่งควบคุม

Browser สามารถแสดงข้อมูล RX
ร่วมกับข้อความ TX ระหว่างการทำงาน

ผลดังกล่าวแสดงรูปแบบการสื่อสาร
สำหรับ Monitor and Control Application

```mermaid
flowchart LR
    A["User Interface"]
    A --> B["Command Encoder"]
    B --> C["Serial Transport"]
    C --> D["Python Device"]

    D --> E["Telemetry Generator"]
    E --> C
    C --> F["Telemetry Parser"]
    F --> G["Live Gauge"]
```

##### Blocking I/O and Timing

จากการศึกษา fake_device.py
พบว่าการอ่าน Serial กำหนด Timeout
ไว้ที่ 0.1 วินาที

เมื่อไม่มีข้อมูลคำสั่งเข้ามา
โปรแกรมมี Sleep Interval
เพิ่มเติม 0.01 วินาที

| Operation | Configured Time |
|---|---:|
| Serial Read Timeout | 100 ms |
| Sleep Interval | 10 ms |
| Approximate combined wait when no data | 110 ms |

เมื่อไม่มีข้อมูลเข้ามา
ระยะเวลาการวนรอบของโปรแกรม
อาจอยู่ใกล้เคียง 110 ms หรือมากกว่า

หากกำหนดช่วงส่ง Telemetry
ให้สั้นกว่าหรือไม่สอดคล้องกับ
ระยะเวลาการวนรอบของโปรแกรม

อัตราการส่งข้อมูลจริง
อาจแตกต่างจากค่าที่กำหนด

```mermaid
flowchart TD
    A["Check telemetry schedule"]
    A --> B{"Time reached?"}
    B -->|Yes| C["Send telemetry"]
    B -->|No| D["Read serial commands"]
    C --> D
    D --> E{"Incoming data?"}
    E -->|Yes| F["Process command"]
    E -->|No| G["Sleep"]
    F --> A
    G --> A
```

เมื่อกำหนด Rate เป็น 8 Hz
คาบเวลาตามทฤษฎีเท่ากับ 125 ms

หากการตรวจสอบเวลารอบแรก
เกิดขึ้นที่ประมาณ 111 ms
โปรแกรมอาจต้องรอตรวจสอบอีกรอบ
ที่ประมาณ 222 ms

จึงอาจอธิบายได้ว่า
เหตุใดจึงพบอัตราประมาณ 4.505 Hz

อย่างไรก็ตาม การอธิบายดังกล่าว
เป็นสมมติฐานจาก Source Code
และ Timestamp ที่ได้รับ

ยังไม่ได้ทดลองแยกสาเหตุโดยตรง

##### Command Burst Behavior

ระหว่างเปลี่ยนสี LED
พบข้อความ TX จำนวนมาก
ปรากฏสลับกับ Telemetry

Color Picker ใช้ Input Event
จึงสามารถสร้างคำสั่งหลายข้อความ
ภายในการเปลี่ยนสีครั้งเดียว

ผลดังกล่าวเป็นประเด็นสำคัญ
สำหรับการออกแบบระบบควบคุมจริง

| Design Consideration | Purpose |
|---|---|
| Debouncing | Reduce rapid repeated commands |
| Throttling | Limit command transmission rate |
| Command queue | Manage pending commands |
| Acknowledgement | Confirm device reception |
| Requested state | Track user-selected value |
| Confirmed state | Track device-reported value |

แนวทางดังกล่าวเป็นข้อเสนอสำหรับ
การพัฒนา Application ในอนาคต

ยังไม่ได้เพิ่มลงใน Source Code ผู้สอน

##### Relationship to Digital Twin

การพัฒนา Digital Twin จำเป็นต้องแยก
สถานะที่ผู้ใช้ร้องขอ
ออกจากสถานะที่ Device ยืนยันแล้ว

```mermaid
flowchart TD
    A["User Request"]
    A --> B["Requested State"]
    B --> C["Command Transmission"]
    C --> D["Device Processing"]
    D --> E["Device Feedback"]
    E --> F["Confirmed State"]
    F --> G["Digital Twin Update"]
```

Workshop 05 มีความสามารถด้าน
การสร้างคำสั่งและการรับ Telemetry

แต่ยังไม่มีข้อมูล LED State
ที่ส่งกลับมายืนยันกับ Browser

จึงยังไม่ถือว่าเป็น
Device State Synchronization
ที่สมบูรณ์

##### Application to Teaching and Learning

Workshop 05 สามารถนำไปใช้
เป็นกิจกรรมเรียนรู้สำหรับนักศึกษา
ด้านอิเล็กทรอนิกส์และเมคคาทรอนิกส์

| Learning Activity | Expected Learning Outcome |
|---|---|
| Generate RGB commands | Understand command encoding |
| Read TX and RX logs | Understand bidirectional communication |
| Analyze timestamps | Understand telemetry frequency |
| Compare requested and observed rates | Understand timing limitations |
| Inspect blocking read operations | Understand blocking I/O |
| Study command bursts | Understand event frequency |
| Design device feedback | Understand state synchronization |

กิจกรรมดังกล่าวเป็นข้อเสนอ
สำหรับประยุกต์ใช้ในการเรียนการสอน

ยังไม่ได้ทดลองประเมินผล
กับนักศึกษาจริง

##### Learning Reflection

จากการทดลองทำให้เข้าใจว่า
การส่งคำสั่งและการยืนยันผลคำสั่ง
เป็นคนละขั้นตอนของระบบสื่อสาร

การแสดงข้อความ TX บน Application
ไม่เพียงพอต่อการยืนยันว่า
Device ประมวลผลคำสั่งสำเร็จแล้ว

นอกจากนี้ ความถี่ที่กำหนดในโปรแกรม
อาจไม่ตรงกับความถี่ที่เกิดขึ้นจริง

การใช้ Timestamp และ Sequence Number
ช่วยให้สามารถวิเคราะห์พฤติกรรม
ของระบบได้จากข้อมูลที่บันทึกไว้

องค์ความรู้ดังกล่าวสามารถนำไปใช้
ในการพัฒนา Monitor and Control,
IoT Dashboard และ Digital Twin

#### 3.13.23 Laboratory Conclusion

การทดลอง Workshop 05: Web Serial Write
ผ่านการทดสอบตามรายงาน 7 จาก 8 รายการ

สามารถเปิด Application
เชื่อมต่อ Serial Port
สร้าง LED Command และ Rate Command
พร้อมรับข้อมูล Telemetry ได้ต่อเนื่อง

ข้อมูลจาก Browser Log
มี Telemetry จำนวน 214 ข้อความ

ไม่พบ Sequence Number ที่ขาดหาย
ในช่วงข้อมูลที่บันทึกครบถ้วน

จากการวิเคราะห์ Timestamp ย้อนหลัง
พบอัตรา Telemetry ประมาณ
9.004–9.036 Hz ในบางช่วง
และประมาณ 4.505 Hz ในอีกช่วงหนึ่ง

ผลดังกล่าวยืนยันการเปลี่ยนแปลง
ของอัตรา Telemetry ที่สังเกตได้

อย่างไรก็ตาม ยังต้องตรวจสอบ
Device-confirmed Rate
และทดลองแต่ละ Rate แบบควบคุม
ก่อนปิดกรณีทดสอบ W05-T06

**Workshop 05: PARTIAL PASS (7/8)**

**Reported Pass Rate: 87.5%**

**Serial Read: PASS**

**LED Command Generation: PASS**

**LED Command Reception: PASS — EXPERIMENTER REPORTED**

**Rate Command Reception: PASS — EXPERIMENTER REPORTED**

**Exact Python Command Log: NOT RECORDED**

**TX/RX Interleaving: PASS**

**Recorded Telemetry: 214 messages**

**Observed Sequence Gaps: 0**

**Observed Rate Variation: VERIFIED**

**Controlled Rate Verification: PENDING**

**Physical Hardware: NOT TESTED**

---


### 3.14 Workshop 06: Web Bluetooth

#### 3.14.1 Introduction

Workshop 06 มุ่งเน้นการศึกษา
การสื่อสารระหว่าง Web Application
และอุปกรณ์ Bluetooth Low Energy

จาก Workshop 03–05 ได้ศึกษาการรับส่งข้อมูล
ผ่าน Virtual Serial Port

Workshop 06 เปลี่ยนช่องทางสื่อสาร
เป็น Bluetooth แบบไร้สาย
โดยใช้ Smartphone เป็น BLE Peripheral

Smartphone ทำหน้าที่เป็น GATT Server
เพื่อให้ Browser สามารถเชื่อมต่อ
และอ่านข้อมูลจาก Characteristic ได้

#### 3.14.2 Learning Objectives

- เข้าใจหลักการ Bluetooth Low Energy
- เข้าใจ Central และ Peripheral
- เข้าใจ GATT Client และ GATT Server
- เข้าใจ Service และ Characteristic
- เข้าใจ UUID
- สามารถค้นหา BLE Device ผ่าน Browser
- สามารถเชื่อมต่อ GATT Server
- สามารถอ่าน Battery Level Characteristic
- เข้าใจความแตกต่างระหว่าง Read, Write และ Notify
- สามารถเปรียบเทียบ Web Serial กับ Web Bluetooth

#### 3.14.3 Original Source Code

- [Workshop 06 Documentation](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/06-web-bluetooth.md)
- [Workshop 06 Source Code](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/workshops/w06_web_bluetooth.ts)
- [nRF Connect Documentation](https://github.com/nordicsemi/Android-nRF-Connect/blob/main/documentation/README.md)

| File | Responsibility |
|---|---|
| src/main.ts | Workshop selection |
| src/workshops/w06_web_bluetooth.ts | BLE connection and characteristic read |
| src/lib/ui.ts | Shared UI components |

ใช้ Source Code ต้นฉบับของผู้สอน
โดยเปลี่ยนเฉพาะ Workshop Selection

#### 3.14.4 Development Environment

| Component | Configuration |
|---|---|
| Operating System | Windows |
| Browser | Google Chrome |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Web Bluetooth Type Definitions | 0.0.21 |
| Smartphone | Pending verification |
| nRF Connect | Pending verification |
| Bluetooth Adapter | Pending verification |

Workshop 06 ไม่จำเป็นต้องใช้
Python Fake Device หรือ Virtual Serial Port

#### 3.14.5 Workshop Selection

```typescript
import "./styles.css";
import { run } from "./workshops/w06_web_bluetooth";

run();
```

#### 3.14.6 System Architecture

```mermaid
flowchart LR
    A["Browser Application"]
    A <--> B["Web Bluetooth API"]
    B <--> C["Windows Bluetooth Adapter"]
    C <-->|BLE| D["Smartphone"]
    D <--> E["GATT Server"]
    E --> F["Battery Service"]
    F --> G["Battery Level Characteristic"]
```

Browser ใช้ Web Bluetooth API
เป็นตัวกลางสำหรับเข้าถึง BLE Peripheral

การเข้าถึงอุปกรณ์ต้องผ่าน
กระบวนการเลือกอุปกรณ์และขอสิทธิ์

#### 3.14.7 BLE Roles

| Role | Device |
|---|---|
| Central | Browser and PC |
| Peripheral | Smartphone |
| GATT Client | Browser Application |
| GATT Server | nRF Connect |

Central ทำหน้าที่เริ่มการเชื่อมต่อ

Peripheral เปิดให้ค้นพบและเชื่อมต่อ

GATT Server จัดเตรียมข้อมูล
ที่ GATT Client สามารถเข้าถึงได้

#### 3.14.8 GATT Hierarchy

```mermaid
flowchart TD
    A["BLE Peripheral"]
    A --> B["GATT Server"]
    B --> C["Service"]
    C --> D["Characteristic"]
    D --> E["Value"]
```

| Layer | Meaning |
|---|---|
| Service | Group of related attributes |
| Characteristic | Data item and supported operations |
| Value | Actual data |

#### 3.14.9 Battery Service Configuration

| Parameter | Configuration |
|---|---|
| Service | battery_service |
| Service UUID | 180F |
| Characteristic | battery_level |
| Characteristic UUID | 2A19 |
| Data Type | Unsigned 8-bit integer |
| Required Operation | Read |
| Expected Value Range | 0–100 |

ตัวอย่างค่าที่ใช้กำหนดในการทดลอง

| Hexadecimal | Decimal |
|---|---:|
| 00 | 0 |
| 19 | 25 |
| 2A | 42 |
| 32 | 50 |
| 4B | 75 |
| 64 | 100 |

ค่าข้างต้นเป็นตัวอย่างการกำหนดข้อมูล
ยังไม่ใช่ผลการอ่านจาก Smartphone จริง

#### 3.14.10 BLE Advertising

BLE Advertising ช่วยให้อุปกรณ์
สามารถประกาศข้อมูลเพื่อให้ Central ค้นพบ

ข้อมูล Advertising อาจประกอบด้วย
Device Name และ Service UUID

```mermaid
sequenceDiagram
    participant P as Smartphone
    participant B as Browser

    P-->>B: BLE Advertising
    B->>B: Device Discovery
    B->>P: Connection Request
    P-->>B: Connection Established
```

การประกาศ Service UUID
ไม่ได้หมายความว่าอุปกรณ์
มี GATT Service ที่ใช้งานได้เสมอไป

ต้องกำหนด GATT Server
ให้ตรงกับข้อมูลที่ Application ต้องการ

#### 3.14.11 Web Bluetooth Connection

Source Code ของผู้สอน
ใช้ requestDevice สำหรับค้นหา
และขอสิทธิ์เข้าถึง BLE Device

หลังจากผู้ใช้เลือกอุปกรณ์แล้ว
Application เรียก gatt.connect()
เพื่อเปิดการเชื่อมต่อ

| API | Responsibility |
|---|---|
| requestDevice | Request device selection |
| gatt.connect | Establish GATT connection |
| getPrimaryService | Discover service |
| getCharacteristic | Discover characteristic |
| readValue | Read characteristic value |
| getUint8 | Decode unsigned byte |

#### 3.14.12 Characteristic Reading

ลำดับการอ่าน Battery Level

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant P as BLE Peripheral

    U->>B: Scan and connect
    B-->>U: Device picker
    U->>B: Select device
    B->>P: GATT connect
    B->>P: Discover Battery Service
    B->>P: Discover Battery Level
    B->>P: Read value
    P-->>B: Characteristic value
    B->>B: Decode uint8
    B-->>U: Display battery level
```

ตัวอย่างเพิ่มเติมสำหรับอธิบาย
การอ่านค่าจาก DataView

```typescript
const buffer = new ArrayBuffer(1);
const data = new DataView(buffer);

data.setUint8(0, 42);

console.log(data.getUint8(0));
```

Expected output:

```text
42
```

ตัวอย่างนี้ใช้ศึกษาการแปลงข้อมูล
ไม่ได้เพิ่มลงใน Source Code ผู้สอน
และไม่ได้อ่านค่า BLE จริง

#### 3.14.13 Read, Write and Notify

| Operation | Description | Workshop Status |
|---|---|---|
| Read | Client requests current value | Planned experiment |
| Write | Client sends a value | Not implemented |
| Notify | Server pushes updated values | Additional exercise |

Workshop ต้นฉบับเน้นการค้นหา
เชื่อมต่อ และอ่าน Characteristic

ยังไม่ได้ Implement ระบบควบคุม
หรือการรับ Telemetry แบบ Notification

#### 3.14.14 Comparison with Web Serial

| Feature | Web Serial | Web Bluetooth |
|---|---|---|
| Transport | Serial | BLE |
| Data Format | Byte stream | GATT attributes |
| Device Selection | requestPort | requestDevice |
| Connection | port.open | gatt.connect |
| Data Read | ReadableStream | readValue |
| Data Write | WritableStream | Characteristic write |
| Continuous Data | Stream | Notification |
| Experiment Device | Python | Smartphone |

ทั้งสอง API ต้องพิจารณา
ความพร้อมของ Browser
และสิทธิ์ในการเข้าถึงอุปกรณ์

#### 3.14.15 Experimental Procedure

1. ปิดการเชื่อมต่อ Workshop 05
2. หยุด Python Fake Device
3. ตรวจสอบ Bluetooth Adapter บน Windows
4. เปิด Bluetooth บน PC และ Smartphone
5. เปิด nRF Connect
6. กำหนด GATT Server
7. เพิ่ม Battery Service
8. เพิ่ม Battery Level Characteristic
9. กำหนด Read Property และ Permission
10. เปิด Connectable Advertising
11. เลือก Workshop 06 ผ่าน main.ts
12. เปิด Application ใน Chrome
13. กด Scan and connect
14. เลือก Smartphone
15. ตรวจสอบ GATT Connection
16. ตรวจสอบ Battery Level
17. บันทึกผลการทดลองจริง

#### 3.14.16 Laboratory Results

การทดลอง Workshop 06: Web Bluetooth
มีวัตถุประสงค์เพื่อศึกษาการสื่อสาร
ระหว่าง Web Application และอุปกรณ์ BLE

การทดลองใช้ Google Chrome บน Windows
ร่วมกับ Smartphone ระบบปฏิบัติการ Android
ซึ่งทำหน้าที่เป็น BLE Peripheral

##### Actual Test Results

| Test ID | Test Description | Actual Result | Status |
|---|---|---|---|
| W06-T01 | Open Workshop 06 | Application displayed | PASS |
| W06-T02 | BLE Advertising | Advertising active | PASS |
| W06-T03 | Device Discovery | Smartphone discovered | PASS |
| W06-T04 | GATT Connection | Connection successful | PASS |
| W06-T05 | Battery Service | Service accessible | PASS |
| W06-T06 | Battery Characteristic | Characteristic accessible | PASS |
| W06-T07 | Characteristic Read | Battery Level displayed | PASS |
| W06-T08 | GATT Knowledge | Service, Characteristic and Value identified | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Total Test Cases | 8 |
| Passed | 8 |
| Failed | 0 |
| Pending | 0 |
| Reported Pass Rate | 100% |

```mermaid
xychart-beta
    title "Workshop 06 Laboratory Results"
    x-axis ["Passed", "Failed", "Pending"]
    y-axis "Number of Tests" 0 --> 8
    bar [8, 0, 0]
```

ผลการทดลองผ่านครบทั้ง 8 รายการ
ตามรายงานของผู้ทดลอง

W06-T01 ถึง W06-T07
เป็นการตรวจสอบพฤติกรรมของระบบ

W06-T08 เป็นการตรวจสอบความเข้าใจ
เกี่ยวกับโครงสร้างข้อมูล GATT

ยังไม่ได้บันทึก Browser Log
และค่า Characteristic ที่อ่านได้โดยละเอียด

#### 3.14.17 Actual BLE Record

##### Development Environment

| Component | Configuration |
|---|---|
| Operating System | Windows |
| Browser | Google Chrome |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Smartphone OS | Android |
| Communication | Bluetooth Low Energy |
| Web Bluetooth API | Previously verified |

##### BLE Communication Architecture

```mermaid
flowchart LR
    subgraph PC["Windows Computer"]
        A["Chrome"]
        B["Web Bluetooth API"]
        C["Bluetooth Adapter"]

        A <--> B
        B <--> C
    end

    subgraph PHONE["Android Smartphone"]
        D["BLE Peripheral"]
        E["GATT Server"]
        F["Battery Service"]
        G["Battery Level"]

        D <--> E
        E --> F
        F --> G
    end

    C <-->|Bluetooth Low Energy| D
```

Browser ทำหน้าที่เป็น GATT Client
และ Smartphone ทำหน้าที่เป็น GATT Server

การรับข้อมูลไม่จำเป็นต้องใช้
Python Fake Device หรือ Virtual Serial Port

##### Actual BLE Verification

| Parameter | Actual Result |
|---|---|
| Smartphone Operating System | Android |
| Smartphone Model | Not recorded |
| nRF Connect Version | Not recorded |
| BLE Advertising | PASS |
| Device Discovery | PASS |
| Discovered Device Name | Not recorded |
| GATT Connection | PASS |
| Battery Service Access | PASS |
| Battery Characteristic Access | PASS |
| Characteristic Read | PASS |
| Configured Characteristic Value | Not recorded |
| Observed Battery Level | Not recorded |
| Browser BLE Log | Not recorded |
| Additional Observations | Not recorded |

ผล PASS ในตารางอ้างอิงจาก
การยืนยันของผู้ทดลอง

ค่า Battery Level ที่อ่านได้
ไม่ได้ถูกบันทึกเป็นตัวเลข

จึงไม่สามารถนำไปเปรียบเทียบ
กับค่าที่กำหนดไว้ใน GATT Server ได้

##### GATT Data Model

จากการศึกษา Source Code ของผู้สอน
พบว่า Application ใช้ Battery Service
และ Battery Level Characteristic

| Attribute | Name | UUID |
|---|---|---|
| Service | Battery Service | 180F |
| Characteristic | Battery Level | 2A19 |
| Value | Unsigned 8-bit integer | Not applicable |

```mermaid
flowchart TD
    A["Android BLE Peripheral"]
    A --> B["GATT Server"]
    B --> C["Battery Service: 180F"]
    C --> D["Battery Level: 2A19"]
    D --> E["Unsigned 8-bit Value"]
```

โปรแกรมอ่านข้อมูลจาก Characteristic
แล้วแปลงข้อมูลหนึ่งไบต์เป็นตัวเลข
ด้วย getUint8(0)

ค่าที่อ่านได้จะถูกแสดงในหน่วยเปอร์เซ็นต์

##### BLE Connection Sequence

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant P as Smartphone

    P-->>B: BLE Advertising

    U->>B: Scan and connect
    B-->>U: Device picker
    U->>B: Select Smartphone

    B->>P: GATT connect
    P-->>B: Connection established

    B->>P: Discover Battery Service
    B->>P: Discover Battery Characteristic
    B->>P: Read characteristic value
    P-->>B: Return value

    B->>B: Decode unsigned byte
    B-->>U: Display Battery Level
```

แผนภาพแสดงลำดับการทำงาน
ตาม Source Code และกระบวนการทดลอง

ไม่ใช่ Packet Capture
หรือบันทึกเวลาการสื่อสารจริง

##### Evidence Summary

| Verification | Result |
|---|---|
| Web Bluetooth API availability | PASS |
| BLE Advertising | PASS — experimenter reported |
| Smartphone Discovery | PASS — experimenter reported |
| GATT Connection | PASS — experimenter reported |
| Service Access | PASS — experimenter reported |
| Characteristic Access | PASS — experimenter reported |
| Characteristic Reading | PASS — experimenter reported |
| Exact Battery Value | Not recorded |
| Exact Browser Log | Not recorded |
| BLE Write | Not tested |
| BLE Notification | Not tested |

#### 3.14.18 Limitations

การทดลอง Workshop 06 มีข้อจำกัดดังนี้

- ไม่ได้บันทึกชื่อและรุ่นของ Smartphone
- ไม่ได้บันทึกเวอร์ชันของ nRF Connect
- ไม่ได้บันทึกค่า Battery Level ที่อ่านได้
- ไม่ได้คัดลอกข้อความ Browser BLE Log
- ยังไม่ได้ทดสอบ BLE Write
- ยังไม่ได้ทดสอบ BLE Notification
- ยังไม่ได้ทดสอบการเชื่อมต่อใหม่หลังสัญญาณขาดหาย
- ยังไม่ได้วัด Connection Latency
- ยังไม่ได้วัดระยะการสื่อสาร
- ยังไม่ได้วัด BLE Throughput
- ยังไม่ได้ทดลองกับ ESP32-S3

ผลการทดลองยืนยันความสำเร็จ
ตามกรณีทดสอบที่ผู้ทดลองรายงาน

แต่ยังไม่มีข้อมูลเชิงปริมาณ
สำหรับวิเคราะห์ประสิทธิภาพการสื่อสาร BLE

นอกจากนี้ Battery Level ที่อ่านจาก Smartphone
อาจเป็นค่าจำลองจาก GATT Server

ไม่จำเป็นต้องเป็นระดับแบตเตอรี่จริง
ของอุปกรณ์

#### 3.14.19 Discussion

##### Web Bluetooth Communication

ผลการทดลอง Workshop 06 แสดงให้เห็นว่า
Browser สามารถใช้ Web Bluetooth API
ในการค้นหาและเข้าถึงข้อมูลของ BLE Peripheral

การสื่อสารใช้โครงสร้างข้อมูล GATT
ซึ่งแตกต่างจากการรับส่ง Byte Stream
ผ่าน Web Serial

การเข้าถึงข้อมูลต้องระบุ Service
และ Characteristic ที่เกี่ยวข้อง

Application จึงสามารถเลือกอ่านข้อมูล
ที่ต้องการจากอุปกรณ์ได้

##### Comparison with Previous Workshops

| Feature | Workshop 03–05 | Workshop 06 |
|---|---|---|
| Communication API | Web Serial | Web Bluetooth |
| Device | Python Fake Device | Android Smartphone |
| Transport | Virtual Serial Port | BLE |
| Physical Connection | Virtual interface | Wireless |
| Data Structure | JSON-lines | GATT attributes |
| Device Selection | requestPort | requestDevice |
| Connection | port.open | gatt.connect |
| Data Reading | ReadableStream | readValue |
| Data Writing | Tested in Workshop 05 | Not tested |
| Continuous Telemetry | Tested | Not tested |
| Device Discovery | Serial picker | BLE picker |

##### Communication Abstraction

```mermaid
flowchart TD
    A["Monitor and Control Application"]

    A --> B["Application Logic"]

    B --> C["Serial Transport"]
    B --> D["Bluetooth Transport"]

    C --> E["Serial Device"]
    D --> F["BLE Device"]

    E --> G["Device Data"]
    F --> G
```

การแยก Application Logic
ออกจาก Communication Transport

ช่วยให้สามารถออกแบบ Application
ที่รองรับช่องทางสื่อสารหลายรูปแบบได้

อย่างไรก็ตาม Workshop ปัจจุบัน
ยังไม่ได้รวม Web Serial และ Web Bluetooth
ไว้ภายใต้ Transport Interface เดียวกัน

##### Read, Write and Notify

| Operation | Purpose | Workshop 06 Result |
|---|---|---|
| Read | Request current characteristic value | PASS |
| Write | Send data to peripheral | Not tested |
| Notify | Receive updated values automatically | Not tested |

การอ่าน Characteristic แบบ Read
เหมาะสำหรับข้อมูลที่ต้องการอ่านเป็นครั้งคราว

ส่วน Notification สามารถนำไปใช้
กับข้อมูลเซนเซอร์ที่เปลี่ยนแปลงต่อเนื่อง

การควบคุม Device ผ่าน BLE
จำเป็นต้องมี Characteristic
ที่รองรับการเขียนข้อมูลเพิ่มเติม

##### Application to Teaching and Learning

องค์ความรู้จาก Workshop 06
สามารถนำไปประยุกต์ใช้จัดกิจกรรมการเรียนรู้
ด้านไมโครคอนโทรลเลอร์และ IoT

| Learning Activity | Expected Learning Outcome |
|---|---|
| Configure BLE Advertising | Understand device discovery |
| Configure GATT Server | Understand BLE data organization |
| Identify Service UUID | Understand service identification |
| Identify Characteristic UUID | Understand data identification |
| Read characteristic | Understand BLE data access |
| Decode a byte | Understand binary data representation |
| Compare communication APIs | Select appropriate communication methods |

ตัวอย่างกิจกรรมต่อยอด ได้แก่

- ระบบอ่านอุณหภูมิผ่าน BLE
- ระบบติดตามสถานะแบตเตอรี่
- ระบบตรวจวัดระดับเสียง
- ระบบควบคุม LED ผ่าน BLE
- ระบบควบคุมมอเตอร์ไร้สาย
- Digital Twin ที่เชื่อมต่อผ่าน BLE

กิจกรรมเหล่านี้เป็นข้อเสนอ
สำหรับการนำความรู้ไปใช้ในการสอน

ยังไม่ได้ทดลองหรือประเมินผล
กับนักศึกษาจริง

##### Learning Reflection

จากการทดลองทำให้เข้าใจว่า
การสื่อสารผ่าน Bluetooth Low Energy
มีโครงสร้างข้อมูลที่แตกต่าง
จากการสื่อสารผ่าน Serial Port

การศึกษา Service และ Characteristic
ช่วยให้เข้าใจวิธีจัดเตรียมข้อมูล
สำหรับ Application ที่เชื่อมต่ออุปกรณ์

การเลือกช่องทางสื่อสารควรพิจารณา
ลักษณะของข้อมูล ความถี่ในการรับส่ง
ความเข้ากันได้ของอุปกรณ์
และข้อกำหนดของระบบ

องค์ความรู้ดังกล่าวสามารถนำไปใช้
ในการพัฒนาระบบ IoT
Monitor and Control และ Digital Twin

#### 3.14.20 Laboratory Conclusion

การทดลอง Workshop 06: Web Bluetooth
ดำเนินการสำเร็จตามรายงานของผู้ทดลอง

สามารถเปิด Application
ค้นพบ Android Smartphone
เชื่อมต่อ GATT Server
เข้าถึง Battery Service
และอ่าน Battery Level Characteristic ได้

ผลการทดลองผ่านครบทั้ง 8 รายการ
คิดเป็นร้อยละ 100 ของกรณีทดสอบที่กำหนด

อย่างไรก็ตาม ไม่ได้บันทึกค่า Battery Level
และข้อความ Browser Log โดยละเอียด

ผลการทดลองจึงยืนยันความสำเร็จ
ด้านการทำงานตามขอบเขตที่กำหนด
โดยยังไม่มีหลักฐานเชิงปริมาณ
สำหรับวิเคราะห์ประสิทธิภาพ BLE

**Workshop 06: REPORTED PASS (8/8)**

**Smartphone OS: Android**

**BLE Advertising: PASS**

**BLE Device Discovery: PASS**

**GATT Connection: PASS**

**Battery Service Access: PASS**

**Characteristic Read: PASS**

**Exact Battery Level: NOT RECORDED**

**Browser BLE Log: NOT RECORDED**

**BLE Notification: NOT TESTED**

**BLE Write: NOT TESTED**

---



### 3.15 Workshop 07: Capstone Dashboard

#### 3.15.1 Introduction

Workshop 07 เป็นกิจกรรมบูรณาการ
องค์ความรู้จาก Workshop ก่อนหน้า

มีวัตถุประสงค์เพื่อพัฒนา
Monitor and Control Application
ที่สามารถรับข้อมูล ส่งคำสั่ง
และจัดการวงจรชีวิตการเชื่อมต่อได้

การทดลองใช้ Python Fake Device
ร่วมกับ Eltima Virtual Serial Port
โดยยังไม่เชื่อมต่อ ESP32-S3 จริง

#### 3.15.2 Learning Objectives

- สามารถพัฒนา Monitor and Control Dashboard
- เข้าใจ Bidirectional Communication
- สามารถจัดการ Serial Connection
- สามารถรับและแสดง Live Telemetry
- สามารถส่งคำสั่ง LED และ Rate
- เข้าใจ Connection Lifecycle
- สามารถทดลอง Disconnect และ Reconnect
- สามารถวิเคราะห์ Actual Telemetry Rate
- เข้าใจข้อจำกัดของ Blocking I/O
- เตรียมความพร้อมสำหรับเชื่อมต่อ Physical Hardware

#### 3.15.3 Original Source Code

- [Workshop 07 Documentation](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/07-dashboard.md)
- [Capstone Dashboard Source Code](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/workshops/w07_dashboard.ts)
- [Serial Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/serial.ts)
- [Protocol Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/protocol.ts)
- [Shared UI Library](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/src/lib/ui.ts)
- [Python Fake Device](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/week03-app/device/fake_device.py)

| File | Responsibility |
|---|---|
| main.ts | Workshop selection |
| w07_dashboard.ts | Integrated dashboard |
| serial.ts | Serial communication |
| protocol.ts | Message encoding and parsing |
| ui.ts | Shared user interface |
| fake_device.py | Device simulation |

การทดลองใช้ Source Code ของผู้สอน
โดยเปลี่ยนเฉพาะ Workshop Selection

#### 3.15.4 Development Environment

| Component | Configuration |
|---|---|
| Operating System | Windows |
| PowerShell | 7.6.11 |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Python | 3.11.9 |
| pyserial | 3.5 |
| Virtual Serial Driver | Eltima |
| Python Port | COM3 |
| Browser Port | COM8 |
| Baud Rate | 115200 |

#### 3.15.5 Workshop Selection

```typescript
import "./styles.css";

import { run } from "./workshops/w07_dashboard";

run();
```

#### 3.15.6 System Architecture

```mermaid
flowchart LR
    A["User"]
    A --> B["Dashboard"]
    B --> C["Command Encoder"]
    C --> D["Serial Transport"]

    D <-->|COM8 and COM3| E["Python Fake Device"]

    E --> F["Telemetry"]
    F --> D

    D --> G["Telemetry Parser"]
    G --> H["Live Gauge"]
    D --> I["RX Log"]
```

Dashboard รวมความสามารถด้าน
Monitoring และ Control

Device ส่งข้อมูล Telemetry
และ Application ส่งคำสั่งควบคุม
ผ่าน Serial Interface

#### 3.15.7 Dashboard Components

| Component | Responsibility |
|---|---|
| Connection Status | Display connection state |
| Connect Button | Open serial port |
| Disconnect Button | Close serial port |
| Color Picker | Select LED color |
| Color Swatch | Display requested color |
| Rate Slider | Select telemetry rate |
| Live Gauge | Display telemetry level |
| Log | Display RX and system messages |

#### 3.15.8 Connection Lifecycle

Connection Lifecycle เป็นกระบวนการ
จัดการการเชื่อมต่ออุปกรณ์
ตั้งแต่เปิดการเชื่อมต่อ
จนถึงการคืนทรัพยากร

```mermaid
stateDiagram-v2
    [*] --> Disconnected
    Disconnected --> Connected: Connect succeeds
    Connected --> Disconnected: Disconnect succeeds
    Disconnected --> Error: Connection fails
```

หลังเชื่อมต่อสำเร็จ
Connect Button ถูกปิดการใช้งาน

หลัง Disconnect สำเร็จ
Connect Button สามารถใช้งานได้อีกครั้ง

#### 3.15.9 Asynchronous Programming

การเปิดและปิด Serial Port
เป็นการทำงานแบบ Asynchronous

Application ใช้ async และ await
เพื่อรอผลของการดำเนินการ

ตัวอย่างแนวคิด

```typescript
async function execute() {
    await connectDevice();
    updateConnectionState();
}
```

ตัวอย่างดังกล่าวใช้ประกอบการอธิบาย
ไม่ใช่ฟังก์ชันที่เพิ่มลงในโปรเจกต์

#### 3.15.10 Serial Resource Management

Serial Port เป็นทรัพยากร
ที่ไม่ควรถูกเปิดซ้ำโดยหลายโปรแกรม
ในเวลาเดียวกัน

การ Disconnect ที่สมบูรณ์
ต้องคืนทรัพยากรที่เกี่ยวข้องกับ
ReadableStream และ WritableStream

```mermaid
flowchart TD
    A["Disconnect request"]
    A --> B["Close writer"]
    B --> C["Cancel reader"]
    C --> D["Close serial port"]
    D --> E["Clear device reference"]
    E --> F["Update connection status"]
    F --> G["Enable Connect Button"]
```

แผนภาพแสดงลำดับการทำงานที่ตั้งใจไว้

ความสำเร็จของการคืนทรัพยากร
ต้องตรวจสอบจากการทดลองจริง

#### 3.15.11 LED Command

LED Command ใช้ส่งค่า RGB
จาก Application ไปยัง Device

ตัวอย่างข้อความ

```json
{"type":"led","r":255,"g":0,"b":0}
```

Python Fake Device ประมวลผลคำสั่ง
และแสดงค่าที่ได้รับใน Terminal

การเปลี่ยน Swatch เพียงอย่างเดียว
ไม่สามารถยืนยันการรับคำสั่งของ Device

#### 3.15.12 Telemetry Rate Command

Rate Command ใช้กำหนดความถี่
ในการสร้าง Telemetry

```json
{"type":"rate","hz":10}
```

| Configured Rate | Nominal Period |
|---:|---:|
| 1 Hz | 1000 ms |
| 5 Hz | 200 ms |
| 10 Hz | 100 ms |
| 20 Hz | 50 ms |

ค่าที่กำหนดในโปรแกรม
อาจแตกต่างจากความถี่ที่เกิดขึ้นจริง

#### 3.15.13 Bidirectional Communication

```mermaid
sequenceDiagram
    participant U as User
    participant B as Dashboard
    participant P as Python Device

    U->>B: Connect
    B->>B: Open serial port

    P-->>B: Telemetry
    B->>B: Update gauge

    U->>B: Select LED color
    B->>P: LED command

    U->>B: Adjust rate
    B->>P: Rate command

    P-->>B: Subsequent telemetry

    U->>B: Disconnect
    B->>B: Close serial port

    U->>B: Reconnect
    B->>B: Open serial port again
```

#### 3.15.14 Source Code and Documentation Observations

จากการเปรียบเทียบเอกสาร Workshop
กับ Source Code ปัจจุบัน
พบรายละเอียดที่ต้องตรวจสอบเพิ่มเติม

| Feature | Source-level Observation |
|---|---|
| RX logging | Implemented |
| TX logging | No explicit TX logging in w07 |
| Connect button lock | After successful connection |
| Connecting state | Not fully implemented |
| Disconnect | Implemented; runtime verification pending |
| Automatic reconnect | Not implemented |
| Stale indicator | Not implemented |
| Device-confirmed LED state | Not implemented |

การทดลองจะรักษา Source Code ต้นฉบับ

หากพบความแตกต่างจากเอกสาร
จะบันทึกผลตามพฤติกรรมที่สังเกตได้จริง

#### 3.15.15 Controlled Telemetry Rate Experiment

##### Research Question

เมื่อเปลี่ยนค่า Telemetry Rate
จาก Browser ไปยัง Python Fake Device

ความถี่ที่เกิดขึ้นจริง
สัมพันธ์กับค่าที่กำหนดอย่างไร

##### Experimental Variables

| Variable | Description |
|---|---|
| Independent Variable | Configured Telemetry Rate |
| Dependent Variable | Estimated Actual Rate |
| Controlled Variable | Python Process |
| Controlled Variable | Serial Port Pair |
| Controlled Variable | Baud Rate |
| Controlled Variable | No LED input during measurement |
| Samples per window | 8 |

##### Experimental Conditions

| Condition | Configured Rate |
|---|---:|
| A | 1 Hz |
| B | 5 Hz |
| C | 10 Hz |
| D | 20 Hz |

แต่ละเงื่อนไขต้องตรวจสอบ
ข้อความยืนยันจาก Python Terminal

ก่อนเก็บข้อมูลต้องรอให้ Device
ทำงานด้วยค่า Rate ที่กำหนด

#### 3.15.16 Telemetry Rate Calculation

คาบเวลาเฉลี่ยคำนวณจาก

$$
T_{avg}=
\frac{ts_{last}-ts_{first}}{N-1}
$$

ความถี่ที่ประมาณได้คำนวณจาก

$$
f_{observed}=\frac{1000}{T_{avg}}
$$

ความแตกต่างของความถี่คำนวณจาก

$$
Deviation=
\frac{f_{observed}-f_{configured}}
{f_{configured}}\times100
$$

การคำนวณใช้ข้อมูลที่มี Sequence ต่อเนื่อง
และอยู่ในช่วง Rate เดียวกัน

#### 3.15.17 Supplemental Analysis Tool

ใช้ JavaScript ผ่าน Chrome DevTools
สำหรับอ่านข้อมูล RX Log ล่าสุด

```mermaid
flowchart TD
    A["Read RX DOM elements"]
    A --> B["Parse JSON"]
    B --> C["Select latest 8 samples"]
    C --> D["Verify sequence continuity"]
    D --> E["Verify timestamps"]
    E --> F["Calculate intervals"]
    F --> G["Estimate frequency"]
    G --> H["Report results"]
```

เครื่องมือดังกล่าวอ่านข้อมูลจาก DOM
โดยไม่แก้ไข Source Code ผู้สอน

ไม่ส่งคำสั่ง Serial เพิ่มเติม
และไม่เปลี่ยนแปลง Device State

#### 3.15.18 Experimental Procedure

1. หยุด Workshop 06 และ BLE Advertising
2. เปิด Python Fake Device ผ่าน COM3
3. เลือก Workshop 07 ผ่าน main.ts
4. เปิด Application ใน Chrome
5. กด Connect และเลือก COM8
6. ตรวจสอบ Connection Status
7. ตรวจสอบ Connect Button
8. ตรวจสอบ Live Gauge และ RX Log
9. ทดลองเปลี่ยนสี LED
10. ตรวจสอบ RGB จาก Python Terminal
11. ทดลอง Rate 1 Hz
12. ตรวจสอบ Rate และบันทึก Telemetry
13. ทดลอง Rate 5 Hz
14. ทดลอง Rate 10 Hz
15. ทดลอง Rate 20 Hz
16. วิเคราะห์ Actual Telemetry Rate
17. ปรับ Rate กลับเป็น 5 Hz
18. กด Disconnect
19. ตรวจสอบการหยุดรับข้อมูล
20. กด Connect อีกครั้ง
21. ทดลอง Connection Lifecycle ซ้ำ 3 รอบ
22. บันทึกผลจริง

#### 3.15.19 Laboratory Results

การทดลอง Workshop 07: Capstone Dashboard
เป็นการบูรณาการองค์ความรู้จาก Workshop ก่อนหน้า
โดยรวมการรับข้อมูล การส่งคำสั่งควบคุม
และการจัดการวงจรชีวิตการเชื่อมต่อ

การทดลองใช้ Source Code ต้นฉบับของผู้สอน
ร่วมกับ Python Fake Device
และ Eltima Virtual Serial Port

##### Actual Test Results

| Test ID | Test Description | Actual Result | Status |
|---|---|---|---|
| W07-T01 | Open dashboard | Application displayed | PASS |
| W07-T02 | Connect serial | COM8 connected | PASS |
| W07-T03 | Connect button lock | Connect disabled | PASS |
| W07-T04 | Live telemetry | Gauge updates continuously | PASS |
| W07-T05 | LED command | Python confirms RGB | PASS |
| W07-T06 | Rate command | Python confirms 1, 5, 10 and 20 Hz | PASS |
| W07-T07 | Rate behavior | Observed frequency changes | PASS |
| W07-T08 | Disconnect | Successful without reported error | PASS |
| W07-T09 | Disconnected state | Status changes and RX stops | PASS |
| W07-T10 | Reconnect | Successful without page refresh | PASS |
| W07-T11 | Repeated lifecycle | Three cycles successful | PASS |
| W07-T12 | Monitoring and control | Gauge updates during commands | PASS |

##### Test Summary

| Parameter | Result |
|---|---:|
| Total Test Cases | 12 |
| Passed | 12 |
| Failed | 0 |
| Pending | 0 |
| Reported Pass Rate | 100% |
| Connection Lifecycle Cycles | 3/3 |
| Rate Commands Confirmed | 4/4 |
| Quantitative Rate Measurements | 2/4 |

```mermaid
xychart-beta
    title "Workshop 07 Functional Test Results"
    x-axis ["Passed", "Failed", "Pending"]
    y-axis "Number of Tests" 0 --> 12
    bar [12, 0, 0]
```

ผลการทดลองผ่านครบทั้ง 12 รายการ
ตามกรณีทดสอบที่กำหนด

การส่งคำสั่ง Rate ผ่านครบทั้งสี่ค่า
ส่วนการวัดความถี่เชิงปริมาณ
ดำเนินการแล้วสองค่า ได้แก่ 1 Hz และ 5 Hz

ความถี่ 10 Hz และ 20 Hz
ยังไม่ได้วัดโดยเฉพาะ

การขาดข้อมูลวัดทั้งสองค่า
ไม่ถือเป็นความล้มเหลวของการส่งคำสั่ง

#### 3.15.20 Actual Command Record

##### Communication Configuration

| Component | Configuration |
|---|---|
| Operating System | Windows |
| Python | 3.11.9 |
| pyserial | 3.5 |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Virtual Serial Driver | Eltima |
| Python Port | COM3 |
| Browser Port | COM8 |
| Serial Baud Rate | 115200 |
| Protocol | JSON-lines |

##### Actual LED Command Record

ตัวอย่างข้อความจาก Python Terminal จริง

```text
led → rgb(32,238,235)
led → rgb(32,238,224)
led → rgb(32,238,204)
led → rgb(32,238,197)
led → rgb(32,238,176)
led → rgb(32,238,104)
led → rgb(32,235,238)
led → rgb(32,214,238)
led → rgb(32,66,238)
led → rgb(32,238,204)
```

ข้อความดังกล่าวเป็นข้อมูลที่คัดเลือก
จาก Python Terminal ของการทดลองจริง

Python Fake Device ได้รับคำสั่ง LED
และปรับค่า RGB ภายใน Device State

##### RGB Conversion Analysis

| Red | Green | Blue | Hexadecimal |
|---:|---:|---:|---|
| 32 | 238 | 235 | #20eeeb |
| 32 | 238 | 224 | #20eee0 |
| 32 | 238 | 204 | #20eecc |
| 32 | 238 | 197 | #20eec5 |
| 32 | 238 | 176 | #20eeb0 |
| 32 | 238 | 104 | #20ee68 |
| 32 | 235 | 238 | #20ebee |
| 32 | 66 | 238 | #2042ee |

ข้อมูล RGB มาจากข้อความจริง
ที่ Python รายงานหลังประมวลผลคำสั่ง

ส่วนค่า Hexadecimal เป็นผลการคำนวณ
จากข้อมูล RGB ดังกล่าว

##### LED Command Processing

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant V as Virtual Serial
    participant P as Python Device

    U->>B: Select LED color
    B->>B: Convert Hex to RGB
    B->>B: Update color swatch
    B->>V: Send LED JSON command
    V->>P: Deliver serial message
    P->>P: Parse JSON
    P->>P: Update led_state
    P->>P: Print RGB confirmation
```

แผนภาพแสดงกระบวนการตาม Source Code

ผลจาก Python Terminal ยืนยันว่า
คำสั่ง LED ถูกประมวลผลภายใน Device

อย่างไรก็ตาม ยังไม่ได้ทดลอง
การเปลี่ยนสี RGB LED บนฮาร์ดแวร์จริง

##### Actual Rate Command Record

ข้อมูล Rate Command จาก Python Terminal

```text
rate → 4.0 Hz
rate → 3.0 Hz
rate → 2.0 Hz
rate → 1.0 Hz
rate → 2.0 Hz
rate → 3.0 Hz
rate → 4.0 Hz
rate → 5.0 Hz
rate → 4.0 Hz
rate → 5.0 Hz
rate → 6.0 Hz
rate → 7.0 Hz
rate → 8.0 Hz
rate → 9.0 Hz
rate → 10.0 Hz
rate → 12.0 Hz
rate → 13.0 Hz
rate → 14.0 Hz
rate → 15.0 Hz
rate → 16.0 Hz
rate → 17.0 Hz
rate → 18.0 Hz
rate → 19.0 Hz
rate → 20.0 Hz
```

ผลการทดลองพบว่า Python
สามารถรับและประมวลผล Rate Command
ได้ตามค่าที่ปรากฏใน Terminal

##### Target Rate Verification

| Requested Rate | Python-confirmed Rate | Command Reception |
|---:|---:|---|
| 1 Hz | 1.0 Hz | PASS |
| 5 Hz | 5.0 Hz | PASS |
| 10 Hz | 10.0 Hz | PASS |
| 20 Hz | 20.0 Hz | PASS |

การยืนยัน Rate Command ครบทั้งสี่ค่า
แสดงว่า Application สามารถส่งคำสั่ง
ไปปรับค่า Rate ภายใน Python Fake Device ได้

การยืนยันค่า Rate ที่กำหนด
ต้องแยกจากการวัดความถี่ที่เกิดขึ้นจริง

##### Command Evidence Summary

| Verification | Result |
|---|---|
| LED command reception | PASS |
| RGB processing | PASS |
| Exact Python RGB evidence | Recorded |
| Rate command reception | PASS |
| Target rate commands | PASS 4/4 |
| Exact Python rate evidence | Recorded |
| Physical LED output | Not tested |
| Device-confirmed swatch | Not implemented |

#### 3.15.21 Actual Telemetry Rate Analysis

##### Measurement Method

การวิเคราะห์ใช้ JavaScript ผ่าน Chrome DevTools
เพื่ออ่านข้อมูล RX Log จากหน้าเว็บ

เลือกข้อมูล Telemetry ล่าสุดจำนวน 8 ข้อความ
ตรวจสอบ Sequence Number และ Timestamp

ก่อนคำนวณคาบเวลาและความถี่

เครื่องมือวิเคราะห์ไม่ได้แก้ไข Source Code
และไม่ได้ส่งคำสั่งเพิ่มเติมไปยัง Device

```mermaid
flowchart TD
    A["Read RX Log"]
    A --> B["Parse JSON"]
    B --> C["Select 8 telemetry samples"]
    C --> D{"Sequence continuous?"}
    D -->|No| E["Reject measurement window"]
    D -->|Yes| F{"Timestamps increasing?"}
    F -->|No| E
    F -->|Yes| G["Calculate mean interval"]
    G --> H["Calculate observed frequency"]
    H --> I["Compare with requested rate"]
```

##### Calculation Formula

คาบเวลาตามค่าที่กำหนด

$$
T_{nominal}=\frac{1000}{f_{configured}}
$$

คาบเวลาเฉลี่ยจาก Timestamp

$$
T_{avg}=\frac{ts_{last}-ts_{first}}{N-1}
$$

ความถี่ที่ประมาณได้

$$
f_{observed}=\frac{1000}{T_{avg}}
$$

ความแตกต่างของความถี่

$$
Deviation=
\frac{f_{observed}-f_{configured}}
{f_{configured}}\times100
$$

##### Measurement A: Configured Rate 1 Hz

Actual Chrome DevTools Output:

```json
{
  "requestedHz": 1,
  "sampleCount": 8,
  "firstSequence": 262,
  "lastSequence": 269,
  "firstTimestamp": 1796970200148,
  "lastTimestamp": 1796970207143,
  "durationMs": 6995,
  "meanIntervalMs": 999.286,
  "minIntervalMs": 997,
  "maxIntervalMs": 1001,
  "observedHz": 1.001,
  "deviationPercent": 0.07,
  "sequenceContinuous": true
}
```

| Parameter | Actual Result |
|---|---:|
| Configured Rate | 1 Hz |
| Sample Count | 8 |
| Number of Intervals | 7 |
| First Sequence | 262 |
| Last Sequence | 269 |
| Observation Duration | 6995 ms |
| Mean Interval | 999.286 ms |
| Minimum Interval | 997 ms |
| Maximum Interval | 1001 ms |
| Estimated Actual Rate | 1.001 Hz |
| Relative Deviation | +0.07% |
| Sequence Continuity | PASS |

คำนวณคาบเวลาเฉลี่ย

$$
T_{avg}=\frac{6995}{7}
=999.286\ ms
$$

คำนวณความถี่

$$
f_{observed}=\frac{7000}{6995}
\approx1.001\ Hz
$$

ผลการทดลองพบว่าความถี่
ใกล้เคียงกับค่าที่กำหนดไว้ที่ 1 Hz

ความคลาดเคลื่อนในช่วงข้อมูลนี้
มีค่าประมาณ +0.07%

##### Measurement B: Configured Rate 5 Hz

Actual Chrome DevTools Output:

```json
{
  "requestedHz": 5,
  "sampleCount": 8,
  "firstSequence": 400,
  "lastSequence": 407,
  "firstTimestamp": 1796970261701,
  "lastTimestamp": 1796970263255,
  "durationMs": 1554,
  "meanIntervalMs": 222,
  "minIntervalMs": 221,
  "maxIntervalMs": 223,
  "observedHz": 4.505,
  "deviationPercent": -9.91,
  "sequenceContinuous": true
}
```

| Parameter | Actual Result |
|---|---:|
| Configured Rate | 5 Hz |
| Sample Count | 8 |
| Number of Intervals | 7 |
| First Sequence | 400 |
| Last Sequence | 407 |
| Observation Duration | 1554 ms |
| Mean Interval | 222 ms |
| Minimum Interval | 221 ms |
| Maximum Interval | 223 ms |
| Estimated Actual Rate | 4.505 Hz |
| Relative Deviation | -9.91% |
| Sequence Continuity | PASS |

คำนวณคาบเวลาเฉลี่ย

$$
T_{avg}=\frac{1554}{7}=222\ ms
$$

คำนวณความถี่

$$
f_{observed}=\frac{7000}{1554}
\approx4.505\ Hz
$$

คาบเวลาเฉลี่ยที่วัดได้
มีค่ามากกว่าคาบเวลาที่กำหนด 22 ms

##### Measurement C: Configured Rate 10 Hz

| Parameter | Actual Result |
|---|---|
| Requested Rate | 10 Hz |
| Python-confirmed Rate | 10.0 Hz |
| Command Reception | PASS |
| Nominal Interval | 100 ms |
| Actual Interval | Not measured |
| Actual Frequency | Not measured |

##### Measurement D: Configured Rate 20 Hz

| Parameter | Actual Result |
|---|---|
| Requested Rate | 20 Hz |
| Python-confirmed Rate | 20.0 Hz |
| Command Reception | PASS |
| Nominal Interval | 50 ms |
| Actual Interval | Not measured |
| Actual Frequency | Not measured |

##### Configured and Observed Rate Summary

| Configured Rate | Python Confirmed | Samples | Nominal Interval | Mean Interval | Observed Rate | Deviation |
|---:|---:|---:|---:|---:|---:|---:|
| 1 Hz | 1.0 Hz | 8 | 1000 ms | 999.286 ms | 1.001 Hz | +0.07% |
| 5 Hz | 5.0 Hz | 8 | 200 ms | 222 ms | 4.505 Hz | -9.91% |
| 10 Hz | 10.0 Hz | Not measured | 100 ms | Not measured | Not measured | N/A |
| 20 Hz | 20.0 Hz | Not measured | 50 ms | Not measured | Not measured | N/A |

```mermaid
xychart-beta
    title "Configured Rate (first bar) and Observed Rate (second bar)"
    x-axis ["1 Hz", "5 Hz"]
    y-axis "Telemetry Rate (Hz)" 0 --> 6
    bar [1.000, 5.000]
    bar [1.001, 4.505]
```

กราฟแสดงเฉพาะเงื่อนไขที่มีข้อมูลวัดจริง

ไม่ได้นำค่า 10 Hz และ 20 Hz
มาแสดงเป็นค่าความถี่ที่วัดได้

##### Rate Change Verification

เปรียบเทียบความถี่ที่ประมาณได้
ระหว่างเงื่อนไข 1 Hz และ 5 Hz

$$
Rate\ Ratio=
\frac{7000/1554}{7000/6995}
$$

$$
Rate\ Ratio\approx4.501
$$

ผลการทดลองแสดงว่า
เมื่อเปลี่ยนค่า Rate จาก 1 Hz เป็น 5 Hz

ความถี่ของ Telemetry ที่ประมาณได้
เพิ่มขึ้นประมาณ 4.5 เท่า

จึงยืนยันได้ว่า Rate Command
สามารถเปลี่ยนพฤติกรรมของ Device
ภายใต้เงื่อนไขที่ทดลองได้

##### Comparison with Previous Workshops

| Workshop | Reference Rate | Observed Rate | Mean Interval |
|---|---:|---:|---:|
| Workshop 03 | Default 5 Hz | 4.505 Hz | 221.97 ms |
| Workshop 04 | 5 Hz | 4.505 Hz | 222 ms |
| Workshop 07 | 5 Hz | 4.505 Hz | 222 ms |
| Workshop 07 | 1 Hz | 1.001 Hz | 999.286 ms |

```mermaid
xychart-beta
    title "Observed Rate at the 5 Hz Reference"
    x-axis ["W03", "W04", "W07"]
    y-axis "Observed Rate (Hz)" 0 --> 6
    bar [4.505, 4.505, 4.505]
```

ผลการทดลองที่อ้างอิง Rate 5 Hz
มีความสอดคล้องกันในช่วงข้อมูลที่บันทึก

อย่างไรก็ตาม Workshop 03 ใช้ค่า Default
เป็นค่าอ้างอิง เนื่องจากไม่ได้บันทึก
Python Startup Log ในรอบดังกล่าวโดยตรง

##### Timing Limitation

จากการศึกษา fake_device.py
พบว่าโปรแกรมอ่าน Serial
โดยกำหนด Read Timeout เป็น 0.1 วินาที

หากไม่มีข้อมูลคำสั่งเข้ามา
โปรแกรมหยุดรออีก 0.01 วินาที

การวนรอบของโปรแกรมจึงอาจส่งผล
ต่อเวลาที่ใช้ตรวจสอบกำหนดการส่ง Telemetry

ผลการทดลองที่ 5 Hz
พบคาบเวลาใกล้เคียง 222 ms

ส่วนการทดลองที่ 1 Hz
พบคาบเวลาใกล้เคียง 1000 ms

ความแตกต่างดังกล่าวสอดคล้องกับ
สมมติฐานเรื่อง Blocking I/O
และ Loop Scheduling

ยังไม่ได้ทดลองแยกสาเหตุโดยตรง

#### 3.15.22 Connection Lifecycle Verification

##### Connection Test Results

| Verification | Actual Result |
|---|---|
| Initial Connect | PASS |
| Connect button disabled after connection | PASS |
| Continuous telemetry reception | PASS |
| Disconnect without reported error | PASS |
| RX stops after disconnect | PASS |
| Status becomes disconnected | PASS |
| Connect button available again | PASS |
| Reconnect without refresh | PASS |
| Repeated lifecycle | PASS 3/3 |

ผู้ทดลองรายงานว่าสามารถดำเนินการ
Connect, Disconnect และ Reconnect
ได้สำเร็จต่อเนื่องจำนวนสามรอบ

ไม่ได้บันทึก Log และเวลา
แยกสำหรับแต่ละรอบ

##### Connection Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Disconnected

    Disconnected --> Connected: Connect succeeds
    Connected --> Connected: Monitor and Control
    Connected --> Disconnected: Disconnect succeeds
    Disconnected --> Connected: Reconnect succeeds
```

ผลการทดลองยืนยันว่า Application
สามารถคืนและเปิดใช้ Serial Port ใหม่
ตามพฤติกรรมที่ตรวจสอบได้

ยังไม่ได้ทดสอบ Error Recovery
กรณีการเชื่อมต่อหลุดโดยไม่ตั้งใจ

##### Asynchronous Resource Management

```mermaid
sequenceDiagram
    participant U as User
    participant A as Application
    participant S as Serial Port

    U->>A: Connect
    A->>S: Open port
    S-->>A: Port available
    A->>A: Disable Connect button

    S-->>A: Telemetry data
    A->>A: Update gauge

    U->>A: Disconnect
    A->>S: Close port
    S-->>A: Port released
    A->>A: Enable Connect button

    U->>A: Reconnect
    A->>S: Open port again
    S-->>A: Port available
```

แผนภาพแสดงลำดับการทำงาน
ตามการออกแบบของ Application

ความสำเร็จของ Lifecycle
อ้างอิงผลที่ผู้ทดลองยืนยัน

ไม่ใช่ผลการตรวจสอบ Stream Lock
หรือการจัดการทรัพยากรภายในทุกกรณี

#### 3.15.23 Workshop 05 Follow-up Verification

จาก Workshop 05 พบว่า
การตรวจสอบ W05-T06
ยังอยู่ในสถานะ Pending

เนื่องจากยังไม่มีการวัด
ความถี่แยกตาม Rate ที่กำหนด

Workshop 07 เพิ่มหลักฐาน
จาก Python Terminal
และการวิเคราะห์ Timestamp จริง

##### Follow-up Test Results

| Previous Test | Original W05 Result | W07 Additional Evidence | Follow-up Result |
|---|---|---|---|
| W05-T04 LED reception | Reported PASS | Python RGB log | Verified in W07 |
| W05-T05 Rate reception | Reported PASS | Python rate log | Verified in W07 |
| W05-T06 Rate behavior | Pending | Observed 1.001 and 4.505 Hz | PASS — follow-up |

##### Follow-up Decision

การทดลอง Workshop 07 ยืนยันว่า
Python สามารถรับ Rate Command
และเปลี่ยนค่า Rate ภายใน Device ได้

ผลการวัดที่ 1 Hz และ 5 Hz
แสดงความแตกต่างของอัตรา Telemetry

จึงสามารถปิดประเด็น W05-T06
ในขอบเขตการตรวจสอบ Rate behavior ได้

อย่างไรก็ตาม ผลการวัดที่ 10 Hz และ 20 Hz
ยังคงเป็น Not measured

##### Historical Result and Updated Status

| Record | Result |
|---|---|
| Original Workshop 05 | Partial PASS 7/8 |
| Follow-up Workshop | Workshop 07 |
| W05-T06 Follow-up | PASS |
| Workshop 05 after follow-up | PASS 8/8 |
| Quantitative Rate Coverage | 2/4 target rates |

ผลเดิมของ Workshop 05
ยังคงได้รับการเก็บรักษาไว้

ผล PASS เพิ่มเติมเป็นการตรวจสอบ
ที่ดำเนินการใน Workshop 07

ไม่ได้เปลี่ยนแปลงหลักฐานย้อนหลัง
ของการทดลองครั้งแรก

#### 3.15.24 Transition to Physical Hardware

Workshop 07 เป็นการเตรียมความพร้อม
สำหรับนำ Web Application
ไปเชื่อมต่อกับบอร์ดจริง

| Component | Current Experiment | Physical Hardware Target |
|---|---|---|
| Device | Python Fake Device | ESP32-S3 |
| Serial Interface | Eltima COM3–COM8 | Physical USB Serial |
| Telemetry | Simulated signal | Sensor measurement |
| LED Command | Simulated RGB state | Physical RGB LED |
| Monitoring | Live Gauge | Live sensor dashboard |
| Connection Lifecycle | Virtual serial | Physical serial connection |

```mermaid
flowchart TD
    A["Monitor and Control Dashboard"]
    A --> B["Protocol Layer"]
    B --> C["Serial Transport"]

    C --> D["Virtual Serial Port"]
    C --> E["Physical Serial Port"]

    D --> F["Python Fake Device"]
    E --> G["ESP32-S3"]

    F --> H["Simulated Telemetry"]
    G --> I["Physical Sensor Telemetry"]
```

Application สามารถนำแนวคิดเดิม
ไปประยุกต์ใช้กับอุปกรณ์จริงได้

หาก Device รองรับ Protocol
และรูปแบบข้อมูลที่สอดคล้องกัน

รายละเอียดของ Firmware และ Protocol จริง
จะต้องตรวจสอบจากเอกสาร Week 04
ก่อนดำเนินการทดลองบนบอร์ด

#### 3.15.25 Limitations

การทดลอง Workshop 07 มีข้อจำกัดดังนี้

- ใช้ Python Fake Device แทนฮาร์ดแวร์จริง
- ใช้ Virtual Serial Port
- ไม่ได้ทดลอง Physical RGB LED
- วัดความถี่จริงเฉพาะ 1 Hz และ 5 Hz
- ใช้ข้อมูลเพียง 8 ข้อความต่อเงื่อนไข
- ยังไม่ได้วัดความถี่ที่ 10 Hz และ 20 Hz
- ยังไม่ได้วัด End-to-End Latency
- ยังไม่ได้วัด Throughput
- ไม่ได้บันทึก Lifecycle Log แยกแต่ละรอบ
- ยังไม่ได้ทดสอบการหลุดของการเชื่อมต่อ
- ยังไม่มี Automatic Reconnect
- ยังไม่มี Stale State Indicator
- ยังไม่มี Device-confirmed LED State
- ยังไม่ได้ทดสอบ Malformed Command
- ยังไม่ได้ทดสอบความเสถียรระยะยาว

ผลการทดลองยืนยันการทำงาน
ตามกรณีทดสอบที่กำหนดเท่านั้น

##### Source Code Observation

Source Code ของ Workshop 07
เรียก Serial Write สำหรับ LED และ Rate

แต่ไม่ได้เขียน TX Log โดยตรง
เหมือน Workshop 05

จึงใช้ Python Terminal
เป็นหลักฐานเพิ่มเติมสำหรับตรวจสอบคำสั่ง

การทดลองไม่ได้เพิ่มระบบ TX Log
หรือแก้ไข Logic ของ Source Code ผู้สอน

#### 3.15.26 Discussion

##### Integrated Monitor and Control

ผลการทดลอง Workshop 07 แสดงให้เห็นว่า
Web Application สามารถรวมการรับข้อมูล
และการส่งคำสั่งควบคุมไว้ในระบบเดียวกัน

Application สามารถรับ Telemetry
แสดงผลบน Gauge
และส่งคำสั่ง LED และ Rate
ผ่าน Serial Interface

Python Terminal ช่วยยืนยัน
การประมวลผลคำสั่งฝั่ง Device

##### Device State and Command Confirmation

การเลือกสีใน Browser
เป็นการกำหนด Requested State

เมื่อ Python ประมวลผลคำสั่ง
จะปรับสถานะภายใน Device

อย่างไรก็ตาม สถานะดังกล่าว
ยังไม่ได้ถูกส่งกลับไปยืนยันใน Browser

```mermaid
flowchart LR
    A["Requested LED Color"]
    A --> B["Serial Command"]
    B --> C["Device Processing"]
    C --> D["Python Terminal Evidence"]
    C -.-> E["Future Device Feedback"]
    E -.-> F["Confirmed State"]
```

เส้นประแสดงองค์ประกอบ
ที่เสนอสำหรับการพัฒนาเพิ่มเติมในอนาคต

ยังไม่ได้ Implement ใน Workshop นี้

##### Timing and Scheduling

ผลการทดลองพบว่า
ความถี่จริงที่ประมาณได้
อาจแตกต่างจากค่าที่กำหนด

ที่ 1 Hz พบความคลาดเคลื่อนประมาณ +0.07%

ที่ 5 Hz พบความคลาดเคลื่อนประมาณ -9.91%

ความแตกต่างนี้สะท้อนข้อจำกัด
ของการทำงานแบบ Software Loop
และ Blocking Serial Operations

การนำระบบไปใช้ในงานควบคุมจริง
จำเป็นต้องพิจารณาความแม่นยำด้านเวลา
ให้เหมาะสมกับลักษณะของงาน

##### Connection Lifecycle

การเปิดและปิด Serial Port
เป็นส่วนสำคัญของระบบสื่อสาร

ผลการทดลอง Connect และ Reconnect
จำนวนสามรอบแสดงให้เห็นว่า
Application สามารถนำ Port กลับมาใช้ใหม่
ภายใต้เงื่อนไขที่ทดลองได้

แนวคิดนี้มีความสำคัญต่อการพัฒนา
ระบบ Monitor and Control
ที่ต้องรองรับการเชื่อมต่ออุปกรณ์หลายครั้ง

##### Application to Teaching and Learning

| Learning Activity | Expected Learning Outcome |
|---|---|
| Open serial connection | Understand resource management |
| Receive telemetry | Understand device monitoring |
| Send LED commands | Understand actuator control |
| Adjust telemetry rate | Understand device configuration |
| Analyze timestamps | Understand timing behavior |
| Verify Python logs | Understand command confirmation |
| Disconnect and reconnect | Understand connection lifecycle |
| Compare virtual and physical devices | Understand protocol abstraction |

องค์ความรู้ดังกล่าวสามารถนำไปใช้
ออกแบบกิจกรรมการเรียนรู้
ด้านไมโครคอนโทรลเลอร์
อิเล็กทรอนิกส์และเมคคาทรอนิกส์

โดยให้นักศึกษาทดลอง Application
ร่วมกับ Virtual Device ก่อน

จากนั้นจึงนำ Application
ไปทดสอบกับฮาร์ดแวร์จริง

แนวทางดังกล่าวเป็นข้อเสนอ
สำหรับการประยุกต์ใช้ในการเรียนการสอน

ยังไม่ได้ทดลองประเมินผลกับนักศึกษาจริง

##### Learning Reflection

จากการทดลองทำให้เข้าใจ
การพัฒนา Monitor and Control Application
อย่างเป็นระบบมากขึ้น

การใช้ Python Fake Device
ช่วยแยกการพัฒนา Application
ออกจากการพัฒนา Firmware

การตรวจสอบ Python Terminal
ร่วมกับ Browser Log
ช่วยให้สามารถติดตามการรับส่งคำสั่ง
ได้ทั้งฝั่ง Application และ Device

การวิเคราะห์ Timestamp
ทำให้เข้าใจว่าความถี่ที่กำหนด
อาจแตกต่างจากความถี่ที่เกิดขึ้นจริง

องค์ความรู้เรื่อง Connection Lifecycle
ช่วยให้เข้าใจการจัดการทรัพยากร
และการเชื่อมต่ออุปกรณ์อย่างเหมาะสม

ความรู้เหล่านี้จะนำไปใช้ต่อยอด
ในการทดลองกับ Physical Hardware
ใน Week 04

#### 3.15.27 Laboratory Conclusion

การทดลอง Workshop 07: Capstone Dashboard
ผ่านครบทั้ง 12 กรณีทดสอบตามรายงาน

สามารถเชื่อมต่อ Python Fake Device
ผ่าน Virtual Serial Port
รับข้อมูล Telemetry
และส่งคำสั่งควบคุมได้สำเร็จ

Python Terminal ยืนยัน
การประมวลผล LED Command

และการรับ Rate Command
ที่ 1, 5, 10 และ 20 Hz

ผลการวัดความถี่จาก Timestamp
พบค่าประมาณ 1.001 Hz
เมื่อกำหนด Rate เป็น 1 Hz

และประมาณ 4.505 Hz
เมื่อกำหนด Rate เป็น 5 Hz

ผลการทดลองยืนยันการเปลี่ยนแปลง
ของอัตรา Telemetry

สามารถใช้เป็นหลักฐานติดตาม
เพื่อปิดประเด็น W05-T06 ได้

การทดลอง Connection Lifecycle
ผ่านครบสามรอบตามรายงานของผู้ทดลอง

**Workshop 07: PASS (12/12)**

**LED Command Reception: PASS**

**Rate Command Reception: PASS (4/4)**

**Controlled Rate Measurement: VERIFIED (2/4)**

**Observed Rate at 1 Hz: 1.001 Hz**

**Observed Rate at 5 Hz: 4.505 Hz**

**Observed Rate at 10 Hz: NOT MEASURED**

**Observed Rate at 20 Hz: NOT MEASURED**

**Connection Lifecycle: PASS (3/3)**

**W05-T06 Follow-up: PASS**

**Physical Hardware: NOT TESTED**

---



### 3.16 Type Checking and Production Build

#### 3.16.1 Development Environment

| Component | Actual Configuration |
|---|---|
| Operating System | Windows |
| PowerShell | 7.6.11 |
| Node.js | v26.13.0 |
| npm | 11.6.4 |
| Project | week03-app@0.1.0 |
| Vite | 7.3.7 |
| TypeScript | 5.9.3 |
| Web Serial Type Definitions | 1.0.8 |
| Web Bluetooth Type Definitions | 0.0.21 |
| Python | 3.11.9 |
| pyserial | 3.5 |
| Virtual Serial Driver | Eltima |
| Virtual Serial Pair | COM3 and COM8 |

#### 3.16.2 Project Scripts

| Command | Purpose |
|---|---|
| npm run dev | Development server |
| npm run check | TypeScript type checking |
| npm run build | Production build |
| npm run preview | Production preview |

#### 3.16.3 Type Checking

```powershell
npm run check
$LASTEXITCODE
```

Actual result: Pending.

#### 3.16.4 Production Build

```powershell
npm run build
$LASTEXITCODE
```

Actual result: Pending.

#### 3.16.5 Production File Verification

```powershell
Get-ChildItem .\dist -Recurse -File
```

| Parameter | Actual Result |
|---|---|
| Build Exit Code | Pending |
| Build Time | Pending |
| Production File Count | Pending |
| Production Total Bytes | Pending |
| dist/index.html | Pending |

#### 3.16.6 Production Preview

```powershell
npm run preview
```

| Test ID | Verification | Actual Result |
|---|---|---|
| BUILD-T01 | TypeScript Type Checking | Pending |
| BUILD-T02 | Production Build | Pending |
| BUILD-T03 | Production Files | Pending |
| BUILD-T04 | Preview Dashboard | Pending |
| BUILD-T05 | Secure Context | Pending |
| BUILD-T06 | Serial Connection | Pending |
| BUILD-T07 | Live Gauge | Pending |
| BUILD-T08 | LED Command | Pending |
| BUILD-T09 | Rate Command | Pending |
| BUILD-T10 | Disconnect | Pending |
| BUILD-T11 | Reconnect | Pending |

### 3.17 Overall Laboratory Results

#### 3.17.1 Workshop Summary

| Workshop | Topic | Original Result | Current Status |
|---|---|---|---|
| 01 | Getting Started | PASS 7/7 | PASS |
| 02 | DOM and State | PASS 8/8 | PASS |
| 03 | Serial Plumbing | Core objective PASS | Core objective PASS |
| 04 | Web Serial Read | PASS 8/8 | PASS |
| 05 | Web Serial Write | Partial PASS 7/8 | PASS 8/8 after follow-up |
| 06 | Web Bluetooth | Reported PASS 8/8 | PASS |
| 07 | Capstone Dashboard | PASS 12/12 | PASS |

Workshop ทั้งเจ็ดกิจกรรม
บรรลุเป้าหมายหลักของการทดลองตามรายงาน

Workshop 03 มีหลักฐานโดยตรง
สำหรับกรณีทดสอบ 6 จาก 8 รายการ

อีกหนึ่งรายการได้รับการยืนยันทางอ้อม
และอีกหนึ่งรายการไม่ได้บันทึกโดยตรง

Workshop 04 ยืนยันการใช้งาน COM3 และ COM8
ในการทดลองรอบถัดมา

แต่ไม่ใช้หลักฐานดังกล่าว
แทนบันทึกการทดลอง Workshop 03 ย้อนหลัง

Workshop 05 ผ่าน 7 จาก 8 รายการในรอบแรก

ประเด็น W05-T06 ได้รับการตรวจสอบ
เพิ่มเติมใน Workshop 07 และผ่านแล้ว

Workshop 06 ผ่านตามรายงานของผู้ทดลอง
โดยไม่ได้บันทึกค่า Battery Level
และ Browser BLE Log โดยละเอียด

#### 3.17.2 Learning Progression

```mermaid
flowchart TD
    A["W01: Environment Check — PASS"]
    A --> B["W02: DOM and State — PASS"]
    B --> C["W03: Serial Plumbing — Core PASS"]
    C --> D["W04: Web Serial Read — PASS"]
    D --> E["W05: Web Serial Write"]
    B --> F["W06: Web Bluetooth — PASS"]
    E --> G["W07: Capstone Dashboard — PASS"]
    G --> H["W05 Rate Follow-up — PASS"]
    H --> I["Type Checking and Build — Pending"]
    F --> I
    I --> J["Week 04: Physical Hardware"]
```

#### 3.17.3 Communication Capability Summary

| Capability | Result | Evidence |
|---|---|---|
| Development Server | PASS | W01 |
| Browser Hardware APIs | PASS 4/4 | W01 |
| DOM and Event Handling | PASS | W02 |
| Virtual Serial Reception | PASS | W03 |
| JSON-lines Reception | PASS | W03 |
| JSON Parsing | PASS | W04 |
| Live Telemetry Gauge | PASS | W04 and W07 |
| Serial LED Command | PASS | W05 and W07 |
| Serial Rate Command | PASS | W07 |
| Rate Behavior Change | PASS | W07 |
| BLE Advertising | Reported PASS | W06 |
| BLE Device Discovery | Reported PASS | W06 |
| GATT Connection | Reported PASS | W06 |
| Characteristic Read | Reported PASS | W06 |
| Connection Lifecycle | PASS 3/3 | W07 |
| Type Checking | Pending | Final verification |
| Production Build | Pending | Final verification |
| Production Preview | Pending | Final verification |

#### 3.17.4 Remaining Limitations

| Verification | Status |
|---|---|
| Fragmented JSON dedicated test | Not tested |
| Invalid command handling | Not tested |
| BLE Notification | Not tested |
| BLE Write | Not tested |
| Exact Battery Level | Not recorded |
| Rate measurement at 10 Hz | Not measured |
| Rate measurement at 20 Hz | Not measured |
| Automatic reconnect | Not implemented |
| Unexpected disconnect recovery | Not tested |
| End-to-End Latency | Not measured |
| Physical ESP32-S3 Integration | Not tested |

ข้อจำกัดข้างต้นไม่ได้ถูกนำไปนับ
เป็นผล PASS เพิ่มเติม

### 3.18 Application to Teaching and Learning

องค์ความรู้จาก Week 03 สามารถนำไปใช้
ออกแบบกิจกรรมการเรียนรู้
สำหรับนักศึกษาด้านอิเล็กทรอนิกส์
และเมคคาทรอนิกส์

แนวทางสำคัญคือการแยกการพัฒนา
User Interface ออกจากการพัฒนา Firmware

ให้นักศึกษาเริ่มจาก Local Simulation
ก่อนทดลองสื่อสารกับ Virtual Device

จากนั้นจึงนำ Application
ไปเชื่อมต่อกับฮาร์ดแวร์จริง

#### 3.18.1 Proposed Learning Model

```mermaid
flowchart TD
    A["Phase 1: Local UI Simulation"]
    A --> B["Phase 2: Virtual Device Communication"]
    B --> C["Phase 3: Live Monitoring"]
    C --> D["Phase 4: Device Control"]
    D --> E["Phase 5: Wireless Communication"]
    E --> F["Phase 6: Integrated Dashboard"]
    F --> G["Phase 7: Physical Hardware Integration"]
```

#### 3.18.2 Learning Activities

| Activity | Learning Focus | Learning Evidence |
|---|---|---|
| Environment Check | Development tools | Tool verification |
| DOM Control Panel | Event-driven programming | Functional UI |
| Python Fake Device | Device simulation | Python program |
| Virtual Serial Communication | Communication transport | RX log |
| Live Dashboard | Telemetry processing | Gauge behavior |
| LED Command | Device control | Python confirmation |
| Rate Experiment | Timing and scheduling | Timestamp analysis |
| BLE Characteristic Read | Wireless communication | GATT result |
| Connection Lifecycle | Resource management | Reconnect test |
| Production Build | Software deployment | Build output |

#### 3.18.3 Proposed Assessment Approach

| Assessment Dimension | Suggested Evidence |
|---|---|
| Conceptual understanding | Explain system architecture |
| Programming skill | Source Code |
| Communication skill | TX and RX records |
| Debugging skill | Error analysis |
| Analytical skill | Sequence and timestamp calculations |
| System integration | Capstone Dashboard |
| Reflection | Learning portfolio |

แนวทางประเมินดังกล่าวเป็นข้อเสนอ
สำหรับการนำความรู้ไปใช้ในการสอน

ยังไม่ได้ทดลองประเมินผล
กับนักศึกษาจริง

### 3.19 Application to Digital Twin

องค์ความรู้จาก Week 03
สามารถนำไปใช้เป็นพื้นฐาน
สำหรับการพัฒนา Digital Twin

Application สามารถรับข้อมูล
จาก Device ผ่าน Communication Interface

และสามารถส่งคำสั่งควบคุม
กลับไปยัง Device ได้

#### 3.19.1 Digital Twin Architecture

```mermaid
flowchart LR
    P["Physical Device"]
    T["Communication Transport"]
    D["Device Data Model"]
    V["Digital Representation"]
    U["User Control"]

    P -->|Telemetry| T
    T --> D
    D --> V

    U --> V
    V -->|Command| T
    T --> P

    P -.->|State confirmation| D
```

องค์ประกอบ State Confirmation
ยังต้องออกแบบและพัฒนาเพิ่มเติม

Workshop 07 เป็นพื้นฐานด้านการสื่อสาร
และยังไม่ใช่ Digital Twin
ที่มีการ Synchronize สถานะสมบูรณ์

#### 3.19.2 Proposed Digital Twin Applications

| Application | Physical Component | Digital Component |
|---|---|---|
| ESP32 Digital Twin | Microcontroller | Board representation |
| Motor Monitoring | DC motor | Speed dashboard |
| Conveyor System | Motor and sensor | Conveyor visualization |
| Robot Arm | Servo motors | Virtual robot arm |
| Smart Home | Environmental sensors | Smart home dashboard |
| Automation Trainer | PLC and actuators | Monitoring interface |

ตัวอย่างข้างต้นเป็นแนวทางประยุกต์ใช้
ไม่ได้เป็นผลการทดลองจาก Week 03 โดยตรง

### 3.20 Learning Reflection

การศึกษา Week 03 ทำให้เข้าใจ
กระบวนการพัฒนา Web Application
สำหรับสื่อสารกับอุปกรณ์ได้ชัดเจนขึ้น

การทดลองเริ่มจากการตรวจสอบเครื่องมือ
และความสามารถของ Browser

จากนั้นศึกษาการสร้าง User Interface
ด้วย DOM และ Event-Driven Programming

การใช้ Python Fake Device
ร่วมกับ Virtual Serial Port
ช่วยให้สามารถศึกษาการสื่อสารกับ Device
โดยยังไม่ต้องมีฮาร์ดแวร์จริง

การทดลอง Web Serial Read
ทำให้เข้าใจกระบวนการรับข้อมูล

ตั้งแต่ Byte Stream, Text Decoding,
Message Framing และ Protocol Parsing

การทดลอง Web Serial Write
ทำให้เข้าใจการสร้างคำสั่ง
และการตรวจสอบผลตอบสนองจาก Device

การทดลองปรับ Telemetry Rate
ช่วยให้เข้าใจความแตกต่างระหว่าง
ค่าที่กำหนดในโปรแกรม
และค่าที่เกิดขึ้นจริง

ผลการวิเคราะห์ Timestamp แสดงว่า
ความถี่ของโปรแกรมอาจได้รับผลกระทบ
จาก Blocking I/O และ Loop Scheduling

การทดลอง Web Bluetooth
ช่วยให้เข้าใจการสื่อสารแบบไร้สาย
ผ่านโครงสร้าง GATT

ส่วนการทดลอง Capstone Dashboard
ทำให้เข้าใจการบูรณาการ Monitoring,
Control และ Connection Lifecycle

องค์ความรู้ทั้งหมดสามารถนำไปใช้
ต่อยอดการพัฒนาระบบ IoT,
Digital Twin และระบบอัตโนมัติ

รวมถึงการออกแบบกิจกรรมปฏิบัติการ
สำหรับนักศึกษาด้านอิเล็กทรอนิกส์
และเมคคาทรอนิกส์

### 3.21 Conclusion

Week 03: Browser Apps that Reach Hardware
ครอบคลุมการศึกษาและทดลองทั้งเจ็ด Workshops

ผลการทดลองแสดงให้เห็นว่า
Web Application สามารถสื่อสาร
กับ Device ผ่าน Browser Hardware APIs ได้

สามารถรับข้อมูล Telemetry
จาก Python Fake Device
ผ่าน Eltima Virtual Serial Port

สามารถแปลงข้อมูล JSON
และแสดงผลบน Live Gauge

สามารถส่งคำสั่ง LED และ Rate
ไปยัง Device ได้สำเร็จ

การทดลอง Web Bluetooth
ผ่านตามรายงานของผู้ทดลอง

สามารถค้นพบ Smartphone
เชื่อมต่อ GATT Server
และอ่าน Battery Level Characteristic

Capstone Dashboard
ผ่านการทดสอบครบ 12 รายการ

สามารถดำเนินการ Connection Lifecycle
ได้สำเร็จสามรอบตามรายงาน

ผลการวิเคราะห์ความถี่จาก Timestamp
พบค่าประมาณ 1.001 Hz
เมื่อกำหนด Rate เป็น 1 Hz

และ 4.505 Hz
เมื่อกำหนด Rate เป็น 5 Hz

ผลดังกล่าวยืนยันการเปลี่ยนแปลง
ของอัตรา Telemetry หลังปรับ Rate

ส่วนการวัดความถี่ที่ 10 Hz และ 20 Hz
ยังไม่ได้ดำเนินการ

ผลการทดลองเป็นพื้นฐาน
สำหรับการเชื่อมต่อ Physical Hardware
ใน Week 04

**All Seven Workshops: Core Objectives Achieved**

**Workshop 05 Rate Follow-up: PASS**

**Capstone Dashboard: PASS (12/12)**

**Type Checking: PENDING**

**Production Build: PENDING**

**Production Preview: PENDING**

**Physical Hardware Integration: NOT TESTED**

### 3.22 References

- [KMUTT ND69 — ND02 Week 03](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week03)
- [Original Week 03 Workshops](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week03/workshops)
- [Original Week 03 Application](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week03/workshops/week03-app)
- [Workshop 01 — Getting Started](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/01-getting-started.md)
- [Workshop 02 — DOM Basics](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/02-dom-basics.md)
- [Workshop 03 — Serial Plumbing](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/03-serial-plumbing.md)
- [Workshop 04 — Serial Read](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/04-serial-read.md)
- [Workshop 05 — Serial Commands](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/05-serial-cmd.md)
- [Workshop 06 — Web Bluetooth](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/06-web-bluetooth.md)
- [Workshop 07 — Capstone Dashboard](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week03/workshops/07-dashboard.md)
- [MDN — Web Serial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API)
- [MDN — Web Bluetooth API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API)
- [MDN — Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API)
- [pySerial Documentation](https://pyserial.readthedocs.io/en/latest/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vite.dev/guide/)

---

### 3.17 Overall Laboratory Results

| Workshop | Status |
|---|---|
| Development Environment | PASS |
| Original Source Availability | PASS |
| Virtual Serial Device Detection | PASS |
| Workshop 01 | Pending |
| Workshop 02 | Pending |
| Workshop 03 | Pending |
| Workshop 04 | Pending |
| Workshop 05 | Partial PASS (7/8) — Controlled Rate Verification Pending |
| Workshop 06 | PASS (8/8) — BLE Discovery, GATT and Characteristic Read |
| Workshop 07 | Pending |
| Type Checking | Pending |
| Production Build | Pending |

### 3.18 Application to Teaching and Learning

รอสังเคราะห์จากผลการทดลองจริง

### 3.19 Application to Digital Twin

รอสังเคราะห์จากผลการทดลองจริง

### 3.20 Learning Reflection

รอบันทึกผลการเรียนรู้หลังทดลองครบทุก Workshop

### 3.21 Conclusion

รอสรุปผลการศึกษาและการทดลอง Week 03

### 3.22 References

- [ND02 Week 03](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week03)

- [Week 03 Workshops](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week03/workshops)

- [Original Workshop Application](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week03/workshops/week03-app)

- [MDN - Web Serial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API)

- [MDN - Web Bluetooth API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API)

- [MDN - Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API)

- [pySerial Documentation](https://pyserial.readthedocs.io/en/latest/)

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

- [Vite Documentation](https://vite.dev/guide/)


---

## Week 04

### The Real Board

#### 4.1 Introduction

Week 04 เป็นการนำองค์ความรู้
จากการพัฒนา Browser Application ใน Week 03
ไปประยุกต์ใช้กับฮาร์ดแวร์จริง

จากเดิมที่ใช้ Python Fake Device
และ Virtual Serial Port

จะเปลี่ยนเป็นการสื่อสารกับบอร์ดจริง
ผ่าน Communication Interface
ที่อุปกรณ์รองรับ

การพัฒนา Application
จำเป็นต้องพิจารณาความสามารถของบอร์ด
รูปแบบ Protocol
และข้อมูลที่อุปกรณ์สามารถส่งออกได้

#### 4.2 Original Course Documentation

- [ND02 Week 04 — The Real Board](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week04/README.md)

จากการตรวจสอบเอกสารต้นฉบับ
วันที่ 11 ธันวาคม 2569

README ของ Week 04
ยังอยู่ในสถานะ Draft Outline

จึงใช้เป็นกรอบสำหรับเตรียมการศึกษา

รายละเอียด Source Code และขั้นตอนปฏิบัติ
จะต้องตรวจสอบเพิ่มเติม
ก่อนนำไปทดลองจริง

#### 4.3 Proposed Learning Objectives

- เข้าใจการเปลี่ยนจาก Virtual Device เป็น Physical Device
- สามารถตรวจสอบชนิดของบอร์ด
- เข้าใจ Capability Detection
- สามารถศึกษาข้อมูล Telemetry จากฮาร์ดแวร์จริง
- สามารถศึกษาการส่งคำสั่งควบคุมอุปกรณ์
- เข้าใจ Persisted Parameters
- เข้าใจ Physical Input Events
- เข้าใจ Audio Level Meter
- สามารถออกแบบ Board-aware Dashboard

#### 4.4 Instructor's Proposed Workshop Outline

| Workshop | Topic | Status |
|---|---|---|
| 01 | First connect — identify your board | Pending |
| 02 | Telemetry is real now | Pending |
| 03 | Commands that do something | Pending |
| 04 | Persisted params | Pending |
| 05 | Input events | Pending |
| 06 | The level meter | Pending |
| 07 | Capstone — board-aware dashboard | Pending |

หัวข้อในตารางอ้างอิงโครงร่างผู้สอน

ยังไม่ได้ยืนยันว่ามี Source Code
สำหรับทุก Workshop พร้อมใช้งาน

#### 4.5 Transition from Week 03

```mermaid
flowchart LR
    A["Week 03 Virtual Device"]
    A --> B["Communication Concepts"]
    B --> C["Protocol Compatibility"]
    C --> D["Board Identification"]
    D --> E["Hardware Capabilities"]
    E --> F["Week 04 Real Device"]
    F --> G["Board-aware Application"]
```

#### 4.6 Preparation Status

| Requirement | Status |
|---|---|
| Week 03 development environment | Verified |
| Week 03 Capstone Dashboard | PASS 12/12 |
| TypeScript Type Checking | PASS |
| Production Build | PASS |
| Production Preview | PASS |
| Physical board model | Pending verification |
| Physical board connection | Pending |
| Installed firmware identity | Pending |
| Board communication protocol | Pending |
| Board capabilities | Pending |
| Week 04 source availability | Pending local inspection |
| Week 04 laboratory results | Not tested |

การทดลองจริงจะเริ่มหลังตรวจสอบ
เอกสาร Source Code
และความพร้อมของบอร์ดเรียบร้อยแล้ว

#### 4.7 Hardware and Software Preflight

การเตรียมความพร้อมสำหรับ Week 04
ดำเนินการโดยตรวจสอบเอกสารต้นฉบับ
เครื่องมือที่ติดตั้งอยู่เดิม
และการเชื่อมต่อฮาร์ดแวร์ผ่าน USB

มีวัตถุประสงค์เพื่อรักษา Firmware เดิม
และตรวจสอบความเข้ากันได้ของระบบ
ก่อนดำเนินการทดลองกับบอร์ดจริง

#### 4.7.1 Local Source Verification

ตรวจสอบเอกสารจากโฟลเดอร์

```text
D:\Traning\ND2026\kmutt-nd69-main\nd2\docs\week04
```

คำสั่งที่ใช้ตรวจสอบ

```powershell
$teacherRepo = "D:\Traning\ND2026\kmutt-nd69-main"
$week04 = Join-Path $teacherRepo "nd2\docs\week04"

Test-Path $week04

Get-ChildItem $week04 -Recurse -File |
    Select-Object FullName, Length, LastWriteTime
```

##### Actual Source Verification

| Item | Actual Result |
|---|---|
| Local Week 04 directory | Found |
| README.md | Found |
| README.md Size | 2752 bytes |
| Last Modified | 21 November 2026, 09:32:32 |
| Document Status | Draft Outline |
| Workshop Source Code | Not found in Week 04 |
| Lab Directory | Not found in Week 04 |
| Firmware Directory | Not found in Week 04 |

จากการตรวจสอบพบว่าเอกสาร Week 04
ยังเป็นโครงร่างสำหรับผู้สอน

จึงต้องใช้โครงร่างเป็นกรอบการศึกษา
และตรวจสอบความสามารถของบอร์ดจริง
ก่อนพัฒนา Application เพิ่มเติม

Original source:

- [ND02 Week 04 — The Real Board](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week04/README.md)

#### 4.7.2 Instructor's Proposed Workshop Outline

| Workshop | Topic | Learning Focus |
|---|---|---|
| 01 | First connect | Board identity and capabilities |
| 02 | Real telemetry | Battery, IMU and microphone |
| 03 | Device commands | LED, sound and display |
| 04 | Persisted params | Backlight and volume |
| 05 | Input events | Physical button events |
| 06 | The level meter | Audio level visualization |
| 07 | Board-aware dashboard | Capability-driven application |

หัวข้อดังกล่าวเป็นโครงร่างของผู้สอน

ยังไม่มี Source Code สำหรับแต่ละ Workshop
ภายในโฟลเดอร์ Week 04 ที่ตรวจสอบ

#### 4.7.3 Existing Development Environment

| Component | Actual Version | Status |
|---|---|---|
| Operating System | Windows | PASS |
| Node.js | v26.13.0 | PASS |
| npm | 11.6.4 | PASS |
| Python | 3.11.9 | PASS |
| pyserial | 3.5 | PASS |
| esptool | 5.6.0 | Installed |
| TypeScript | 5.9.3 | Previously verified |
| Vite | 7.3.7 | Previously verified |
| Virtual Serial Driver | Eltima | PASS |
| ESP-IDF CLI | Not detected on current PATH | Not verified |
| IDF_PATH | Not returned | Not verified |

##### Actual Version Verification

```text
node --version
v26.13.0

npm --version
11.6.4

py -3.11 --version
Python 3.11.9
```

Python Packages:

```text
Name: pyserial
Version: 3.5

Name: esptool
Version: 5.6.0
```

เครื่องมือที่ติดตั้งอยู่เดิม
เพียงพอสำหรับการตรวจสอบ USB Serial
และเตรียมพัฒนา Web Application

ยังไม่ได้ติดตั้งเครื่องมือเพิ่มเติม

#### 4.7.4 Firmware File Discovery

จากการค้นหาภายใน Repository ผู้สอน
พบโฟลเดอร์ที่เกี่ยวข้องกับ Firmware

```text
nd1/docs/week08/labs/firmware
```

และพบไฟล์จากบทเรียน ESP32-S3
ใน ND01 Week 03

| Firmware-related File | Availability |
|---|---|
| sdkconfig | Found |
| flasher_args.json | Found |
| hello_world.bin | Found |
| hello_world.elf | Found |
| bootloader.bin | Found |
| partition-table.bin | Found |

ไฟล์ดังกล่าวอยู่ในบทเรียน ND01

ยังไม่มีหลักฐานยืนยันว่าเป็น Firmware
ที่ใช้สำหรับ ND02 Week 04

จึงไม่ได้ดำเนินการ Flash Firmware

#### 4.7.5 Physical Serial Port Detection

ตรวจสอบ COM Port ก่อนเสียบบอร์ด

Actual result:

```text
COM3
COM4
COM5
COM6
COM7
COM8
```

ตรวจสอบ COM Port หลังเสียบบอร์ด

Actual result:

```text
COM10
COM3
COM4
COM5
COM6
COM7
COM8
```

เปรียบเทียบผลด้วย Compare-Object

```text
InputObject SideIndicator
----------- -------------
COM10       =>
```

พบ COM10 เพิ่มขึ้นหลังเชื่อมต่อ USB

##### COM Port Classification

| Port | Device Type | Status |
|---|---|---|
| COM3 | Eltima Virtual Serial | OK |
| COM4 | Bluetooth Serial | OK |
| COM5 | Bluetooth Serial | OK |
| COM6 | Bluetooth Serial | OK |
| COM7 | Bluetooth Serial | OK |
| COM8 | Eltima Virtual Serial | OK |
| COM10 | Physical USB Serial | OK |

```mermaid
flowchart TD
    A["Windows Serial Devices"]

    A --> B["Virtual Serial"]
    A --> C["Bluetooth Serial"]
    A --> D["Physical USB Serial"]

    B --> E["COM3 and COM8"]
    C --> F["COM4 to COM7"]
    D --> G["COM10"]

    E --> H["Week 03 Fake Device"]
    G --> I["Week 04 Real Board"]
```

Physical COM Port Detection: PASS.

#### 4.7.6 USB Hardware Identification

ตรวจสอบ USB Device ผ่าน Windows PnP

Actual result:

```text
Status FriendlyName              Class
------ ------------              -----
OK     USB Serial Device (COM10) Ports
```

USB Hardware IDs:

```text
USB\VID_303A&PID_1001&REV_0101&MI_00
USB\VID_303A&PID_1001&MI_00
```

##### USB Identification Summary

| Parameter | Actual Result |
|---|---|
| Device Name | USB Serial Device |
| COM Port | COM10 |
| Windows Device Status | OK |
| Vendor ID | 303A |
| Product ID | 1001 |
| USB Device Revision | 0101 |
| USB Interface | 00 |
| USB Interface Type | Consistent with Espressif USB Serial/JTAG |

VID และ PID ดังกล่าวสอดคล้องกับ
USB Serial/JTAG Controller ของ Espressif

อย่างไรก็ตาม USB Hardware ID
ไม่สามารถใช้ระบุรุ่นบอร์ด
หรือ Firmware Application ได้โดยลำพัง

##### Additional Port Verification

ตรวจสอบด้วย pyserial

```powershell
py -3.11 -m serial.tools.list_ports -v
```

พบ Serial Port ทั้งหมด 7 พอร์ต

ข้อมูลที่เกี่ยวข้องกับบอร์ดจริง

```text
COM10
    desc: USB Serial Device (COM10)
    hwid: USB VID:PID=303A:1001
```

ละเว้น USB Serial Identifier
และตัวระบุอุปกรณ์ Bluetooth
ที่ไม่จำเป็นต่อรายงานการทดลอง

#### 4.7.7 Board and Firmware Identification

| Parameter | Actual Result |
|---|---|
| USB connection | Verified |
| Physical COM Port | COM10 |
| Manufacturer USB identity | Espressif |
| Exact microcontroller model | Pending |
| Exact board model | Pending |
| Board variant | Pending |
| Installed firmware name | Pending |
| Installed firmware version | Pending |
| Firmware capabilities | Pending |
| Application protocol | Pending |
| Firmware flashing | Not performed |

ยังไม่สามารถยืนยันรุ่นบอร์ด
จากข้อมูล USB Hardware ID เพียงอย่างเดียว

ต้องตรวจสอบชื่อรุ่นบนบอร์ด
และข้อมูลที่ Firmware แสดงเพิ่มเติม

#### 4.7.8 Transition from Virtual to Physical Device

```mermaid
flowchart LR
    subgraph W03["Week 03"]
        A["Web Application"]
        A <--> B["COM8"]
        B <--> C["Eltima"]
        C <--> D["COM3"]
        D <--> E["Python Fake Device"]
    end

    subgraph W04["Week 04"]
        F["Web Application"]
        F -.-> G["COM10"]
        G --- H["Physical Board"]
    end
```

เส้นประใน Week 04 แสดงการเชื่อมต่อ
Application ที่ยังไม่ได้ทดลอง

ขณะนี้ยืนยันเฉพาะการตรวจพบ USB Device
และ Physical COM Port

##### System Comparison

| Parameter | Week 03 | Week 04 |
|---|---|---|
| Device | Python Fake Device | Real board |
| Browser Port | COM8 | COM10 detected |
| Communication | Virtual Serial | Physical USB Serial |
| Telemetry | Simulated | Pending |
| Protocol | JSON-lines | Not verified |
| LED Command | Verified on Fake Device | Not tested |
| Firmware | Python program | Unknown installed firmware |

#### 4.7.9 Preflight Verification Results

| Test ID | Verification | Result |
|---|---|---|
| PRE-T01 | Local Week 04 directory | PASS |
| PRE-T02 | Instructor README available | PASS |
| PRE-T03 | Document status identified | PASS |
| PRE-T04 | Existing Node.js and npm | PASS |
| PRE-T05 | Existing Python | PASS |
| PRE-T06 | Existing pyserial | PASS |
| PRE-T07 | Detect physical COM port | PASS |
| PRE-T08 | Windows USB device status | PASS |
| PRE-T09 | USB VID/PID identification | PASS |
| PRE-T10 | Exact board model | Pending |
| PRE-T11 | Installed firmware identity | Pending |
| PRE-T12 | Protocol compatibility | Pending |

##### Test Summary

| Result | Number |
|---|---:|
| Total Test Cases | 12 |
| PASS | 9 |
| Pending | 3 |
| Confirmed Failures | 0 |

```mermaid
xychart-beta
    title "Week 04 Preflight Verification"
    x-axis ["PASS", "Pending", "FAIL"]
    y-axis "Number of Tests" 0 --> 12
    bar [9, 3, 0]
```

#### 4.7.10 Limitations

- Week 04 documentation is a draft outline.
- Workshop source code was not found in the Week 04 directory.
- Exact board model has not been identified.
- Installed firmware has not been identified.
- Application protocol has not been verified.
- Physical serial port has not been opened.
- Real telemetry has not been received.
- Device commands have not been tested.

#### 4.7.11 Preflight Conclusion

ผลการตรวจสอบยืนยันว่า
Development Environment เดิม
สามารถใช้สำหรับเตรียมการทดลอง Week 04 ได้

Windows ตรวจพบ USB Serial Device
ผ่าน COM10 และรายงานสถานะ OK

USB Hardware ID สอดคล้องกับ
Espressif USB Serial/JTAG Controller

อย่างไรก็ตาม ยังต้องตรวจสอบรุ่นบอร์ด
Firmware และ Communication Protocol
ก่อนเริ่ม First Connect

**Local Source Inspection: COMPLETED**

**Existing Development Environment: PASS**

**Physical COM Port Detection: PASS**

**Physical COM Port: COM10**

**USB VID/PID: 303A:1001**

**Exact Board Model: PENDING**

**Installed Firmware: UNKNOWN**

**Protocol Compatibility: PENDING**

**Firmware Flashing: NOT PERFORMED**

**Preflight Status: PARTIAL PASS (9/12)**

---
#### 4.8 Firmware and Application Source Selection

จากการตรวจสอบเอกสาร Week 04
พบว่าเอกสารยังอยู่ในสถานะ Draft Outline
และไม่มี Source Code แยกตาม Workshop

จึงศึกษา Repository เพิ่มเติมของผู้สอน
ที่เกี่ยวข้องกับ ESP32-S3 และ robotos

##### 4.8.1 Original Repositories

| Repository | Responsibility |
|---|---|
| firmware-esp32-s3-workshop | Firmware development and FreeRTOS |
| hardware-interface-workshop | Browser-based hardware communication |

Original sources:

- [Firmware ESP32-S3 Workshop](https://github.com/drsanti/firmware-esp32-s3-workshop)
- [Hardware Interface Workshop](https://github.com/drsanti/hardware-interface-workshop)
- [Prebuilt Firmware](https://github.com/drsanti/hardware-interface-workshop/tree/main/firmware-prebuilt)
- [Board SDK](https://github.com/drsanti/hardware-interface-workshop/tree/main/web-app/sdk)

##### 4.8.2 Firmware Architecture

```mermaid
flowchart TD
    A["Application"]
    A --> B["robotos Public API"]
    B --> C["librobotos_fw.a"]
    C --> D["FreeRTOS and ESP-IDF"]
    D --> E["Board HAL"]
    E --> F["ES3C28P"]
    E --> G["WS28P"]
```

Firmware Workshop ใช้ไลบรารี
librobotos_fw.a ที่คอมไพล์ไว้แล้ว
ร่วมกับ Public Header และ Board HAL

##### 4.8.3 Supported Hardware

| Feature | ES3C28P | WS28P |
|---|---|---|
| MCU | ESP32-S3 | ESP32-S3 |
| RGB LED | Supported | Not available |
| Microphone | Supported | Not available |
| IMU | Not available | Supported |
| RTC | Not available | Supported |
| Speaker | Supported | Supported |
| Battery | Supported | Supported |
| Buttons | Supported | Supported |

ข้อมูลในตารางเป็นความสามารถ
ตามเอกสารอ้างอิงของผู้สอน

ยังไม่ได้ยืนยันความสามารถ
จากบอร์ดที่ใช้งานจริง

##### 4.8.4 Communication Protocol Comparison

| Parameter | Week 03 | Week 04 Reference |
|---|---|---|
| Device | Python Fake Device | robotos Board |
| Transport | Virtual Serial | USB Serial / BLE |
| Encoding | JSON | Protobuf |
| Framing | JSON-lines | COBS |
| Error Detection | Basic parsing | CRC16 |
| Application Baud | 115200 | 921600 |
| Board Identity | Not available | BoardInfo |
| Command Confirmation | Python Terminal | Command ACK |
| Capability Detection | Not implemented | Supported |

Week 04 จะศึกษา Board SDK
ที่ผู้สอนจัดเตรียมไว้

ไม่ใช้ JSON-lines Protocol ของ Week 03
ควบคุมบอร์ดจริงโดยตรง

##### 4.8.5 Selected Application Approach

เลือกศึกษา Source Code จาก
hardware-interface-workshop
สำหรับการพัฒนา Web Application

และใช้ firmware-esp32-s3-workshop
สำหรับศึกษาโครงสร้าง Firmware
และความสามารถของฮาร์ดแวร์

```mermaid
flowchart LR
    A["Web Application"]
    A --> B["Board SDK"]
    B <-->|USB or BLE| C["robotos Board Firmware"]
    C --> D["Hardware Capabilities"]
    C --> E["Telemetry"]
    C --> F["Device Commands"]
```

##### 4.8.6 First Connect Plan

ใช้ Source Code ต้นฉบับผู้สอนจาก

web-app/ex10-web-serial/

เพื่อทดลองอ่าน BoardInfo
จาก Firmware ที่ติดตั้งอยู่เดิม

| Verification | Status |
|---|---|
| Firmware repository documentation | Verified |
| Application repository documentation | Verified |
| Physical COM Port | COM10 detected |
| Local firmware repository | Pending |
| Local application repository | Pending |
| Exact board model | Pending |
| Installed firmware version | Pending |
| BoardInfo reception | Not tested |
| Firmware replacement | Not performed |
| Physical device control | Not tested |

หาก Firmware เดิมสามารถสื่อสาร
กับ Application ได้

จะใช้ Firmware เดิมในการทดลองต่อ

หากไม่สามารถสื่อสารได้
จะตรวจสอบความเข้ากันได้เพิ่มเติม
ก่อนพิจารณาใช้ Prebuilt Firmware
ที่ตรงกับรุ่นบอร์ด

**Firmware Reference: SELECTED**

**Application Reference: SELECTED**

**Firmware Compatibility: PENDING**

**Firmware Flashing: NOT PERFORMED**

---
##### 4.8.7 Actual Repository Verification

ดำเนินการ Clone Repository ต้นฉบับของผู้สอน
เพื่อให้สามารถอ้างอิง Source Code
ตาม Git Commit ที่ใช้ในการทดลองได้

| Repository | Git Commit | Working Tree |
|---|---|---|
| firmware-esp32-s3-workshop | c701f3f | Clean |
| hardware-interface-workshop | cfd2302 | Clean |

##### Firmware Library Verification

| Parameter | Actual Result |
|---|---|
| Library | librobotos_fw.a |
| File Size | 2059340 bytes |
| Public Headers | Available |
| WS28P Board HAL | Available |
| ES3C28P Board HAL | Available |

SHA256:

```text
5E0B4257D89DF48440B6592B5A4511FB0E9D51E54DA69570ED429118300449F7
```

##### Selected Physical Hardware

| Parameter | Actual Result |
|---|---|
| Board | Waveshare WS28P |
| MCU Target | ESP32-S3 |
| Physical Serial Port | COM10 |
| USB VID/PID | 303A:1001 |
| Installed Firmware | Pending BoardInfo verification |

##### Available Prebuilt Firmware

| Parameter | Actual Result |
|---|---|
| Firmware Name | robotos_board |
| Available Release | 0.3.3 according to repository commit |
| Board SKU | ws28p |
| Binary Size | 1330528 bytes |
| Flash Configuration | Available |
| Firmware Flashing | Not performed |

SHA256 of ws28p/robotos_board.bin:

```text
1D0D6F60E584A96E1C3D4678AEC0F6AC74AA0CC2A4D4B9ECE0FD50CD2D0363E5
```

Firmware Version ที่พบใน Repository
ยังไม่ใช่ Firmware Version
ที่ยืนยันว่าติดตั้งอยู่บนบอร์ดจริง

##### Prebuilt Firmware Configuration

| Parameter | Value |
|---|---|
| Flash Mode | dio |
| Flash Frequency | 80 MHz |
| Configured Flash Size | 2 MB |
| Bootloader Address | 0x0 |
| Partition Table Address | 0x8000 |
| Application Address | 0x10000 |

ค่าดังกล่าวอ่านจาก flash_args ของผู้สอน

ไม่ได้ดำเนินการ Flash Firmware
หรือวัดขนาด Flash ของบอร์ดจริง

##### 4.8.8 Development Environment Verification

| Component | System Environment | Vite+ Environment |
|---|---|---|
| Node.js | 26.13.0 | 26.15.0 |
| npm | 11.6.4 | 12.2.1 |
| Vite+ CLI | 1.4.0 | 1.4.0 |

โปรเจกต์ web-app กำหนด npm 12.2.1
ผ่าน devEngines ใน package.json

การเรียก npm list --depth=0
โดยใช้ System npm 11.6.4

ทำให้เกิดข้อผิดพลาด EBADDEVENGINES
เนื่องจาก Version ไม่ตรงกับข้อกำหนด

```mermaid
flowchart TD
    A["Project requires npm 12.2.1"]
    A --> B["System npm 11.6.4"]
    A --> C["Managed npm 12.2.1"]

    B --> D["EBADDEVENGINES"]
    C --> E["Compatible environment"]
```

แนวทางแก้ไขคือใช้ Vite+
ที่ติดตั้งอยู่เดิม

ไม่เปลี่ยน Version ของ System npm
และไม่แก้ไข package.json ของผู้สอน

| Verification | Status |
|---|---|
| Existing global Vite+ | PASS |
| Managed npm version | PASS |
| Original package.json | Available |
| Original package-lock.json | Available |
| Local node_modules | Not installed at initial inspection |
| Dependency installation | Pending |
| Development Server | Pending |

---
### 4.9 Workshop 01: First Connect — Web Serial

#### 4.9.1 Introduction

Workshop 01 มีวัตถุประสงค์เพื่อศึกษา
การเชื่อมต่อ Web Application กับบอร์ดจริง

โดยใช้ Source Code ต้นฉบับของผู้สอน
จาก hardware-interface-workshop

เลือกกิจกรรม ex10-web-serial
เพื่ออ่าน BoardInfo จาก Firmware ที่ติดตั้งอยู่

การทดลองครั้งนี้ใช้บอร์ด Waveshare WS28P
ผ่าน Physical USB Serial Port COM10

#### 4.9.2 Learning Objectives

- เข้าใจ Web Serial API สำหรับบอร์ดจริง
- เข้าใจการทำงานของ BoardSession
- สามารถตรวจสอบ Connection State
- เข้าใจ Binary Communication Protocol
- สามารถอ่าน BoardInfo
- สามารถระบุ Firmware Version
- เข้าใจ Hardware Capability Bitmask
- สามารถ Disconnect และ Reconnect

#### 4.9.3 Original Source Code

Repository commit: cfd2302

- [Workshop ex10](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/web-app/ex10-web-serial)
- [Board SDK](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/web-app/sdk)

| File | Responsibility |
|---|---|
| index.html | Application structure |
| main.ts | Connection and BoardInfo logic |
| styles.css | User interface style |
| ui.ts | DOM helpers |
| sdk/session.ts | Connection management |
| sdk/caps.ts | Hardware capabilities |
| sdk/wire/frame.ts | Frame processing |
| sdk/wire/boardInfo.ts | BoardInfo decoder |

#### 4.9.4 Development Environment

| Component | Configuration |
|---|---|
| Operating System | Windows |
| Browser | Google Chrome |
| Vite+ CLI | 1.4.0 |
| Managed Node.js | 26.15.0 |
| Managed npm | 12.2.1 |
| Board | Waveshare WS28P |
| Physical Serial Port | COM10 |
| Application Baud Rate | 921600 |
| Serial Settle Time | 2500 ms |
| Protocol | COBS, CRC16 and Protobuf |

#### 4.9.5 System Architecture

```mermaid
flowchart LR
    A["Web Application"]
    A --> B["BoardSession"]
    B <--> C["Web Serial API"]
    C <-->|COM10| D["WS28P"]

    D --> E["Binary Frame"]
    E --> F["FrameDecoder"]
    F --> G["BoardInfo Decoder"]
    G --> H["BoardInfo Panel"]
```

#### 4.9.6 Communication Protocol

| Layer | Responsibility |
|---|---|
| USB Serial | Transfer binary data |
| COBS | Frame encoding and delimiting |
| CRC16 | Detect data corruption |
| Message Type | Identify message purpose |
| Protobuf | Encode and decode payload |
| Application | Display interpreted data |

ข้อความ BoardInfo ใช้ Message Type 0x28

แตกต่างจาก Week 03
ซึ่งใช้ข้อความ JSON-lines

#### 4.9.7 Connection Lifecycle

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> picking: Connect USB
    picking --> open: Port opened
    picking --> idle: Cancel
    picking --> error: Open failed
    open --> open: Settle then ready
    open --> idle: Disconnect
    error --> idle: Disconnect
```

ค่า ready=true หมายถึง
ผ่านช่วงเตรียมการเชื่อมต่อแล้ว

ไม่ใช่การยืนยันว่าได้รับ BoardInfo

#### 4.9.8 BoardInfo Data Model

| Field | Meaning |
|---|---|
| hw | Hardware model |
| fw | Firmware version |
| mac | MAC address |
| uuid | Device identifier |
| synced | Time synchronization |
| caps | Capability bitmask |
| features | Decoded capabilities |

#### 4.9.9 Hardware Capability

| Capability | Bit Value |
|---|---|
| LED | 0x01 |
| MIC | 0x02 |
| IMU | 0x04 |
| RTC | 0x08 |
| BATT | 0x10 |
| BTN | 0x20 |

ค่า Capability อ้างอิงสำหรับ WS28P

$$
CAPS=4+8+16+32=60
$$

$$
60_{10}=3C_{16}
$$

ค่าอ้างอิงต้องได้รับการตรวจสอบ
กับ BoardInfo ที่ได้รับจากบอร์ดจริง

#### 4.9.10 Experimental Procedure

1. ตรวจสอบ Vite+ Environment เดิม
2. ติดตั้ง Dependency ภายในโปรเจกต์
3. ตรวจสอบความต่อเนื่องของ Source Code
4. เปิด Development Server ด้วย vp dev
5. เปิด ex10-web-serial
6. ตรวจสอบ Physical COM10
7. กด Connect USB
8. เลือก COM10
9. ตรวจสอบ status และ ready
10. ตรวจสอบการรับ BoardInfo
11. บันทึก Hardware Model
12. บันทึก Installed Firmware Version
13. วิเคราะห์ Hardware Capabilities
14. ทดลอง Disconnect
15. ทดลอง Reconnect

ไม่มีการ Flash Firmware
หรือส่งคำสั่งควบคุม LED และ Speaker

#### 4.9.11 Laboratory Results

การทดลอง Workshop 01: First Connect
ดำเนินการโดยใช้ Source Code ต้นฉบับของผู้สอน
จาก hardware-interface-workshop
Commit cfd2302

ใช้กิจกรรม ex10-web-serial
เชื่อมต่อกับบอร์ด Waveshare WS28P
ผ่าน Physical USB Serial Port COM10

การทดลองรักษา Firmware ที่ติดตั้งอยู่เดิม
โดยไม่ได้ Flash Firmware ใหม่

##### Actual Test Results

| Test ID | Verification | Actual Result | Status |
|---|---|---|---|
| W04-01-T01 | Local Dependency | Installation successful | PASS |
| W04-01-T02 | Original ex10 application | Application displayed | PASS |
| W04-01-T03 | Secure Context and Web Serial | Available | PASS |
| W04-01-T04 | Physical COM Port | COM10 selected | PASS |
| W04-01-T05 | Serial connection | status=open | PASS |
| W04-01-T06 | Connection readiness | ready=true | PASS |
| W04-01-T07 | BoardInfo reception | Received and decoded | PASS |
| W04-01-T08 | Hardware identification | ws28p | PASS |
| W04-01-T09 | Firmware identification | robotos-fw/0.3.3 | PASS |
| W04-01-T10 | Capability decoding | caps=0x3c | PASS |
| W04-01-T11 | Disconnect | BoardInfo cleared | PASS |
| W04-01-T12 | Reconnect | BoardInfo received again | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Total Test Cases | 12 |
| Passed | 12 |
| Failed | 0 |
| Pending | 0 |
| Reported Pass Rate | 100% |

```mermaid
xychart-beta
    title "Workshop 01 First Connect Results"
    x-axis ["PASS", "FAIL", "Pending"]
    y-axis "Number of tests" 0 --> 12
    bar [12, 0, 0]
```

ผลการทดลองผ่านครบทั้ง 12 รายการ
ตามรายงานของผู้ทดลอง

สามารถเปิดการเชื่อมต่อกับบอร์ดจริง
และอ่านข้อมูล BoardInfo ได้สำเร็จ

ผลการติดตั้ง Dependency
ได้รับการยืนยันจากผู้ทดลอง

อย่างไรก็ตาม ข้อความ Installation Log
และ Version ของ Local Dependency
หลังติดตั้งไม่ได้ถูกบันทึกโดยละเอียด

##### Supplementary Dependency Installation Evidence

ได้รับหลักฐาน PowerShell Log เพิ่มเติม
จากการติดตั้ง Dependency ของ web-app

| Parameter | Actual Result |
|---|---|
| Installation command | vp install --frozen-lockfile |
| Packages added | 86 |
| Installation time | 7 seconds |
| Exit code | 0 |
| node_modules | Available |
| Local vite-plus | 1.4.0 |
| Vite tool | 8.3.5 |
| Vite alias package | 1.4.0 |
| Rolldown | 1.2.15 |
| TypeScript | 7.0.2 |
| protobufjs | 8.8.1 |
| @types/node | 26.6.6 |
| Managed Node.js | 26.15.0 |
| Managed npm | 12.2.1 |
| package.json changes | None reported |
| package-lock.json changes | None reported |
| Git working tree | Clean |

Actual installation output:

```text
added 86 packages, and audited 87 packages in 7s

2 high severity vulnerabilities
```

Actual development server output:

```text
VITE+ v1.4.0 ready in 386 ms

Local: http://localhost:5174/
```

การติดตั้ง Dependency สำเร็จ
ด้วย Exit Code 0

ไม่พบการเปลี่ยนแปลงของ package.json
และ package-lock.json

อย่างไรก็ตาม ระบบรายงานช่องโหว่
ระดับ High จำนวน 2 รายการ

ยังไม่ได้ตรวจสอบรายละเอียดช่องโหว่
และไม่ได้ดำเนินการ npm audit fix --force

การทดลองจำกัดอยู่ใน Local Development
และยังไม่ได้ประเมินความปลอดภัย
สำหรับ Public Deployment

**Dependency Installation: PASS**

**Original Package Configuration: Unchanged**

**Dependency Security Review: Pending**


#### 4.9.12 Actual BoardInfo Record

##### Physical Device Verification

| Parameter | Actual Result |
|---|---|
| Board | Waveshare WS28P |
| Microcontroller family | ESP32-S3 |
| Physical Port | COM10 |
| USB Device | USB Serial Device |
| USB VID/PID | 303A:1001 |
| Total detected COM ports | 7 |
| Firmware reported by board | robotos-fw/0.3.3 |

##### Actual Serial Port Detection

ตรวจสอบด้วยคำสั่ง

```powershell
py -3.11 -m serial.tools.list_ports -v
```

ผลการตรวจสอบพอร์ตที่เกี่ยวข้อง

```text
COM10
    desc: USB Serial Device (COM10)
    hwid: USB VID:PID=303A:1001
```

ละเว้น USB Serial Identifier
เพื่อไม่เผยแพร่รหัสประจำอุปกรณ์

##### Actual Connection Status

```text
Session
status=open
ready=true
transport=serial
message=USB serial open.
```

ข้อมูลดังกล่าวแสดงว่า Application
สามารถเปิด Serial Port และผ่านช่วง
เตรียมความพร้อมในการรับข้อมูลได้

##### Actual BoardInfo

```text
BoardInfo
hw=ws28p
fw=robotos-fw/0.3.3
mac=[redacted]
uuid=[redacted]
synced=false
caps=0x3c
features=Motion sensor, Clock, Battery, Buttons
```

ข้อมูล MAC Address และ UUID
ถูกปิดบังไว้ใน Learning Portfolio

##### BoardInfo Interpretation

| Field | Actual Value | Interpretation |
|---|---|---|
| hw | ws28p | Board identity matches the selected hardware |
| fw | robotos-fw/0.3.3 | Firmware version reported successfully |
| synced | false | Time synchronization not established |
| caps | 0x3c | Hardware capability bitmask |
| features | Motion sensor, Clock, Battery, Buttons | Decoded capability labels |

ค่า synced=false
ไม่ได้หมายความว่าการเชื่อมต่อล้มเหลว

เนื่องจากการ Synchronize เวลา
เป็นคนละหน้าที่กับการสื่อสารผ่าน Serial

##### Hardware Capability Analysis

ค่า Capability ที่ได้รับคือ

$$
0x3C=60_{10}=00111100_2
$$

| Bit | Capability | Mask | Actual Bit | Result |
|---|---|---|---:|---|
| B0 | LED | 0x01 | 0 | Not advertised |
| B1 | MIC | 0x02 | 0 | Not advertised |
| B2 | IMU | 0x04 | 1 | Supported |
| B3 | RTC | 0x08 | 1 | Supported |
| B4 | BATT | 0x10 | 1 | Supported |
| B5 | BTN | 0x20 | 1 | Supported |

คำนวณค่า Capability รวม

$$
CAPS=4+8+16+32
$$

$$
CAPS=60=0x3C
$$

การตรวจสอบแต่ละ Capability
ใช้หลักการ Bitwise AND

ตัวอย่างการตรวจสอบ IMU

```typescript
const caps = 0x3c;
const hasImu = (caps & 0x04) !== 0;
```

ผลการคำนวณจากค่าที่อ่านได้คือ true

ตัวอย่างนี้ใช้ประกอบการวิเคราะห์
ไม่ได้เพิ่มลงใน Source Code ผู้สอน

##### Capability-driven Application

```mermaid
flowchart TD
    A["Actual BoardInfo"]
    A --> B["caps = 0x3C"]
    B --> C["Capability Decoder"]

    C --> D["IMU: Supported"]
    C --> E["RTC: Supported"]
    C --> F["Battery: Supported"]
    C --> G["Buttons: Supported"]

    C --> H["LED: Not advertised"]
    C --> I["Microphone: Not advertised"]

    D --> J["Enable applicable activities"]
    E --> J
    F --> J
    G --> J

    H --> K["Exclude unsupported activities"]
    I --> K
```

ผลจาก BoardInfo สามารถนำไปใช้
กำหนดส่วนควบคุมของ Application
ให้เหมาะสมกับฮาร์ดแวร์

อย่างไรก็ตาม การรายงาน Capability
ยังไม่ใช่การยืนยันว่าเซนเซอร์
ทุกตัวทำงานได้ตามที่กำหนด

จึงต้องทดลองแยกใน Workshop ถัดไป

##### Firmware Compatibility Verification

| Parameter | Result |
|---|---|
| Available firmware release | 0.3.3 |
| Board-reported firmware | robotos-fw/0.3.3 |
| Board model consistency | PASS |
| BoardInfo decoding | PASS |
| Capability consistency | PASS |
| Existing firmware usable for First Connect | PASS |
| Firmware replacement | Not performed |
| Binary-level identity verification | Not performed |

Firmware ที่ติดตั้งอยู่เดิม
สามารถสื่อสารกับ ex10-web-serial ได้

จึงไม่มีความจำเป็นต้องเปลี่ยน Firmware
สำหรับการทดลอง First Connect

##### Connection Lifecycle

| Verification | Actual Result |
|---|---|
| Initial connection | PASS |
| BoardInfo reception | PASS |
| Disconnect | PASS |
| Clear previous BoardInfo | PASS |
| Reconnect | PASS |
| Receive BoardInfo again | PASS |

```mermaid
sequenceDiagram
    actor U as User
    participant A as ex10 Application
    participant S as BoardSession
    participant B as WS28P

    U->>A: Connect USB
    A->>S: connectSerial()
    S->>B: Open COM10
    S->>S: Settle

    B-->>S: BoardInfo 0x28
    S-->>A: Decoded BoardInfo
    A-->>U: Hardware and firmware information

    U->>A: Disconnect
    A->>S: Close connection

    U->>A: Reconnect
    S->>B: Open connection again
    B-->>A: BoardInfo
```

แผนภาพแสดงลำดับการทำงาน
ตาม Source Code และผลการทดลองที่รายงาน

ไม่ได้เป็นข้อมูล Packet Capture จริง

#### 4.9.13 Limitations

การทดลอง Workshop 01 มีข้อจำกัดดังนี้

- ไม่ได้บันทึก Dependency Installation Log โดยละเอียด
- ไม่ได้บันทึก Version ของ Local Dependency หลังติดตั้ง
- ไม่ได้บันทึกการ Reset ของบอร์ดระหว่างเชื่อมต่อ
- ไม่ได้วัดเวลาที่ใช้รับ BoardInfo ครั้งแรก
- ไม่ได้ตรวจสอบ Firmware Binary ภายใน Flash
- ยังไม่ได้ Synchronize เวลา
- ยังไม่ได้อ่าน Battery Telemetry
- ยังไม่ได้ทดลอง IMU และ RTC
- ยังไม่ได้ทดลอง Physical Button Events
- ยังไม่ได้ส่งคำสั่งควบคุม Speaker
- ยังไม่ได้ทดลอง Web Bluetooth กับ WS28P

การทดลองครั้งนี้ยืนยันความเข้ากันได้
ในขอบเขต First Connect และ BoardInfo

ไม่สามารถใช้ผลการทดลองดังกล่าว
ยืนยันความสามารถของ Firmware
ในทุก Message Type ได้

#### 4.9.14 Laboratory Conclusion

การทดลอง Workshop 01: First Connect
ผ่านครบทั้ง 12 กรณีทดสอบ

สามารถเชื่อมต่อบอร์ด Waveshare WS28P
ผ่าน Physical USB Serial Port COM10

Firmware รายงาน Version
robotos-fw/0.3.3

และรายงานค่า Hardware Capability
เท่ากับ 0x3C

ประกอบด้วย Motion sensor,
Clock, Battery และ Buttons

ผลการทดลองยืนยันว่า
Firmware ที่ติดตั้งอยู่เดิม
สามารถใช้งานร่วมกับ Board SDK
สำหรับการอ่าน BoardInfo ได้

จึงสามารถใช้ Firmware เดิม
ดำเนินการทดลองใน Workshop ถัดไป

**Workshop 01: PASS (12/12)**

**Physical Board: WS28P**

**Physical COM Port: COM10**

**Installed Firmware: robotos-fw/0.3.3**

**BoardInfo Reception: PASS**

**Hardware Capability: 0x3C**

**Disconnect and Reconnect: PASS**

**Existing Firmware Compatibility: PASS — First Connect scope**

**Firmware Flashing: NOT PERFORMED**

**Next Workshop: Real Telemetry — Battery and IMU**

---


#### 4.9.12 Actual BoardInfo Record

| Parameter | Actual Result |
|---|---|
| Physical Port | COM10 |
| Board | WS28P |
| Status | Pending |
| Ready | Pending |
| Transport | Pending |
| Hardware Model from BoardInfo | Pending |
| Installed Firmware Version | Pending |
| Synced | Pending |
| Capability Bitmask | Pending |
| Features | Pending |
| Reset observed during connect | Pending |

MAC Address และ UUID
ไม่จำเป็นต้องเผยแพร่ใน Public Repository

#### 4.9.13 Limitations

การทดลองนี้มุ่งเน้น
การเชื่อมต่อและอ่าน BoardInfo

ยังไม่ได้ทดสอบ Battery Telemetry
IMU, RTC, Speaker และ Physical Button Events

Firmware ที่ติดตั้งอยู่บนบอร์ด
จะได้รับการตรวจสอบจาก BoardInfo

ไม่มีการ Flash Firmware ใหม่

#### 4.9.14 Laboratory Conclusion

Workshop 01: Pending actual experiment.

Firmware flashing: Not performed.

Physical device commands: Not tested.

---
### 4.10 Workshop 02: Real Telemetry — Battery and IMU

#### 4.10.1 Introduction

Workshop 02 มุ่งเน้นการรับข้อมูล
จากฮาร์ดแวร์จริง

แตกต่างจาก Week 03
ซึ่งใช้ Python Fake Device
สร้างข้อมูล Telemetry จำลอง

จากผลการทดลอง Workshop 01
บอร์ด Waveshare WS28P รายงาน
Hardware Capability เท่ากับ 0x3C

จึงเลือกศึกษา Battery และ IMU
ซึ่งสอดคล้องกับความสามารถของบอร์ด

ใช้ Source Code ต้นฉบับของผู้สอน
จาก React Application ใน demos

#### 4.10.2 Learning Objectives

- สามารถรับ Telemetry จากบอร์ดจริง
- เข้าใจ Passive Data Reception
- เข้าใจ Protobuf Message Type
- สามารถอ่าน Battery Voltage และ Percentage
- เข้าใจการอัปเดตข้อมูลเป็นช่วงเวลา
- เข้าใจ Acceleration Vector
- สามารถวิเคราะห์ค่า IMU สามแกน
- สามารถคำนวณ Acceleration Magnitude
- เข้าใจ React State และ Event-driven UI
- สามารถเลือกกิจกรรมตาม Hardware Capability

#### 4.10.3 Original Source Code

Repository: hardware-interface-workshop

Commit: cfd2302

- [React Demo Documentation](https://github.com/drsanti/hardware-interface-workshop/blob/cfd2302/demos/README.md)
- [ex18 Battery Hello](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/demos/src/pages/ex18-batt-hello)
- [ex20 IMU Hello](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/demos/src/pages/ex20-imu-hello)

##### Workshop Selection

| Activity | Original Example | Hardware Requirement |
|---|---|---|
| Workshop 02A | ex18-batt-hello | CAP.BATT |
| Workshop 02B | ex20-imu-hello | CAP.IMU |

กิจกรรมทั้งสองเป็น Source Code
จาก Repository ต้นฉบับของผู้สอน

การจับคู่กิจกรรมกับ ND02 Week 04
เป็นการกำหนดแผนทดลองเพิ่มเติม
ตาม Draft Outline ของรายวิชา

#### 4.10.4 Development Environment

| Component | Configuration |
|---|---|
| Operating System | Windows |
| Browser | Google Chrome |
| Application | React demos |
| Vite+ CLI | 1.4.0 |
| Managed npm | 12.2.1 |
| Board | Waveshare WS28P |
| Firmware | robotos-fw/0.3.3 |
| Physical COM Port | COM10 |
| Actual Board Capability | 0x3C |
| React Dependencies | Pending verification |

ใช้ Firmware ที่ผ่าน First Connect
โดยไม่ Flash Firmware ใหม่

#### 4.10.5 Board Target Configuration

กำหนด Board Target ในไฟล์

src/lib/workshop.ts

```typescript
// export const WORKSHOP_BOARD_ID: WorkshopBoardId = "es3c28p";
export const WORKSHOP_BOARD_ID: WorkshopBoardId = "ws28p";
```

การกำหนด Board Target
มีผลต่อการตรวจสอบ Capability
ภายใน React Application

ค่า WORKSHOP_BOARD_ID เป็นการกำหนด
Hardware Target ฝั่ง Application

ไม่ใช่การเปลี่ยนแปลง Firmware

#### 4.10.6 System Architecture

```mermaid
flowchart LR
    A["WS28P Battery"]
    B["WS28P IMU"]

    A --> C["BatteryStatus 0x25"]
    B --> D["Imu 0x20"]

    C --> E["Serial Frames"]
    D --> E

    E --> F["USB COM10"]
    F --> G["Web Serial API"]
    G --> H["useSerialSession"]
    H --> I["FrameDecoder"]

    I --> J["useBattery"]
    I --> K["useImu"]

    J --> L["BatteryCard"]
    K --> M["ImuCard"]
```

#### 4.10.7 Telemetry Message Comparison

| Parameter | Battery | IMU |
|---|---|---|
| Message Type | 0x25 | 0x20 |
| Payload | BatteryStatus | Imu |
| Reference Update Interval | Approximately 10 s | Approximately 20 ms |
| Reference Update Rate | Approximately 0.1 Hz | Approximately 50 Hz |
| Communication | Passive subscription | Passive subscription |
| Data | Voltage and percentage | Motion vectors |
| Capability | CAP.BATT | CAP.IMU |

ค่า Reference Update Rate
อ้างอิงเอกสารผู้สอน

ยังไม่ใช่ผลการวัดจากบอร์ดจริง

#### 4.10.8 Workshop 02A: Battery Hello

Original example: ex18-batt-hello

| File | Responsibility |
|---|---|
| index.tsx | Page composition |
| useBattery.ts | Battery frame subscription |
| battery.ts | Protobuf decoder |
| BatteryCard.tsx | Battery presentation |
| SerialPortCard.tsx | Connection controls |

BatteryStatus ประกอบด้วย
ค่า mv และ pct

แรงดันสามารถแปลงเป็นโวลต์ได้จาก

$$
V=\frac{mv}{1000}
$$

Application ใช้ข้อมูลที่ Firmware ส่งมา
โดยไม่จำเป็นต้องส่ง Polling Command

```mermaid
sequenceDiagram
    actor U as User
    participant A as React Application
    participant B as WS28P

    U->>A: Connect USB
    A->>B: Open COM10

    loop Periodic battery telemetry
        B-->>A: BatteryStatus 0x25
        A->>A: Decode protobuf
        A->>A: Update React state
        A-->>U: Display voltage and percent
    end

    U->>A: Disconnect
```

#### 4.10.9 Battery Experimental Procedure

1. เลือก WS28P ใน workshop.ts
2. เลือก Ex18BattHello ใน App.tsx
3. เปิด Development Server
4. เปิด Application ใน Chrome
5. กด USB Serial และเลือก COM10
6. สังเกต BatteryStatus
7. บันทึกแรงดันและเปอร์เซ็นต์
8. บันทึก Updated Time อย่างน้อย 3 รอบ
9. ระบุสภาพการจ่ายไฟของบอร์ด
10. กด Disconnect

#### 4.10.10 Actual Battery Results

ดำเนินการทดลอง Battery Telemetry
ด้วย Source Code ต้นฉบับ ex18-batt-hello

ใช้บอร์ด Waveshare WS28P
Firmware robotos-fw/0.3.3
ผ่าน Physical COM Port COM10

##### Functional Verification

| Test ID | Verification | Result |
|---|---|---|
| W04-02A-T01 | Original ex18 application | PASS |
| W04-02A-T02 | Physical serial connection | PASS |
| W04-02A-T03 | BatteryStatus reception | PASS |
| W04-02A-T04 | Voltage display | PASS |
| W04-02A-T05 | Percentage display | PASS |
| W04-02A-T06 | Periodic update | PASS |
| W04-02A-T07 | Passive monitoring | PASS |
| W04-02A-T08 | Disconnect | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Total | 8 |
| Passed | 8 |
| Failed | 0 |
| Pending | 0 |
| Reported Pass Rate | 100% |

ผลการทดสอบผ่านตามการยืนยัน
ของผู้ทดลองทั้ง 8 รายการ

##### Power Source Verification

| Parameter | Actual Result |
|---|---|
| USB power | Connected |
| External battery | Not connected |
| Power source | USB only |
| Battery discharge experiment | Not performed |
| Battery charging experiment | Not performed |

การทดลองใช้ไฟเลี้ยงจาก USB
โดยไม่ได้ต่อแบตเตอรี่จริง

ดังนั้นข้อมูล BatteryStatus ที่ได้รับ
ไม่สามารถใช้ยืนยันระดับประจุ
หรือความจุของแบตเตอรี่จริงได้

##### Actual Battery Telemetry Record

| Sample | Updated Time | Voltage (mV) | Percentage |
|---|---|---|---|
| 1 | Not recorded | Not recorded | Not recorded |
| 2 | Not recorded | Not recorded | Not recorded |
| 3 | Not recorded | Not recorded | Not recorded |

ผู้ทดลองยืนยันการรับข้อมูล
และการอัปเดต BatteryStatus

แต่ไม่ได้บันทึกค่าตัวเลข
และเวลาที่ได้รับในแต่ละรอบ

จึงไม่สามารถคำนวณ
Actual Battery Update Interval ได้

##### Battery Data Flow

```mermaid
flowchart LR
    A["WS28P Firmware"]
    A --> B["BatteryStatus 0x25"]
    B --> C["USB Serial"]
    C --> D["Frame Decoder"]
    D --> E["useBattery"]
    E --> F["React State"]
    F --> G["BatteryCard"]
```

##### Battery Laboratory Conclusion

สามารถใช้ Application ต้นฉบับผู้สอน
รับ BatteryStatus จากบอร์ดจริงได้
ตามผลการทดสอบที่ผู้ทดลองรายงาน

การทดลองครั้งนี้เป็นการตรวจสอบ
Communication และ Data Presentation

ไม่ได้เป็นการทดสอบประสิทธิภาพแบตเตอรี่

**Workshop 02A: PASS (8/8)**

**Battery Telemetry Reception: Reported PASS**

**Physical Battery: Not connected**

**Numerical Battery Measurement: Not recorded**

**Actual Update Interval: Not measured**


#### 4.10.11 Workshop 02B: IMU Hello

Original example: ex20-imu-hello

IMU ทำหน้าที่ตรวจวัดการเคลื่อนไหว
ของบอร์ดจริง

Source Code รองรับการถอดรหัส
Acceleration และ Angular Velocity

ส่วน User Interface ของ ex20
แสดง Acceleration สามแกน
และ Acceleration Magnitude

| File | Responsibility |
|---|---|
| index.tsx | Page composition |
| useImu.ts | IMU frame subscription |
| imu.ts | Protobuf decoder and magnitude calculation |
| ImuCard.tsx | Acceleration axis bars |
| workshop.ts | Board target capability |

#### 4.10.12 Acceleration Vector

ขนาดเวกเตอร์ความเร่งคำนวณจาก

$$
|a|=\sqrt{a_x^2+a_y^2+a_z^2}
$$

เมื่อบอร์ดหยุดนิ่ง
ขนาดความเร่งควรใกล้เคียง
ความเร่งโน้มถ่วงของโลก

การเปลี่ยนทิศทางบอร์ด
ส่งผลต่อความเร่งแต่ละแกน

```mermaid
flowchart TD
    A["IMU Acceleration Data"]

    A --> B["X axis"]
    A --> C["Y axis"]
    A --> D["Z axis"]

    B --> E["Magnitude calculation"]
    C --> E
    D --> E

    E --> F["Acceleration magnitude"]
    B --> G["Axis bars"]
    C --> G
    D --> G
```

#### 4.10.13 IMU Experimental Procedure

1. Disconnect จาก ex18
2. เลือก Ex20ImuHello ใน App.tsx
3. ตรวจสอบ Board Target เป็น ws28p
4. เชื่อมต่อ COM10
5. ตรวจสอบการรับ IMU Data
6. วางบอร์ดนิ่งแนวราบ
7. บันทึก X, Y, Z และ Magnitude
8. เอียงบอร์ดประมาณ 45 องศา
9. บันทึกข้อมูลอีกครั้ง
10. ตั้งบอร์ดประมาณ 90 องศา
11. ทดลองขยับบอร์ดเบา ๆ
12. ตรวจสอบการเปลี่ยนแปลงของ Axis Bar
13. Disconnect

#### 4.10.14 Actual IMU Results

ดำเนินการทดลอง IMU Telemetry
ด้วย Source Code ต้นฉบับผู้สอน
จาก ex20-imu-hello

ใช้บอร์ด Waveshare WS28P
Firmware robotos-fw/0.3.3

##### Functional Verification

| Test ID | Verification | Result |
|---|---|---|
| W04-02B-T01 | WS28P target | PASS |
| W04-02B-T02 | Original ex20 application | PASS |
| W04-02B-T03 | Physical serial connection | PASS |
| W04-02B-T04 | IMU reception | PASS |
| W04-02B-T05 | Three-axis display | PASS |
| W04-02B-T06 | Static magnitude | PASS |
| W04-02B-T07 | Tilt response | PASS |
| W04-02B-T08 | Motion response | PASS |
| W04-02B-T09 | Continuous monitoring | PASS |
| W04-02B-T10 | Disconnect | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Total | 10 |
| Passed | 10 |
| Failed | 0 |
| Pending | 0 |
| Reported Pass Rate | 100% |

##### Actual Connection Record

| Parameter | Actual Result |
|---|---|
| Application | EX20 - IMU |
| Page title | Watch motion samples |
| Development URL | localhost:5173 |
| Board target | ws28p |
| Board link | USB |
| Connection status | Connected |
| Serial status message | USB serial open. |
| Message type | 0x20 |
| IMU reference rate | Approximately 50 Hz |

##### Actual IMU Measurement

ข้อมูลที่บันทึกได้จากหน้าจอ
ของ Application ขณะทดลอง

| Axis | Acceleration (m/s²) |
|---|---:|
| X | 1.45 |
| Y | 0.50 |
| Z | -9.59 |
| Displayed magnitude | 9.72 |

ไม่ได้บันทึกมุมเอียง
หรือท่าทางของบอร์ดในขณะเก็บตัวอย่างนี้

##### Three-axis Acceleration

```mermaid
xychart-beta
    title "Actual WS28P Acceleration"
    x-axis ["X", "Y", "Z"]
    y-axis "Acceleration (m/s2)" -10 --> 10
    bar [1.45, 0.50, -9.59]
```

จากข้อมูลพบว่าความเร่งแกน Z
มีขนาดมากที่สุด

ค่าเครื่องหมายลบแสดงทิศทาง
ตามระบบพิกัดของเซนเซอร์

##### Acceleration Magnitude Verification

ขนาดเวกเตอร์ความเร่งคำนวณจาก

$$
|a|=\sqrt{a_x^2+a_y^2+a_z^2}
$$

แทนค่าที่ได้รับจากหน้าจอ

$$
|a|=\sqrt{1.45^2+0.50^2+(-9.59)^2}
$$

$$
|a|=\sqrt{94.3206}
$$

$$
|a|\approx9.712\ m/s^2
$$

เปรียบเทียบผลการคำนวณ

| Parameter | Value |
|---|---:|
| Calculated magnitude from displayed axes | 9.712 m/s² |
| Application displayed magnitude | 9.72 m/s² |
| Absolute difference | Approximately 0.008 m/s² |

ผลการคำนวณมีค่าใกล้เคียง
กับค่าที่ Application แสดง

ความแตกต่างเล็กน้อยอาจเกิดจาก
การปัดเศษค่าความเร่งแต่ละแกน

##### Comparison with Gravity

กำหนดค่าอ้างอิงความเร่งโน้มถ่วง

$$
g=9.81\ m/s^2
$$

คำนวณความแตกต่าง

$$
\Delta a=9.72-9.81
$$

$$
\Delta a=-0.09\ m/s^2
$$

คำนวณ Relative Deviation

$$
Deviation=\frac{9.72-9.81}{9.81}\times100
$$

$$
Deviation\approx-0.92\%
$$

| Parameter | Value |
|---|---:|
| Reference gravity | 9.81 m/s² |
| Measured magnitude displayed | 9.72 m/s² |
| Absolute difference | 0.09 m/s² |
| Relative deviation | -0.92% |

```mermaid
xychart-beta
    title "IMU Magnitude and Reference Gravity"
    x-axis ["Observed", "Reference"]
    y-axis "Magnitude (m/s2)" 0 --> 11
    bar [9.72, 9.81]
```

ค่า Magnitude ที่ได้รับ
มีความใกล้เคียงกับค่าอ้างอิง

ผลดังกล่าวเป็นการตรวจสอบ
ความสมเหตุสมผลเบื้องต้น

ไม่ใช่ผลการสอบเทียบ IMU
ด้วยเครื่องมือมาตรฐาน

##### Motion Response Verification

| Condition | Functional Result | Numerical Record |
|---|---|---|
| Stationary | Reported PASS | Pose-specific sample not recorded |
| Tilt response | Reported PASS | Not recorded |
| Motion response | Reported PASS | Not recorded |
| Continuous update | Reported PASS | Update rate not measured |

ผู้ทดลองยืนยันว่า Axis Bar
ตอบสนองต่อการเอียงและเคลื่อนที่

แต่ไม่ได้บันทึกค่าตัวเลข
แยกตามท่าทางที่กำหนด

ข้อความ IMU streaming (~50 Hz)
เป็นข้อมูลอ้างอิงที่แสดงใน Application

ยังไม่ได้วัดความถี่การรับข้อมูลจริง

#### 4.10.15 Discussion

ผลการทดลอง Workshop 02
แสดงให้เห็นการรับข้อมูล Telemetry
จากฮาร์ดแวร์จริงผ่าน USB Serial

Battery และ IMU มีลักษณะ
การเปลี่ยนแปลงของข้อมูลแตกต่างกัน

Battery เป็นข้อมูลที่เปลี่ยนแปลงช้า
ขณะที่ IMU ต้องตอบสนอง
ต่อการเคลื่อนไหวของอุปกรณ์

##### Battery and IMU Comparison

| Parameter | Battery | IMU |
|---|---|---|
| Original example | ex18-batt-hello | ex20-imu-hello |
| Message type | 0x25 | 0x20 |
| Physical source | Battery-related telemetry | Motion sensor |
| Data | Voltage and percentage | Acceleration vectors |
| Reference interval | Approximately 10 s | Approximately 20 ms |
| Reference rate | Approximately 0.1 Hz | Approximately 50 Hz |
| Reception | Reported PASS | PASS |
| Numerical sample | Not recorded | Available |
| Actual data rate | Not measured | Not measured |

ความถี่อ้างอิงของ IMU
สูงกว่าความถี่อ้างอิงของ Battery

$$
\frac{50}{0.1}=500
$$

คิดเป็นประมาณ 500 เท่า
ตามค่าที่ระบุในเอกสารผู้สอน

ไม่ได้เป็นอัตราส่วนที่วัดจาก
การทดลองจริงครั้งนี้

React Application ใช้ State
ในการจัดการข้อมูลที่ได้รับ

เมื่อข้อมูล Telemetry เปลี่ยนแปลง
ส่วนแสดงผลที่เกี่ยวข้องสามารถอัปเดต
ตามการเปลี่ยนแปลงของ State ได้

```mermaid
flowchart TD
    A["Physical sensor"]
    A --> B["Firmware telemetry"]
    B --> C["Binary communication"]
    C --> D["Frame and protobuf decoder"]
    D --> E["React Hook"]
    E --> F["React State"]
    F --> G["UI Update"]
```

ข้อมูลที่ได้รับจาก IMU
สามารถนำไปใช้แสดงพฤติกรรม
การเคลื่อนไหวของอุปกรณ์จริงได้

การทดลองยังแสดงความสำคัญ
ของการเลือกกิจกรรมตาม Capability

เนื่องจาก WS28P รายงาน CAP.IMU
แต่ไม่ได้รายงาน CAP.MIC และ CAP.LED

จึงเลือก IMU และ Battery
แทนกิจกรรมที่ต้องใช้ Microphone
หรือ RGB LED บนบอร์ด

#### 4.10.16 Application to Digital Twin

ข้อมูล IMU ที่ได้รับจาก WS28P
สามารถนำไปใช้เป็นข้อมูลพื้นฐาน
สำหรับพัฒนา Digital Twin

```mermaid
flowchart LR
    A["Physical WS28P"]
    A --> B["IMU Telemetry"]
    B --> C["Acceleration Vector"]

    C -.-> D["Orientation Estimation"]
    D -.-> E["Future 3D Digital Twin"]

    A --> F["Battery Telemetry"]
    F -.-> G["Digital Device State"]
```

การทดลองปัจจุบันยืนยัน
การรับข้อมูลความเร่งสามแกน

ส่วนการประมาณ Orientation
และการแสดงโมเดลสามมิติ
เป็นแนวทางพัฒนาต่อยอด

การใช้ Accelerometer เพียงอย่างเดียว
สามารถประมาณการเอียงบางแกน
ภายใต้เงื่อนไขที่เหมาะสม

แต่ไม่สามารถระบุการหมุนครบทุกแกน
ได้อย่างสมบูรณ์

การพัฒนา Digital Twin เพิ่มเติม
จึงต้องพิจารณา Gyroscope
Sensor Fusion และ Coordinate Transformation

#### 4.10.17 Limitations

| Verification | Status |
|---|---|
| Battery hardware attached | No |
| Exact battery voltage | Not recorded |
| Exact battery percentage | Not recorded |
| Battery charging and discharging | Not tested |
| Battery update interval | Not measured |
| IMU numerical sample | Available |
| Board orientation of recorded sample | Not recorded |
| Separate tilt angle measurements | Not recorded |
| IMU actual sampling rate | Not measured |
| IMU calibration | Not performed |
| Gyroscope visualization | Not tested |
| Sensor fusion | Not implemented |
| End-to-end latency | Not measured |
| Firmware flashing | Not performed |

ผลการทดลองผ่านในขอบเขต
การตรวจสอบการทำงานของ Application

ยังไม่สามารถใช้ยืนยัน
ความแม่นยำของเซนเซอร์
หรือประสิทธิภาพการสื่อสารระยะยาว

#### 4.10.18 Laboratory Conclusion

Workshop 02 ศึกษาการรับข้อมูล
จากบอร์ด Waveshare WS28P จริง

โดยใช้ Source Code ต้นฉบับผู้สอน
จาก ex18-batt-hello และ ex20-imu-hello

##### Overall Test Results

| Activity | Total Tests | Passed | Result |
|---|---:|---:|---|
| Workshop 02A Battery | 8 | 8 | PASS |
| Workshop 02B IMU | 10 | 10 | PASS |
| Total | 18 | 18 | PASS |

```mermaid
xychart-beta
    title "Workshop 02 Functional Verification"
    x-axis ["Battery", "IMU"]
    y-axis "Passed tests" 0 --> 10
    bar [8, 10]
```

ผลการทดสอบ Battery
ผ่านตามรายงานของผู้ทดลอง

ผล IMU ได้รับการสนับสนุนเพิ่มเติม
จากข้อมูลตัวเลขบนหน้าจอจริง

ค่าความเร่งที่บันทึกได้คือ

X = 1.45 m/s²

Y = 0.50 m/s²

Z = -9.59 m/s²

Application แสดง Magnitude
เท่ากับ 9.72 m/s²

มีความแตกต่างจากค่าอ้างอิง
9.81 m/s² ประมาณ 0.92%

ผลการทดลองยืนยันความสามารถ
ในการรับและแสดงข้อมูล Telemetry
จากฮาร์ดแวร์จริง

โดยไม่ได้ Flash Firmware ใหม่

**Workshop 02A Battery: PASS (8/8)**

**Workshop 02B IMU: PASS (10/10)**

**Workshop 02 Overall: PASS (18/18)**

**Real Hardware Telemetry: Verified**

**Firmware: robotos-fw/0.3.3**

**Firmware Flashing: NOT PERFORMED**

**Next Workshop: Device Commands — Speaker and SFX**

---
### 4.11 Workshop 03: Device Commands — Speaker and SFX

#### 4.11.1 Introduction

Workshop 03 มุ่งเน้นการส่งคำสั่ง
ควบคุมฮาร์ดแวร์จริงจาก Web Application

จากผลการตรวจสอบ BoardInfo
พบว่าบอร์ด Waveshare WS28P
ไม่ได้รายงาน CAP.LED และ CAP.MIC

จึงเลือกกิจกรรมควบคุม Speaker
แทนการควบคุม RGB LED

ใช้ Source Code ต้นฉบับผู้สอน
จาก hardware-interface-workshop

#### 4.11.2 Learning Objectives

- เข้าใจการส่งคำสั่งจาก Browser ไปยัง Device
- เข้าใจ Binary Command และ Protobuf
- สามารถอธิบาย Command Acknowledgement
- สามารถควบคุมการเล่นและหยุดเสียง
- สามารถกำหนด Volume และ Loops
- เข้าใจ Play-time Parameters
- สามารถแยกผลตอบกลับของคำสั่งออกจากผลทางกายภาพ
- สามารถจัดการ Connection Lifecycle

#### 4.11.3 Original Source Code

Repository: hardware-interface-workshop

Commit: cfd2302

| Activity | Original Source |
|---|---|
| Workshop 03A | ex15-sfx-play |
| Workshop 03B | ex16-sfx-volume |

References:

- [ex15 SFX Play](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/web-app/ex15-sfx-play)
- [ex16 SFX Volume](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/web-app/ex16-sfx-volume)
- [Board SDK](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/web-app/sdk)

การเลือกกิจกรรมดังกล่าว
เป็นการจัดแผนทดลองเพิ่มเติม
ตามโครงร่าง ND02 Week 04

#### 4.11.4 Development Environment

| Parameter | Configuration |
|---|---|
| Application | Vanilla TypeScript web-app |
| Vite+ | 1.4.0 |
| TypeScript | 7.0.2 |
| protobufjs | 8.8.1 |
| Board | Waveshare WS28P |
| Firmware | robotos-fw/0.3.3 |
| Physical Port | COM10 |
| Development Port | 5174 |
| Transport | USB Serial |
| Hardware output | Speaker |

ใช้เครื่องมือและ Dependency เดิม
ที่ติดตั้งและตรวจสอบไว้แล้ว

ไม่มีการ Flash Firmware ใหม่

#### 4.11.5 Monitoring and Control Architecture

```mermaid
flowchart LR
    A["User Interface"]
    A --> B["SFX Command Encoder"]
    B --> C["BoardSession"]
    C --> D["Web Serial"]
    D --> E["COM10"]
    E --> F["WS28P Firmware"]
    F --> G["Speaker"]

    F --> H["Command ACK"]
    H --> C
    C --> I["Command Result UI"]
```

#### 4.11.6 Communication Message Types

| Message | ID | Direction | Purpose |
|---|---|---|---|
| BoardInfo | 0x28 | Board to Host | Hardware identity |
| SfxCmd | 0x84 | Host to Board | Play or stop sound |
| SfxParam | 0x85 | Host to Board | Live sound parameter |
| CmdAck | 0x27 | Board to Host | Command result |

Workshop 03 ใช้ SfxCmd เป็นหลัก

SfxParam เป็นแนวทางสำหรับศึกษา
การปรับ Parameter ระหว่างทำงานเพิ่มเติม

#### 4.11.7 Command Acknowledgement

| Method | Sends Command | Waits for ACK |
|---|---|---|
| writeFrame | Yes | No |
| writeAcked | Yes | Yes |

Application ใช้ writeAcked
เพื่อรอผลตอบกลับจาก Firmware

ค่า rc=0 แสดงผลสำเร็จ
ตามที่ Firmware รายงาน

การยืนยันการทำงานของ Speaker
ต้องสังเกตเสียงจริงเพิ่มเติม

```mermaid
sequenceDiagram
    actor U as User
    participant A as Application
    participant B as WS28P

    U->>A: Select sound
    A->>B: SfxCmd
    B-->>A: CmdAck
    B-->>U: Sound output
```

#### 4.11.8 Workshop 03A: SFX Play and Stop

Original example: ex15-sfx-play

##### Sound Presets

| Preset | ID |
|---|---:|
| CHIME | 0 |
| ALARM | 1 |
| BEEP | 2 |
| BIRD | 4 |
| STOP | 255 |

Application กำหนด Volume
เริ่มต้นสำหรับ Play เท่ากับ 25

##### Experimental Procedure

1. Disconnect จาก IMU Application
2. เปิด web-app ด้วย Development Server เดิม
3. เปิด ex15-sfx-play
4. เชื่อมต่อ COM10
5. ตรวจสอบ ready=true
6. ทดลอง Beep
7. ทดลอง Chime
8. ทดลอง Bird
9. ทดลอง Alarm ช่วงสั้น
10. กด Stop
11. บันทึก ACK และเสียงที่ได้ยิน
12. Disconnect

#### 4.11.9 Actual SFX Play Results

ดำเนินการทดลองควบคุม Speaker
ด้วย Source Code ต้นฉบับผู้สอน
จาก ex15-sfx-play

ใช้บอร์ด Waveshare WS28P
Firmware robotos-fw/0.3.3
ผ่าน Physical USB Serial Port COM10

##### Functional Verification

| Test ID | Verification | Actual Result | Status |
|---|---|---|---|
| W04-03A-T01 | Application opened | ex15 displayed | PASS |
| W04-03A-T02 | Physical serial connection | Connected and ready | PASS |
| W04-03A-T03 | Control availability | Controls enabled | PASS |
| W04-03A-T04 | Beep | Sound and ACK verified | PASS |
| W04-03A-T05 | Chime | Sound and ACK verified | PASS |
| W04-03A-T06 | Bird | Sound and ACK verified | PASS |
| W04-03A-T07 | Alarm | Sound and ACK verified | PASS |
| W04-03A-T08 | Stop | Playback stopped and rc=0 | PASS |
| W04-03A-T09 | Disconnect | Successful | PASS |

##### Actual Connection Status

```text
status=open
ready=true
transport=serial
message=USB serial open.
```

##### Actual BoardInfo

```text
hw=ws28p
fw=robotos-fw/0.3.3
mac=[redacted]
caps=0x3c
```

MAC Address ถูกปิดบังไว้
เพื่อไม่เผยแพร่รหัสประจำอุปกรณ์

##### Actual Command Results

| Command | Preset ID | ACK Result | Physical Output | Evidence |
|---|---:|---|---|---|
| Beep | 2 | Reported rc=0 | Sound observed | Experimenter report |
| Chime | 0 | Reported rc=0 | Sound observed | Experimenter report |
| Bird | 4 | Reported rc=0 | Sound observed | Experimenter report |
| Alarm | 1 | Reported rc=0 | Sound observed | Experimenter report |
| Stop | 255 | rc=0 | Playback stopped | Screen evidence and report |

ข้อความ ACK ที่บันทึกได้โดยตรง
จากหน้าจอ Application คือ

```text
stop rc=0
```

ผล ACK ของคำสั่งอื่น
ได้รับการยืนยันจากผู้ทดลอง

แต่ไม่ได้บันทึกข้อความ ACK
ของแต่ละคำสั่งแยกไว้

##### Command and Physical Output

```mermaid
sequenceDiagram
    actor U as User
    participant A as Web Application
    participant B as WS28P Firmware
    participant S as Speaker

    U->>A: Select sound preset
    A->>B: SfxCmd 0x84
    B-->>A: CmdAck 0x27
    B->>S: Play sound
    S-->>U: Audible output

    U->>A: Press Stop
    A->>B: Stop command
    B-->>A: rc=0
    B->>S: Stop playback
```

แผนภาพแสดงหลักการทำงาน
ตาม Source Code และผลการทดลอง

ไม่ได้เป็นผลการบันทึก Packet Capture

##### Test Summary

| Result | Number |
|---|---:|
| Total Tests | 9 |
| Passed | 9 |
| Failed | 0 |
| Pending | 0 |
| Reported Pass Rate | 100% |

**Workshop 03A: PASS (9/9)**

**Physical Speaker Control: Reported PASS**

**Stop Command ACK: rc=0**

**Full Individual Command Log: Not recorded**



#### 4.11.10 Workshop 03B: SFX Volume and Loops

Original example: ex16-sfx-volume

ศึกษาการกำหนด Parameter
ที่ส่งไปพร้อมกับคำสั่ง Play

| Parameter | Purpose |
|---|---|
| preset | Sound selection |
| volume | Requested volume |
| loops | Requested repeat count |

Volume และ Loops ใน ex16
ถูกอ่านจาก User Interface
เมื่อผู้ใช้กดปุ่ม Play

การเปลี่ยน Slider เพียงอย่างเดียว
ไม่ได้ส่งคำสั่งปรับเสียงแบบ Live

##### Parameter Control Architecture

```mermaid
flowchart TD
    A["Volume Slider"]
    B["Loops Slider"]

    A --> C["Requested Parameters"]
    B --> C

    C --> D["Play Button"]
    D --> E["SfxCmd Encoder"]
    E --> F["BoardSession"]
    F --> G["Physical Speaker"]
    F --> H["Command ACK"]
```

#### 4.11.11 Volume and Loop Experimental Procedure

| Experiment | Preset | Volume | Loops |
|---|---|---:|---:|
| A | Beep | 10 | 1 |
| B | Beep | 25 | 1 |
| C | Beep | 40 | 1 |
| D | Chime | 20 | 1 |
| E | Chime | 20 | 3 |

เปรียบเทียบระดับเสียง
และจำนวนรอบที่สังเกตได้จริง

ตรวจสอบค่า Volume และ Loops
ที่แสดงร่วมกับผล ACK

จากนั้นทดลองเปลี่ยน Slider
ระหว่างที่เสียงกำลังเล่น

ตรวจสอบความแตกต่างระหว่าง
Play-time Parameter และ Live Parameter

#### 4.11.12 Actual Volume and Loop Results

ดำเนินการทดลอง ex16-sfx-volume
เพื่อศึกษาการกำหนด Parameter
สำหรับควบคุมการเล่นเสียง

ใช้บอร์ด WS28P และ Firmware เดิม
โดยไม่ได้ Flash Firmware ใหม่

##### Functional Verification

| Test ID | Verification | Actual Result | Status |
|---|---|---|---|
| W04-03B-T01 | Application opened | ex16 displayed | PASS |
| W04-03B-T02 | Physical serial connection | Connected | PASS |
| W04-03B-T03 | Volume command | Requested value and successful ACK | PASS |
| W04-03B-T04 | Physical volume response | Loudness changes | PASS |
| W04-03B-T05 | Loops command | Requested value and successful ACK | PASS |
| W04-03B-T06 | Physical repeat response | Repeat behavior verified | PASS |
| W04-03B-T07 | Play-time parameter | Applied when Play is triggered | PASS |
| W04-03B-T08 | Stop | Successful | PASS |
| W04-03B-T09 | Disconnect | Successful | PASS |

ผลการทดลองผ่านตามการยืนยัน
ของผู้ทดลองครบทั้ง 9 รายการ

##### Actual Application State

ข้อมูลจากหน้าจอขณะทดลอง

| Parameter | Actual Value |
|---|---|
| Application | ex16-sfx-volume |
| Development URL | localhost:5174/ex16-sfx-volume/ |
| Hardware | ws28p |
| Firmware | robotos-fw/0.3.3 |
| Session status | open |
| Ready | true |
| Transport | serial |
| Volume slider | 3 |
| Loops slider | 1 |
| Message type | 0x84 |

ค่า Volume 3 และ Loops 1
เป็นค่าที่ปรากฏบน User Interface

ไม่ใช่ค่าที่อ่านกลับจาก Firmware
และไม่ได้ใช้ยืนยันผลการวัดความดัง

##### Planned Parameter Measurements

| Experiment | Planned Volume | Planned Loops | Individual ACK Log | Numerical Measurement |
|---|---:|---:|---|---|
| A | 10 | 1 | Not recorded | Not measured |
| B | 25 | 1 | Not recorded | Not measured |
| C | 40 | 1 | Not recorded | Not measured |
| D | 20 | 1 | Not recorded | Not measured |
| E | 20 | 3 | Not recorded | Not measured |

ตารางแสดงค่าตามแผนการทดลองเดิม

ผู้ทดลองยืนยันการเปลี่ยนแปลง
ของความดังและจำนวนรอบการเล่น

แต่ไม่ได้บันทึกผลแยกตามแต่ละค่า

จึงไม่สามารถระบุความสัมพันธ์เชิงปริมาณ
ระหว่าง Volume กับระดับความดังจริงได้

##### Requested Parameters and Command ACK

| Information | Source | Interpretation |
|---|---|---|
| Volume | Application slider | Requested volume |
| Loops | Application slider | Requested repeat count |
| Preset | Application button | Requested sound |
| rc | Firmware CmdAck | Command result |
| Audible output | Physical speaker | Observed physical behavior |

ค่า Volume และ Loops
ที่แสดงร่วมกับข้อความ ACK
เป็นค่าที่ Application ส่งออกไป

ส่วน Return Code เป็นผลตอบกลับ
ที่ได้รับจาก Firmware

ข้อความ ACK ไม่ใช่การอ่านค่าระดับเสียง
และจำนวนรอบที่กำลังใช้งานกลับมาโดยตรง

##### Play-time Parameter Behavior

```mermaid
flowchart TD
    A["Change Volume or Loops"]
    A --> B["Requested Parameters"]

    B --> C{"Press Play?"}
    C -->|No| D["No new play command"]
    C -->|Yes| E["Encode SfxCmd"]

    E --> F["Send command 0x84"]
    F --> G["WS28P Firmware"]
    G --> H["Physical Speaker"]
    G --> I["CmdAck 0x27"]
```

ผลการทดลองตามรายงานของผู้ทดลอง
ยืนยันว่า Parameter ใน ex16
ถูกนำไปใช้เมื่อส่งคำสั่ง Play

การปรับ Slider เพียงอย่างเดียว
ไม่ใช่การปรับ DSP แบบ Live

##### Test Summary

| Result | Number |
|---|---:|
| Total Tests | 9 |
| Passed | 9 |
| Failed | 0 |
| Pending | 0 |
| Reported Pass Rate | 100% |

**Workshop 03B: PASS (9/9)**

**Volume Control: Reported PASS**

**Loop Control: Reported PASS**

**Play-time Parameter Behavior: Reported PASS**

**Individual ACK Logs: Not recorded**

#### 4.11.13 Discussion

Workshop 03 แสดงการเปลี่ยนจาก
การรับข้อมูล Telemetry
ไปเป็นการควบคุม Actuator จริง

Application ส่งคำสั่งไปยัง Firmware
และได้รับผลตอบกลับผ่าน CmdAck

ผู้ทดลองสามารถสังเกตเสียง
ที่เกิดจาก Speaker จริงได้

##### Monitoring and Control Comparison

| Parameter | Workshop 02 | Workshop 03 |
|---|---|---|
| Main purpose | Monitoring | Control |
| Hardware | Battery and IMU | Speaker |
| Data direction | Board to Host | Host to Board |
| Message | Telemetry | SfxCmd |
| Feedback | Sensor values | CmdAck and physical sound |
| Application behavior | Subscribe and display | Send command and inspect result |

```mermaid
flowchart LR
    subgraph M["Monitoring"]
        A["Physical sensor"]
        A --> B["Telemetry"]
        B --> C["Digital application"]
    end

    subgraph C1["Control"]
        D["Digital application"]
        D --> E["Device command"]
        E --> F["Physical actuator"]
        F --> G["Observed behavior"]
        E --> H["Command ACK"]
    end
```

##### Levels of Command Verification

| Level | Verification | Workshop 03 |
|---|---|---|
| 1 | Requested parameter | Verified |
| 2 | Command acknowledgement | Verified |
| 3 | Physical actuator response | Reported verified |
| 4 | Device state readback | Not verified |
| 5 | Persistence after reboot | Not tested |

การได้รับ rc=0
แสดงว่า Firmware รายงานผลสำเร็จ

แต่ไม่สามารถใช้แทนการวัด
ระดับเสียงหรือสถานะของ Actuator
ได้ในทุกกรณี

การทดลองนี้จึงใช้ผล ACK
ร่วมกับการสังเกตพฤติกรรมทางกายภาพ

##### Play-time and Live Parameters

Workshop 03 ใช้ SfxCmd 0x84
เพื่อเริ่มและหยุดการเล่นเสียง

รวมถึงกำหนด Volume และ Loops
สำหรับคำสั่ง Play

การปรับ Parameter ขณะกำลังเล่น
โดยใช้ SfxParam 0x85
จะศึกษาใน Workshop 04

#### 4.11.14 Application to Digital Twin

ผลการทดลองสามารถนำไปใช้
เป็นพื้นฐานของการพัฒนาระบบควบคุม
Digital Twin แบบสองทิศทาง

```mermaid
flowchart LR
    A["Digital Control Interface"]
    A --> B["Requested Parameter"]
    B --> C["Command Encoder"]
    C --> D["Physical Device"]

    D --> E["Command ACK"]
    E --> F["Command Result"]
    F --> A

    D --> G["Physical Output"]
    G -.-> H["Physical Measurement"]
    H -.-> I["Device State Verification"]
    I -.-> A
```

เส้นทึบแสดงแนวทางการควบคุม
และรับผลตอบกลับที่ศึกษาแล้ว

เส้นประแสดงการวัด Physical Output
และ Device State Readback
ที่ยังต้องพัฒนาเพิ่มเติม

การออกแบบ Digital Twin
ควรแยกข้อมูลต่อไปนี้ออกจากกัน

| State | Meaning |
|---|---|
| Requested state | ค่าที่ผู้ใช้ต้องการ |
| Command result | ผลตอบกลับของคำสั่ง |
| Observed physical state | พฤติกรรมที่ตรวจพบจริง |
| Persisted state | ค่าที่อุปกรณ์เก็บรักษาข้าม Reboot |

การได้รับ ACK สำเร็จ
ไม่ควรทำให้ Application
สมมติว่า Physical State
และ Persisted State ตรงกันทั้งหมด

#### 4.11.15 Limitations

| Verification | Status |
|---|---|
| Speaker play and stop | Reported PASS |
| Volume adjustment | Reported PASS |
| Loop adjustment | Reported PASS |
| Individual command logs | Not recorded |
| Stop ACK screen evidence | Available |
| Sound pressure level in dB SPL | Not measured |
| Audio frequency | Not measured |
| Command latency | Not measured |
| Exact repeat timing | Not measured |
| Device parameter readback | Not verified |
| Live SFX parameters | Not tested |
| Parameter persistence | Not tested |
| Web Bluetooth control | Not tested |
| Firmware flashing | Not performed |

ผลการทดลองเป็นการตรวจสอบ
Functional Behavior

ไม่ได้เป็นการประเมินความแม่นยำ
ด้านเสียงหรือประสิทธิภาพ
ของระบบควบคุมในเชิงปริมาณ

#### 4.11.16 Laboratory Conclusion

Workshop 03 มุ่งเน้นการควบคุม
Speaker บนบอร์ด Waveshare WS28P

ใช้ Source Code ต้นฉบับผู้สอน
จาก ex15-sfx-play
และ ex16-sfx-volume

##### Overall Results

| Activity | Total Tests | Passed | Result |
|---|---:|---:|---|
| Workshop 03A SFX Play | 9 | 9 | PASS |
| Workshop 03B Volume and Loops | 9 | 9 | PASS |
| Total | 18 | 18 | PASS |

```mermaid
xychart-beta
    title "Workshop 03 Functional Verification"
    x-axis ["SFX Play", "Volume and Loops"]
    y-axis "Passed tests" 0 --> 9
    bar [9, 9]
```

ผลการทดลองยืนยันว่า
Application สามารถส่งคำสั่งควบคุมเสียง
ไปยังบอร์ดจริงได้

Firmware สามารถตอบกลับ
ผลการประมวลผลคำสั่ง

และผู้ทดลองยืนยันการตอบสนอง
ของ Speaker ทั้งการเล่นและหยุดเสียง
การเปลี่ยนความดัง และจำนวนรอบ

ผลการทดลองผ่านครบ 18 รายการ
ตามรายงานของผู้ทดลอง

**Workshop 03A: PASS (9/9)**

**Workshop 03B: PASS (9/9)**

**Workshop 03 Overall: PASS (18/18)**

**Physical Speaker Control: Verified by experimenter**

**Firmware: robotos-fw/0.3.3**

**Firmware Flashing: NOT PERFORMED**

**Live Parameters: Next experiment**

**Persisted Parameters: NOT VERIFIED**

**Next Workshop: Live SFX and Persisted Parameters**

---
### 4.12 Workshop 04: Live and Persisted Parameters

#### 4.12.1 Introduction

Workshop 04 ศึกษาการกำหนด Parameter
สำหรับควบคุมฮาร์ดแวร์จริง

ต่อเนื่องจาก Workshop 03
ซึ่งสามารถควบคุมการเล่นเสียง
Volume และ Loops ได้สำเร็จ

กิจกรรมครั้งนี้แบ่งเป็นสองส่วน

| Activity | Topic | Approach |
|---|---|---|
| Workshop 04A | Live Parameters | ex17-sfx-params |
| Workshop 04B | Persisted Parameters | Source inspection and persistence verification |

การแบ่งกิจกรรมดังกล่าว
เป็นการจัดแผนทดลองเพิ่มเติม
ตาม Draft Outline ของ ND02 Week 04

#### 4.12.2 Learning Objectives

- เข้าใจ Play-time Parameters
- เข้าใจ Live Parameters
- เข้าใจ Persisted Parameters
- สามารถควบคุม Master Volume ระหว่างทำงาน
- เข้าใจ Echo Mix และ Release Time
- เข้าใจการควบคุมอัตราการส่งคำสั่ง
- สามารถแยก Last send ออกจาก Command ACK
- เข้าใจ Non-Volatile Storage
- สามารถออกแบบการตรวจสอบค่าข้าม Reboot

#### 4.12.3 Original Source Code

Application repository: hardware-interface-workshop

Commit: cfd2302

Firmware reference repository: firmware-esp32-s3-workshop

Commit: c701f3f

Original sources:

- [ex17 SFX Parameters](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/web-app/ex17-sfx-params)
- [ex17 main.ts](https://github.com/drsanti/hardware-interface-workshop/blob/cfd2302/web-app/ex17-sfx-params/main.ts)
- [SFX Wire Codec](https://github.com/drsanti/hardware-interface-workshop/blob/cfd2302/web-app/sdk/wire/sfx.ts)
- [Firmware Protocol](https://github.com/drsanti/firmware-esp32-s3-workshop/blob/c701f3f/protocol.h)
- [Firmware BSP Interface](https://github.com/drsanti/firmware-esp32-s3-workshop/blob/c701f3f/bsp.h)

#### 4.12.4 Development Environment

| Parameter | Configuration |
|---|---|
| Application | Vanilla TypeScript web-app |
| Vite+ | 1.4.0 |
| TypeScript | 7.0.2 |
| protobufjs | 8.8.1 |
| Board | Waveshare WS28P |
| Firmware | robotos-fw/0.3.3 |
| Physical Port | COM10 |
| Development Port | 5174 |
| Transport | USB Serial |
| Firmware flashing | Not performed |

ใช้เครื่องมือและ Dependency เดิม
จาก Workshop ก่อนหน้า

#### 4.12.5 Parameter Classification

| Parameter Type | Description | Example |
|---|---|---|
| Play-time | Applied when starting playback | ex16 volume and loops |
| Live | Applied during runtime | ex17 master, echo and release |
| Persisted | Restored after reboot | Persistent device settings |

```mermaid
flowchart TD
    A["Parameter Control"]
    A --> B["Play-time"]
    A --> C["Live"]
    A --> D["Persisted"]

    B --> E["Apply with command"]
    C --> F["Apply during runtime"]
    D --> G["Store in non-volatile memory"]
    G --> H["Restore after reboot"]
```

Live Parameter Control
ไม่ได้หมายความว่า Parameter
ถูกบันทึกลงหน่วยความจำถาวรแล้ว

#### 4.12.6 Workshop 04A: Live SFX Parameters

Original example: ex17-sfx-params

กิจกรรมนี้ศึกษาการปรับ Parameter
ของระบบ DSP ขณะเล่นเสียง

| Parameter | Minimum | Maximum | Step | Initial |
|---|---:|---:|---:|---:|
| Master volume (%) | 1 | 100 | 1 | 20 |
| Echo mix (%) | 0 | 100 | 1 | 25 |
| Release time (ms) | 20 | 800 | 10 | 120 |

ค่าในตารางอ่านจาก index.html ต้นฉบับ

ยังไม่ใช่ค่าที่วัดจาก Firmware

#### 4.12.7 Communication Architecture

```mermaid
flowchart LR
    A["Start or Stop"]
    B["Live sliders"]

    A --> C["SfxCmd 0x84"]
    B --> D["SfxParam 0x85"]

    C --> E["writeAcked"]
    D --> F["writeFrame"]

    E --> G["BoardSession"]
    F --> G

    G --> H["WS28P Firmware"]
    H --> I["Speaker"]

    H --> J["CmdAck for start and stop"]
    J --> G
```

| Method | Purpose | Wait for ACK |
|---|---|---|
| writeAcked | Start and stop playback | Yes |
| writeFrame | Live DSP parameter | No |

ข้อความ Last send ของ Live Parameter
เป็นหลักฐานการส่งค่าจาก Application

ไม่ใช่ Parameter Readback
หรือ Command ACK จาก Firmware

#### 4.12.8 DSP Parameter Mapping

| Parameter | Stage | Field | Encoded Value |
|---|---:|---:|---|
| Master | 0xFF | 0 | Volume percentage |
| Echo | 5 | 1 | Mix ratio |
| Release | 4 | 3 | Time in ms |

Master Volume ใช้ควบคุม
ระดับเสียงรวมของระบบ

Echo Mix แสดงสัดส่วน
ของ Delay Effect

Release Time ควบคุมช่วงลดระดับเสียง
ตาม ADSR Envelope

การแปลง Echo Percentage เป็น Mix

$$
Mix=\frac{EchoPercentage}{100}
$$

#### 4.12.9 Live Update Rate Control

Source Code ใช้ค่า LIVE_MS เท่ากับ 80 ms
สำหรับจำกัดอัตราการส่ง Live Parameter

ระบบจะรวม Input Events
ที่เกิดขึ้นระหว่าง Timer Window

แล้วส่งค่าล่าสุดเมื่อ Timer ทำงาน

```mermaid
flowchart TD
    A["Slider event"]
    A --> B["Latest input"]
    B --> C{"Timer active?"}

    C -->|Yes| D["Keep latest input"]
    C -->|No| E["Start 80 ms timer"]

    D --> F["Timer expires"]
    E --> F
    F --> G["Send latest SfxParam"]
```

อัตราการส่งโดยประมาณทางทฤษฎี

$$
f=\frac{1000}{80}=12.5\ Hz
$$

ไม่ได้วัด Actual Frame Rate
ในการศึกษาจาก Source Code

#### 4.12.10 Experimental Procedure

1. หยุดเสียงและ Disconnect จาก ex16
2. เปิด ex17-sfx-params
3. เชื่อมต่อ USB Serial COM10
4. ตรวจสอบ ready=true
5. กำหนด Master Volume ระดับต่ำ
6. ทดลอง Start Alarm
7. ตรวจสอบ Command ACK
8. ปรับ Master ขณะเล่นเสียง
9. ปรับ Echo Mix ทีละค่า
10. ทดลอง Start Ambulance
11. ปรับ Release Time
12. สังเกต Last send และ Physical Output
13. ทดลองปรับ Slider ต่อเนื่อง
14. กด Stop
15. ตรวจสอบ ACK
16. Disconnect

ไม่มีการแก้ไข Source Code
หรือ Flash Firmware ใหม่

#### 4.12.11 Actual Live Parameter Results

ดำเนินการทดลอง Live SFX Parameters
ด้วย Source Code ต้นฉบับ ex17-sfx-params
จาก hardware-interface-workshop
Commit cfd2302

ใช้บอร์ด Waveshare WS28P
Firmware robotos-fw/0.3.3
ผ่าน USB Serial

##### Actual Connection Record

| Parameter | Actual Result |
|---|---|
| Hardware | ws28p |
| Firmware | robotos-fw/0.3.3 |
| Session status | open |
| Ready | true |
| Transport | serial |
| Development URL | localhost:5174/ex17-sfx-params/ |

##### Actual Start Command

```text
start alarm preset=1 vol=5 rc=0
```

ผลตอบกลับยืนยันว่า Firmware
รายงานผลสำเร็จของคำสั่ง Start Alarm

ผู้ทดลองยืนยันว่า Speaker
สามารถเล่นเสียงได้จริง

##### Actual Hardware Test Results

| Test ID | Verification | Result |
|---|---|---|
| W04-04A-T01 | Application opened | PASS |
| W04-04A-T02 | Physical board connection | PASS |
| W04-04A-T03 | Start Alarm and ACK | PASS |
| W04-04A-T04 | Live master frame sent | PASS |
| W04-04A-T05 | Physical volume response | PASS |
| W04-04A-T06 | Live echo frame sent | PASS |
| W04-04A-T07 | Physical echo response | PASS |
| W04-04A-T08 | Start Ambulance and ACK | PASS |
| W04-04A-T09 | Live release frame sent | PASS |
| W04-04A-T10 | Physical release response | PASS |
| W04-04A-T11 | Continuous slider control | PASS |
| W04-04A-T12 | Stop and disconnect | PASS |

##### Actual Physical Response

| Parameter | Observed Behavior | Result |
|---|---|---|
| Master Volume | Loudness changed during playback | PASS |
| Echo Mix | Audible effect changed | PASS |
| Release Time | Sound behavior changed | PASS |
| Start Alarm | Physical sound confirmed | PASS |
| Start Ambulance | Physical sound confirmed | PASS |
| Stop | Playback stopped | PASS |

ผลการทดลองได้รับการยืนยัน
จากผู้ทดลองครบทุกกรณี

ไม่ได้บันทึกค่าตัวเลข
และ Last send ของแต่ละรอบไว้โดยละเอียด

##### Command Evidence

| Evidence | Result |
|---|---|
| Start Alarm ACK | rc=0 observed |
| Requested initial Master | 5% |
| Initial Echo slider | 25% |
| Initial Release slider | 120 ms |
| Detailed live command logs | Not recorded |
| Physical live parameter response | Confirmed by experimenter |
| Start and Stop ACK | Confirmed by experimenter |

##### Live Parameter Architecture

```mermaid
flowchart LR
    A["User adjusts slider"]
    A --> B["Parameter encoding"]
    B --> C["SfxParam 0x85"]
    C --> D["WS28P Firmware"]
    D --> E["Runtime DSP"]
    E --> F["Physical Speaker"]

    C --> G["Last send"]
```

การปรับ Live Parameter
ใช้ writeFrame สำหรับส่งข้อมูล

ข้อความ Last send
ไม่ได้เป็น Command ACK
หรือ Parameter Readback

การยืนยันการทำงานจึงอาศัย
การสังเกต Physical Output เพิ่มเติม

##### Hardware Test Summary

| Result | Number |
|---|---:|
| Total tests | 12 |
| Passed | 12 |
| Failed | 0 |
| Pending | 0 |
| Reported pass rate | 100% |

```mermaid
xychart-beta
    title "Workshop 04A Hardware Verification"
    x-axis ["PASS", "FAIL", "Pending"]
    y-axis "Number of tests" 0 --> 12
    bar [12, 0, 0]
```

##### Workshop 04A Hardware Conclusion

สามารถควบคุม Speaker
และปรับ Master Volume, Echo Mix
และ Release Time ระหว่างเล่นเสียงได้

ผลการทดลองผ่านครบทั้ง 12 รายการ
ตามการยืนยันของผู้ทดลอง

ยังไม่ได้วัดความดัง
ระยะเวลา Release จริง
หรือความถี่การส่ง Frame

ผลดังกล่าวยืนยัน Live Parameter Control
แต่ไม่ได้ยืนยัน NVS Persistence

**Live SFX Hardware Verification: PASS (12/12)**

**Physical Speaker Response: CONFIRMED**

**Parameter Persistence: NOT VERIFIED**

**Firmware Flashing: NOT PERFORMED**


##### 4.12.11.1 Offline UI Verification

เนื่องจากไม่มีบอร์ด Waveshare WS28P
สำหรับดำเนินการทดลองในช่วงเวลานี้

จึงทดลองการทำงานของ Application
ในสถานะที่ยังไม่ได้เชื่อมต่อฮาร์ดแวร์

ใช้ Source Code ต้นฉบับผู้สอน
จาก ex17-sfx-params
Commit cfd2302

โดยไม่แก้ไข Source Code
ไม่ติดตั้งเครื่องมือซ้ำ
และไม่ Flash Firmware

###### Learning Objectives

- ตรวจสอบการทำงานของ Application เมื่อไม่มีบอร์ด
- เข้าใจ Connection State
- เข้าใจเงื่อนไขการเปิดใช้งาน Control
- ตรวจสอบ UI Guard
- ตรวจสอบการยกเลิก Device Picker
- แยกค่าเริ่มต้นของ Application ออกจาก Device State

###### Development Environment

| Parameter | Configuration |
|---|---|
| Operating System | Windows |
| Browser | Google Chrome |
| Application | ex17-sfx-params |
| Repository Commit | cfd2302 |
| Development Server | Vite+ |
| Physical board | Not available |
| Physical connection | Not established |
| Firmware flashing | Not performed |

###### Control Enablement Logic

Source Code ใช้สถานะ ready
และ busy เป็นเงื่อนไข
ในการเปิดใช้งาน SFX Controls

| Ready | Busy | Controls Enabled |
|---|---|---|
| false | false | false |
| false | true | false |
| true | false | true |
| true | true | false |

```mermaid
flowchart TD
    A["Application session"]
    A --> B{"Board ready?"}
    B -->|No| C["Disable controls"]
    B -->|Yes| D{"Command busy?"}
    D -->|Yes| C
    D -->|No| E["Enable controls"]
```

###### Actual Offline Test Results

| Test ID | Verification | Actual Result | Status |
|---|---|---|---|
| OFF-T01 | Application startup | Page displayed | PASS |
| OFF-T02 | Session status | idle | PASS |
| OFF-T03 | Session ready | false | PASS |
| OFF-T04 | Start Alarm | Disabled | PASS |
| OFF-T05 | Start Ambulance | Disabled | PASS |
| OFF-T06 | Stop | Not confirmed | Pending |
| OFF-T07 | Master Slider | Disabled | PASS |
| OFF-T08 | Echo Slider | Disabled | PASS |
| OFF-T09 | Release Slider | Disabled | PASS |
| OFF-T10 | Browser Console | No unexpected error reported | PASS |
| OFF-T11 | Disconnect button | Disabled | PASS |
| OFF-T12 | BoardInfo and Last send | No device data | PASS |
| OFF-T13 | Initial slider values | 20, 25%, 120 ms | PASS |
| OFF-T14 | USB picker cancellation | Returned to idle | PASS |
| OFF-T15 | Refresh | Initial state restored | PASS |
| OFF-T16 | Browser capabilities | Available | PASS |

###### Test Summary

| Result | Number |
|---|---:|
| Total test cases | 16 |
| Passed | 15 |
| Failed | 0 |
| Pending | 1 |
| Overall reported pass rate | 93.75% |

```mermaid
xychart-beta
    title "Workshop 04 Offline Verification"
    x-axis ["PASS", "Pending", "FAIL"]
    y-axis "Number of tests" 0 --> 16
    bar [15, 1, 0]
```

###### Reported Initial State

| Property | Experimenter Report |
|---|---|
| status | idle |
| ready | false |
| BoardInfo | No device data |
| Last send | No command result |
| Master | 20 |
| Echo | 25% |
| Release | 120 ms |

ข้อมูลในตารางสรุปจากผลยืนยัน
ของผู้ทดลองในรายการทดสอบ

ไม่ได้บันทึก Raw Session Log
หรือ DOM Inspection Output ไว้

###### Device Picker Cancellation

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> picking: Open USB picker
    picking --> idle: Cancel
```

ผู้ทดลองยืนยันว่า
เมื่อยกเลิกการเลือกอุปกรณ์
Application สามารถกลับสู่สถานะ idle ได้

ไม่ได้เปิด Serial Port
ของอุปกรณ์อื่นเพื่อทดแทนบอร์ด

###### Initial Values and Persistence

| Parameter | Initial UI Value |
|---|---:|
| Master | 20 |
| Echo | 25% |
| Release | 120 ms |

ค่าที่แสดงเป็นค่าเริ่มต้น
จาก Application Source Code

การ Refresh หน้าเว็บแล้วได้ค่าเดิม
ไม่ใช่หลักฐานของการบันทึกค่า
ลงหน่วยความจำถาวรของ Firmware

###### Pending Verification

| Test ID | Verification | Status |
|---|---|---|
| OFF-T06 | Stop button disabled | Pending |

จากการตรวจสอบ ui.ts
พบว่าปุ่ม Stop ใช้เงื่อนไข
การเปิดใช้งานเดียวกับปุ่ม Start

อย่างไรก็ตาม ยังไม่ได้ยืนยัน
ผลการตรวจสอบปุ่ม Stop ใน Browser จริง

สามารถตรวจสอบเพิ่มเติมด้วย

```javascript
document.getElementById("sfx-stop")?.disabled
```

Expected result: true

###### Evidence Limitations

| Evidence | Status |
|---|---|
| Functional test checklist | Available |
| Raw Session Log | Not recorded |
| DOM Inspection Output | Not recorded |
| Browser Console Log | Not recorded |
| Physical board | Not available |
| Physical sound response | Not tested |
| Live command ACK | Not tested |
| Firmware persistence | Not tested |

###### Offline Laboratory Conclusion

Application สามารถเปิดใช้งานได้
แม้ไม่มีบอร์ดเชื่อมต่อ

ระบบแสดงสถานะ idle
และ ready=false ตามที่คาดหวัง

ส่วนควบคุมที่ได้รับการตรวจสอบ
ถูกปิดการใช้งานเมื่ออุปกรณ์ไม่พร้อม

ผลการทดลองผ่าน 15 จาก 16 รายการ
เหลือการตรวจสอบปุ่ม Stop หนึ่งรายการ

**Offline UI Verification: PARTIAL PASS (15/16)**

**Reported Pass Rate: 93.75%**

**Confirmed Failures: 0**

**Hardware Verification: NOT TESTED**

**Firmware Flashing: NOT PERFORMED**

###### Supplementary Offline Verification

ดำเนินการตรวจสอบเพิ่มเติม
สำหรับรายการ OFF-T06
ซึ่งยังไม่ได้ยืนยันในรอบก่อนหน้า

| Test ID | Previous Result | Follow-up Result |
|---|---|---|
| OFF-T06 Stop button disabled | Pending | PASS |

ผู้ทดลองยืนยันว่าปุ่ม Stop
ถูกปิดการใช้งานก่อนเชื่อมต่อบอร์ด

###### Updated Offline Test Summary

| Result | Number |
|---|---:|
| Total tests | 16 |
| Passed | 16 |
| Failed | 0 |
| Pending | 0 |
| Reported pass rate | 100% |

###### Combined Workshop 04A Results

| Activity | Total | Passed | Result |
|---|---:|---:|---|
| Offline UI | 16 | 16 | PASS |
| Live DSP Hardware | 12 | 12 | PASS |
| Total | 28 | 28 | PASS |

```mermaid
xychart-beta
    title "Workshop 04A Combined Verification"
    x-axis ["Offline UI", "Hardware"]
    y-axis "Passed tests" 0 --> 16
    bar [16, 12]
```

**Offline UI Verification: PASS (16/16)**

**Live DSP Hardware Verification: PASS (12/12)**

**Workshop 04A: PASS (28/28)**

---

#### 4.12.12 Workshop 04B: Persisted Parameters

เอกสาร ND02 Week 04
กำหนดให้ศึกษาการจัดเก็บค่า
Volume และ Backlight ข้ามการ Reboot

จากการตรวจสอบ Firmware Header
พบ Interface ที่เกี่ยวข้องกับ Parameter

| Interface | Purpose |
|---|---|
| ParamCmd 0x8A | Parameter get, set and list |
| ParamEvent 0x29 | Parameter reply and event |
| RebootCmd 0x8C | Soft reset |
| bsp_param_get | Read stored parameter |
| bsp_param_set | Store parameter |

พบการประกาศ NVS-backed Parameter API

อย่างไรก็ตาม ยังไม่ยืนยัน
ชื่อ Parameter และ Implementation
ที่ใช้ใน Firmware บนบอร์ดจริง

#### 4.12.13 Source Verification Results

ดำเนินการศึกษา Source Code ต้นฉบับ
จาก GitHub Repository ของผู้สอน

| Repository | Commit |
|---|---|
| hardware-interface-workshop | cfd2302 |
| firmware-esp32-s3-workshop | c701f3f |

##### Original Source References

- [ex17 main.ts](https://github.com/drsanti/hardware-interface-workshop/blob/cfd2302/web-app/ex17-sfx-params/main.ts)
- [ex17 ui.ts](https://github.com/drsanti/hardware-interface-workshop/blob/cfd2302/web-app/ex17-sfx-params/ui.ts)
- [Firmware protocol.h](https://github.com/drsanti/firmware-esp32-s3-workshop/blob/c701f3f/protocol.h)
- [Firmware bsp.h](https://github.com/drsanti/firmware-esp32-s3-workshop/blob/c701f3f/bsp.h)
- [ESP-IDF Parameter Implementation](https://github.com/drsanti/firmware-esp32-s3-workshop/blob/c701f3f/ports/esp_idf.c)

##### Source Discovery Results

| Evidence ID | Verification | Result |
|---|---|---|
| SRC-T01 | ex17 live parameter control | Verified from source |
| SRC-T02 | SfxParam encoder usage | Verified from source |
| SRC-T03 | ParamCmd declaration | Found |
| SRC-T04 | ParamEvent declaration | Found |
| SRC-T05 | bsp_param_get declaration | Found |
| SRC-T06 | bsp_param_set declaration | Found |
| SRC-T07 | NVS implementation | Found |
| SRC-T08 | NVS namespace | rbparam |
| SRC-T09 | NVS read operation | Found |
| SRC-T10 | NVS write operation | Found |
| SRC-T11 | NVS commit operation | Found |
| SRC-T12 | Volume persistence key | Not established |
| SRC-T13 | Backlight persistence key | Not established |
| SRC-T14 | Startup restoration | Not established |
| SRC-T15 | Host-side parameter codec | Pending discovery |
| SRC-T16 | ex17 persistence linkage | Not established |

##### Firmware Protocol

| Message | Message ID | Purpose |
|---|---|---|
| ParamCmd | 0x8A | Get, set and list parameters |
| ParamEvent | 0x29 | Parameter reply and events |
| RebootCmd | 0x8C | Soft reset |
| SfxParam | 0x85 | Runtime DSP parameter adjustment |

การประกาศ Message Type
ไม่ได้ยืนยันว่าทุกคำสั่งสามารถใช้งานได้
กับ Firmware ที่ติดตั้งอยู่บนบอร์ดจริง

##### NVS Implementation

พบระบบ Generic Parameter Store
ภายใน ports/esp_idf.c

| Function | Responsibility |
|---|---|
| param_nvs_ready | Prepare NVS |
| bsp_param_get | Retrieve stored string |
| bsp_param_set | Store string value |
| nvs_open | Open namespace |
| nvs_get_str | Read stored string |
| nvs_set_str | Set string value |
| nvs_commit | Commit changes |
| nvs_close | Close handle |

```mermaid
flowchart TD
    A["BSP parameter API"]
    A --> B["Read parameter"]
    A --> C["Write parameter"]

    B --> D["Open NVS read-only"]
    D --> E["Read stored value"]

    C --> F["Open NVS read-write"]
    F --> G["Set value"]
    G --> H["Commit changes"]
```

##### Header and Implementation Comparison

| Source | Documented Namespace |
|---|---|
| bsp.h comment | wifi |
| ports/esp_idf.c implementation | rbparam |

พบความแตกต่างระหว่าง Comment
ใน Header กับ Implementation

การอธิบาย Generic Parameter Store
จึงยึด Implementation ที่ตรวจสอบได้

##### Live and Persisted Parameter Comparison

| Parameter | Live Support in ex17 | Persistence Evidence |
|---|---|---|
| Master Volume | Source-level support | Not established |
| Echo Mix | Source-level support | Not established |
| Release Time | Source-level support | Not established |
| Backlight | Not controlled by ex17 | Not established |

```mermaid
flowchart LR
    A["ex17 SfxParam"]
    A --> B["Runtime DSP"]

    C["Generic BSP parameter API"]
    C --> D["NVS rbparam"]

    B -.-> E["Persistence linkage not established"]
    D -.-> F["Specific setting restore not established"]
```

##### Local Source Discovery Record

| Verification | Actual Result |
|---|---|
| Application git grep output | Not recorded |
| Firmware git grep output | Not recorded |
| Local source continuity check | Not recorded |
| Online source inspection | Completed for listed files |
| Physical parameter readback | Not tested |

ยังไม่ได้รับผลการค้นหา Source Code
จากเครื่องของผู้ทดลอง

จึงไม่สรุปว่าการตรวจสอบ
Local Repository เสร็จสมบูรณ์แล้ว

##### Source Verification Conclusion

Source Code ของผู้สอน
มี Generic NVS-backed Parameter Store

รองรับการอ่านและเขียน String
โดยใช้ NVS Commit ในเส้นทางการเขียน

อย่างไรก็ตาม ยังไม่พบหลักฐานเพียงพอ
ที่จะเชื่อมโยงการปรับ Master Volume
Echo และ Release จาก ex17
เข้ากับการจัดเก็บค่าถาวรโดยอัตโนมัติ

และยังไม่ได้ตรวจสอบ
Startup Restoration ของ Volume
และ Backlight โดยตรง

**Generic NVS Implementation: VERIFIED FROM SOURCE**

**Local Source Discovery: NOT RECORDED**

**Specific Volume Persistence: NOT ESTABLISHED**

**Specific Backlight Persistence: NOT ESTABLISHED**

**Persistence After Reboot: NOT TESTED**

##### Supplementary Local Source Discovery

ตรวจสอบ Source Code เพิ่มเติม
ด้วย git grep ภายใน Repository
ต้นฉบับของผู้สอน

พบหลักฐานจาก Local Source Code ดังนี้

| Source File | Finding |
|---|---|
| middleware/params.h | Parameter restore interface |
| ports/esp_idf.c | NVS-backed parameter storage |
| ports/boards/ws28p/pcm5101.c | Audio volume control |
| ports/boards/ws28p/st7789.c | LCD backlight control |
| demos/src/hooks/useRtc.ts | RTC synchronization |
| demos/src/pages/ex22-rtc-sync/README.md | RTC persistence documentation |

##### Parameter Middleware Operations

ตรวจสอบ Header เพิ่มเติม
จาก Repository ต้นฉบับ

Reference:

[Parameter Middleware Header](https://github.com/drsanti/firmware-esp32-s3-workshop/blob/c701f3f/include/firmware-esp32-s3-dev/middleware/params.h)

| Operation | ID |
|---|---:|
| RB_PARAM_OP_GET | 0 |
| RB_PARAM_OP_SET | 1 |
| RB_PARAM_OP_LIST | 2 |
| RB_PARAM_OP_SET_NVS | 3 |

พบ Interface สำหรับจัดเก็บค่า
แบบถาวรแยกจาก Runtime SET

และพบการประกาศ rb_param_restore()
สำหรับเรียกคืนค่าที่จัดเก็บ
ในระยะเริ่มต้นระบบ

ยังไม่ได้ยืนยัน Parameter Registry
ของ Firmware ที่ติดตั้งบนบอร์ด

##### WS28P Audio Volume Implementation

| Parameter | Source-level Finding |
|---|---|
| Audio DAC | PCM5101A |
| Volume method | Software gain |
| Control function | bsp_audio_volume |
| Volume range | 0-100 |
| Runtime state | s_vol |
| Direct NVS write in setter | Not found |

การคำนวณ Software Gain

$$
PCM_{out}=PCM_{in}\times\frac{Volume}{100}
$$

การเปลี่ยนค่า Volume
ใน Audio Driver ที่ตรวจสอบ
ไม่ได้เรียก NVS API โดยตรง

ยังต้องตรวจสอบ Middleware
ที่อาจจัดเก็บค่าดังกล่าวเพิ่มเติม

##### WS28P Display Backlight Implementation

| Parameter | Source-level Finding |
|---|---|
| Display driver | ST7789 |
| Backlight GPIO | GPIO5 |
| PWM frequency | 5000 Hz |
| PWM resolution | 8 bits |
| Initial brightness | 80% |
| Control function | lcd_backlight |
| Direct NVS write in setter | Not found |

PWM duty calculation:

$$
Duty=\left\lfloor\frac{Brightness\times255}{100}\right\rfloor
$$

Source Code ของ Display Driver
กำหนด Backlight เริ่มต้นเท่ากับ 80%

ยังไม่ได้ยืนยันว่ามีการเรียกคืน
ค่าความสว่างจาก NVS
ผ่าน Application ระดับสูงกว่า

##### Persistence Architecture

```mermaid
flowchart TD
    A["Parameter middleware"]
    A --> B["Runtime SET"]
    A --> C["SET_NVS"]

    B --> D["Runtime state"]
    C --> E["Non-volatile storage"]

    E --> F["Restore interface"]
    F --> D
```

##### Updated Evidence Status

| Verification | Result |
|---|---|
| Local application source discovery | Evidence received |
| Local firmware source discovery | Evidence received |
| Generic NVS implementation | Verified |
| Parameter middleware interface | Found |
| SET_NVS operation | Found |
| Boot-time restore declaration | Found |
| Volume driver implementation | Found |
| Backlight driver implementation | Found |
| Specific registered volume key | Not established |
| Specific registered backlight key | Not established |
| Installed firmware registry | Not verified |
| Actual NVS readback | Not tested |
| Actual persistence after reboot | Not tested |

##### Additional RTC Learning Opportunity

Original example: ex22-rtc-sync

Firmware documentation supports
hardware RTC retention on WS28P.

กิจกรรมนี้สามารถใช้ศึกษา
การตั้งเวลาและตรวจสอบ Clock State

แต่ไม่สามารถใช้แทนหลักฐาน
การจัดเก็บ Volume และ Backlight
ผ่าน NVS ได้

##### Source Verification Limitation

พบความแตกต่างของเลขบรรทัด
ระหว่าง Local Source Search
กับ Source Code ออนไลน์ที่ตรวจสอบ

Current local Git HEAD:
Pending supplementary verification.

Specific persistence linkage:
Not established.

Firmware flashing:
Not performed.


#### 4.12.14 Persistence Verification Procedure

```mermaid
flowchart TD
    A["Read original parameter"]
    A --> B["Set new value"]
    B --> C["Verify readback before reboot"]
    C --> D["Stop and disconnect"]
    D --> E["Power cycle"]
    E --> F["Read parameter again"]
    F --> G{"Value retained?"}
    G -->|Yes| H["Persistence verified"]
    G -->|No| I["Persistence not verified"]
```

ต้องไม่ส่งคำสั่ง Set ซ้ำ
ก่อนอ่านค่าหลัง Reboot

เนื่องจากจะไม่สามารถแยกได้ว่า
ค่าที่ปรากฏเป็นค่าที่จัดเก็บไว้เดิม
หรือค่าที่ Application เพิ่งส่งไปใหม่

#### 4.12.15 Actual Persistence Results

| Parameter | Baseline | Requested | Before Reboot | After Reboot | Result |
|---|---|---|---|---|---|
| Volume | Pending | Pending | Pending | Pending | Pending |
| Backlight | Pending | Pending | Pending | Pending | Pending |

ยังไม่ได้ดำเนินการทดลอง Persistence

รอการตรวจสอบ Parameter Interface
และ Source Code ที่เกี่ยวข้องเพิ่มเติม

##### 4.12.15.1 Supplementary RTC Synchronization and Retention

ดำเนินการทดลองตั้งเวลาและรักษาเวลา
ของ Hardware RTC บนบอร์ด Waveshare WS28P

ใช้ Source Code ต้นฉบับของผู้สอน
จาก hardware-interface-workshop
Commit cfd2302

Original example: ex22-rtc-sync

เนื่องจากยังไม่สามารถยืนยัน Parameter Registry
สำหรับ Volume และ Backlight ได้
จึงเลือกกิจกรรม RTC เป็นการทดลองเพิ่มเติม
เกี่ยวกับการรักษาสถานะของฮาร์ดแวร์

###### Development Environment

| Parameter | Configuration |
|---|---|
| Application | React demos |
| Original example | ex22-rtc-sync |
| Development URL | localhost:5173 |
| Board | Waveshare WS28P |
| Firmware | robotos-fw/0.3.3 |
| Transport | USB Serial |
| Hardware RTC | Supported |
| Firmware flashing | Not performed |

###### Original Source References

- [ex22 RTC Sync](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/demos/src/pages/ex22-rtc-sync)
- [useRtc.ts](https://github.com/drsanti/hardware-interface-workshop/blob/cfd2302/demos/src/hooks/useRtc.ts)

###### Communication Messages

| Message | ID | Direction |
|---|---|---|
| TimeSync | 0x8B | Host to Board |
| CmdAck | 0x27 | Board to Host |
| BoardInfo | 0x28 | Board to Host |

###### RTC Synchronization Architecture

```mermaid
sequenceDiagram
    actor U as User
    participant A as Web Application
    participant F as Firmware
    participant R as Hardware RTC

    U->>A: Sync now
    A->>F: TimeSync 0x8B
    F->>R: Set clock
    F-->>A: CmdAck 0x27
    F-->>A: BoardInfo 0x28
    A-->>U: Display board time
```

###### Actual Synchronization Evidence

| Parameter | Actual Result |
|---|---|
| Connection | Connected |
| Transport | USB Serial |
| Board Time UTC | 2026-12-12 04:21:02.622 |
| Thailand Time UTC+7 | 2026-12-12 11:21:02.622 |
| Synced | true |
| Hardware RTC capability | Present |

Actual application message:

```text
Clock synced (and RTC persisted on ws28p).
```

จาก Source Code useRtc.ts
Application จะแสดงข้อความสำเร็จ
เมื่อได้รับ Return Code เท่ากับ 0

ส่วนการแสดง Hardware RTC
อ้างอิง Capability ของ Board Target

จึงต้องทดลองปิดเปิดระบบเพิ่มเติม
เพื่อยืนยันการรักษาเวลาจริง

###### Actual RTC Test Results

| Test ID | Verification | Result |
|---|---|---|
| RTC-T01 | Open ex22 application | PASS |
| RTC-T02 | Physical USB connection | PASS |
| RTC-T03 | Initial BoardInfo received | PASS |
| RTC-T04 | Time synchronization | PASS |
| RTC-T05 | Board reports synced | PASS |
| RTC-T06 | Board time updated | PASS |
| RTC-T07 | Second synchronization | PASS |
| RTC-T08 | Disconnect and power cycle | PASS |
| RTC-T09 | Read clock without resynchronization | PASS |
| RTC-T10 | RTC retention after power cycle | PASS |

###### Actual Time Record

| Condition | Board Time |
|---|---|
| Before initial synchronization | Not recorded |
| Recorded synchronization result | 2026-12-12 04:21:02.622 UTC |
| Before shutdown | Not recorded |
| After restart without Sync | Not recorded |

###### RTC Retention Verification

```mermaid
flowchart TD
    A["Synchronize board clock"]
    A --> B["Disconnect"]
    B --> C["Power off main system"]
    C --> D["Power on"]
    D --> E["Reconnect USB"]
    E --> F["Read clock without Sync"]
    F --> G["RTC retention confirmed by experimenter"]
```

ผู้ทดลองยืนยันว่าได้ปิดและเปิด
ระบบหลักของบอร์ดจริง

หลังจากเชื่อมต่อใหม่
สามารถอ่านเวลาที่บอร์ดรายงานได้
โดยไม่ส่ง TimeSync ซ้ำ

และพบว่าเวลายังคงถูกต้อง
ตามการสังเกตของผู้ทดลอง

อย่างไรก็ตาม ไม่ได้บันทึกเวลา
ก่อนปิดและหลังเปิดบอร์ดไว้โดยละเอียด

จึงไม่สามารถคำนวณ Clock Drift
หรือความคลาดเคลื่อนของ RTC ได้

###### Test Summary

| Result | Number |
|---|---:|
| Total tests | 10 |
| Passed | 10 |
| Failed | 0 |
| Pending | 0 |
| Reported pass rate | 100% |

```mermaid
xychart-beta
    title "RTC Functional Verification"
    x-axis ["PASS", "FAIL", "Pending"]
    y-axis "Number of tests" 0 --> 10
    bar [10, 0, 0]
```

###### Persistence Verification Boundary

| Verification | Status |
|---|---|
| RTC synchronization | PASS |
| RTC clock readback | PASS |
| RTC retention after power cycle | Reported PASS |
| Exact before and after timestamps | Not recorded |
| RTC accuracy | Not measured |
| RTC backup endurance | Not measured |
| Volume NVS persistence | Not verified |
| Backlight NVS persistence | Not verified |

RTC Retention และ NVS Persistence
เป็นกลไกการรักษาข้อมูลที่แตกต่างกัน

การรักษาเวลาของ RTC
ไม่สามารถใช้ยืนยันการจัดเก็บ
Volume หรือ Backlight ลง NVS ได้

###### Laboratory Conclusion

การทดลอง ex22-rtc-sync
ผ่านครบทั้ง 10 รายการ
ตามผลที่ผู้ทดลองยืนยัน

สามารถตั้งเวลาให้กับบอร์ด
และอ่านเวลาได้หลังปิดเปิดระบบใหม่
โดยไม่ต้อง Synchronize ซ้ำ

**RTC Synchronization: PASS**

**RTC Retention: REPORTED PASS**

**RTC Verification: PASS (10/10)**

**Volume NVS Persistence: NOT VERIFIED**

**Backlight NVS Persistence: NOT VERIFIED**

**Firmware Flashing: NOT PERFORMED**



#### 4.12.16 Discussion

Workshop 04 ศึกษาการควบคุม
Parameter ระหว่างการทำงานจริง

การใช้ Live Parameter
ช่วยให้ Application สามารถปรับเปลี่ยน
พฤติกรรมของอุปกรณ์ได้
โดยไม่ต้องเริ่มคำสั่ง Play ใหม่

ส่วน Persisted Parameter
เกี่ยวข้องกับการจัดเก็บข้อมูล
เพื่อเรียกคืนหลัง Reboot

ผลการอภิปรายจากการทดลองจริง
จะเพิ่มเติมหลังดำเนินการทดลอง

#### 4.12.17 Application to Digital Twin

```mermaid
flowchart LR
    A["Digital Control Panel"]
    A --> B["Requested Parameter"]
    B --> C["Live Device Command"]
    C --> D["Physical Device"]

    D -.-> E["Future device readback"]
    E -.-> A

    D -.-> F["Persistent configuration"]
    F -.-> G["Restore after reboot"]
```

Live Parameter Control
เป็นพื้นฐานสำหรับการปรับค่าการทำงาน
ของ Physical Device จาก Digital System

ระบบ Digital Twin ที่ต้องการ
ความสอดคล้องของสถานะทั้งสองฝั่ง
ควรรองรับ Parameter Readback

รวมถึงการตรวจสอบสถานะ
หลังการเชื่อมต่อใหม่

#### 4.12.18 Limitations

- ไม่ได้วัดความดังในหน่วย dB SPL
- ไม่ได้วัด Echo Delay และ Release Time จริง
- ไม่ได้วัด Actual Frame Rate
- Live frame send ไม่ใช่ Command ACK
- ยังไม่ยืนยัน Parameter Readback
- ยังไม่ยืนยัน NVS persistence
- ยังไม่ได้ทดสอบข้าม Reboot
- ไม่ได้ Flash Firmware ใหม่

#### 4.12.19 Laboratory Conclusion

Workshop 04 ศึกษาการควบคุม Parameter
และการรักษาสถานะของฮาร์ดแวร์

ประกอบด้วยการทดลอง Offline UI
การควบคุม Live DSP Parameters
การศึกษา NVS Parameter Middleware
และการทดลอง RTC Synchronization

##### Overall Experimental Results

| Activity | Total Tests | Passed | Result |
|---|---:|---:|---|
| Offline UI Verification | 16 | 16 | PASS |
| Live SFX Hardware | 12 | 12 | PASS |
| RTC Sync and Retention | 10 | 10 | PASS |
| Total executed checklist | 38 | 38 | PASS |

```mermaid
xychart-beta
    title "Workshop 04 Verification Results"
    x-axis ["Offline UI", "Live SFX", "RTC"]
    y-axis "Passed tests" 0 --> 16
    bar [16, 12, 10]
```

##### Parameter Verification

| Parameter | Runtime Control | Persistence |
|---|---|---|
| Master Volume | PASS | Not verified |
| Echo Mix | PASS | Not verified |
| Release Time | PASS | Not verified |
| Backlight | Not tested | Not verified |
| RTC Clock | PASS | Reported PASS |

##### Source Verification

| Evidence | Result |
|---|---|
| Generic NVS implementation | Found |
| NVS namespace rbparam | Found |
| NVS commit operation | Found |
| Parameter middleware | Found |
| SET_NVS operation | Found |
| Startup restoration interface | Found |
| Specific Volume registry key | Not established |
| Specific Backlight registry key | Not established |
| Volume and Backlight readback | Not tested |

##### Discussion

ผลการทดลองแสดงความแตกต่าง
ระหว่างค่าที่กำหนดก่อนเริ่มทำงาน
ค่าที่ปรับระหว่างทำงาน
และข้อมูลที่รักษาไว้หลังเปิดระบบใหม่

Live DSP สามารถปรับเปลี่ยนได้
ขณะที่ Speaker กำลังทำงาน

ส่วน Hardware RTC สามารถรักษาเวลาไว้
ตามผลการทดลองปิดเปิดระบบ

การตรวจสอบ Source Code
พบระบบจัดเก็บ Parameter แบบ NVS

แต่ยังไม่สามารถยืนยันเส้นทาง
การจัดเก็บและเรียกคืน Volume
และ Backlight ของ Firmware ที่ใช้งานจริง

##### Verification Boundary

ผลการทดสอบผ่านครบ 38 รายการ
ภายในขอบเขตกรณีทดสอบที่ดำเนินการแล้ว

ไม่ครอบคลุมการพิสูจน์ Persistence
ของ Volume และ Backlight

จึงไม่สรุปว่าบรรลุ
Persisted Parameter Learning Objective
ของ Workshop 04 อย่างสมบูรณ์

**Offline UI: PASS (16/16)**

**Live DSP: PASS (12/12)**

**RTC Sync and Retention: PASS (10/10)**

**Executed Checklist: PASS (38/38)**

**Volume and Backlight NVS Persistence: NOT VERIFIED**

**Workshop 04 Overall: PARTIALLY COMPLETED**

**Firmware Flashing: NOT PERFORMED**

**Next Workshop: Physical Input Events**

---

##### 4.13.14.1 Workshop 05A Physical Key Event Verification

ดำเนินการทดลองรับเหตุการณ์จากปุ่มกดจริง
บนบอร์ด Waveshare WS28P

ใช้ Source Code ต้นฉบับผู้สอน
ex16-key-hello
จาก hardware-interface-workshop
Commit cfd2302

###### Development Environment

| Parameter | Configuration |
|---|---|
| Application | React demos |
| Original example | ex16-key-hello |
| Board | WS28P |
| Firmware | robotos-fw/0.3.3 |
| Transport | USB Serial |
| Physical input | Board buttons |
| Firmware flashing | Not performed |

###### Actual Hardware Test Results

| Test ID | Verification | Result |
|---|---|---|
| W04-05A-T01 | Application opened | PASS |
| W04-05A-T02 | USB connection | PASS |
| W04-05A-T03 | DOWN event | PASS |
| W04-05A-T04 | UP event | PASS |
| W04-05A-T05 | SHORT event | PASS |
| W04-05A-T06 | LONG event | PASS |
| W04-05A-T07 | DOUBLE event | PASS |
| W04-05A-T08 | Hold time display | PASS |
| W04-05A-T09 | History limit | PASS |
| W04-05A-T10 | Clear history | PASS |
| W04-05A-T11 | Receive after Clear | PASS |
| W04-05A-T12 | Disconnect | PASS |

###### Actual Button Event Record

| Event | Reception | Hold Time | Timestamp |
|---|---|---|---|
| DOWN | Confirmed | Not recorded | Not recorded |
| UP | Confirmed | Not recorded | Not recorded |
| SHORT | Confirmed | Not recorded | Not recorded |
| LONG | Confirmed | Not recorded | Not recorded |
| DOUBLE | Confirmed | Not recorded | Not recorded |

ผู้ทดลองยืนยันว่า Application
สามารถรับและแสดงเหตุการณ์จากปุ่มกดจริง
ได้ครบตามรายการที่กำหนด

ไม่ได้บันทึกค่า Hold Time
และ Timestamp รายเหตุการณ์ไว้

###### Event Processing Architecture

```mermaid
flowchart TD
    A["Physical button"]
    A --> B["WS28P Firmware"]
    B --> C["KeyEvent 0x2C"]
    C --> D["USB Serial"]
    D --> E["Protobuf decoder"]
    E --> F["Last event"]
    E --> G["Event history"]
    F --> H["React UI"]
    G --> H
```

###### Event History Verification

| Verification | Result |
|---|---|
| Event history display | PASS |
| Maximum 12 events | PASS |
| Clear history | PASS |
| Connection retained after Clear | PASS |
| Receive new event after Clear | PASS |

ผลการทดลองแสดงให้เห็นว่า
การจัดการ Event History
เป็นการจัดการ State ฝั่ง Application

ไม่จำเป็นต้องปิดการเชื่อมต่อ
กับฮาร์ดแวร์เมื่อต้องการล้างประวัติ

###### Test Summary

| Result | Number |
|---|---:|
| Total tests | 12 |
| Passed | 12 |
| Failed | 0 |
| Pending | 0 |
| Reported pass rate | 100% |

**Workshop 05A: PASS (12/12)**

**Physical KeyEvent Reception: CONFIRMED**

**Detailed Event Log: NOT RECORDED**

---

##### 4.13.14.2 Workshop 05B Physical Event-to-Action Verification

ดำเนินการทดลองนำเหตุการณ์จากปุ่มกด
ไปใช้เป็นเงื่อนไขควบคุม Speaker

ใช้ Source Code ต้นฉบับ
ex17-key-action

###### Event-to-Action Architecture

```mermaid
sequenceDiagram
    actor U as User
    participant B as WS28P
    participant A as React Application

    U->>B: Short button press
    B-->>A: KeyEvent 0x2C
    A->>A: Decode and filter SHORT
    A->>B: SfxCmd BEEP 0x84
    B-->>A: CmdAck 0x27
    B-->>U: Physical sound
```

แผนภาพแสดงการทำงานตาม Source Code
ไม่ใช่ Packet Capture จากการทดลองจริง

###### Actual Hardware Test Results

| Test ID | Verification | Result |
|---|---|---|
| W04-05B-T01 | Application opened | PASS |
| W04-05B-T02 | USB connection | PASS |
| W04-05B-T03 | SHORT reception | PASS |
| W04-05B-T04 | Action hint | PASS |
| W04-05B-T05 | Physical Beep | PASS |
| W04-05B-T06 | LONG filter | PASS |
| W04-05B-T07 | DOUBLE filter | PASS |
| W04-05B-T08 | LED capability gate | PASS |
| W04-05B-T09 | History limit | PASS |
| W04-05B-T10 | Clear | PASS |
| W04-05B-T11 | Disconnect | PASS |
| W04-05B-T12 | Browser console | PASS |

###### Event-to-Action Results

| Event | Expected Application Behavior | Reported Result |
|---|---|---|
| SHORT | Trigger Beep action | PASS |
| LONG | Record event without triggering action | PASS |
| DOUBLE | Record event without triggering action | PASS |

การตรวจสอบ LONG และ DOUBLE
พิจารณาจากประเภท Event ที่ได้รับ
ไม่ใช่ท่าทางการกดเพียงอย่างเดียว

###### Capability-aware Control

| Feature | WS28P Behavior |
|---|---|
| CAP.BTN | Supported |
| CAP.LED | Not advertised |
| SHORT event action | Speaker Beep |
| RGB LED action | Excluded |
| History capacity | 8 events |

Application เลือกการควบคุมอุปกรณ์
ตาม Capability ของ Board Target

สำหรับ WS28P
ใช้ Speaker เป็น Actuator หลัก

###### Command Evidence

| Evidence | Status |
|---|---|
| SHORT reception | Experimenter confirmed |
| Action hint | Experimenter confirmed |
| Physical sound | Experimenter confirmed |
| Event filtering | Experimenter confirmed |
| Exact action hint log | Not recorded |
| Individual command return code | Not recorded |
| Command latency | Not measured |

แม้ Source Code จะใช้ writeAcked
ในการส่งคำสั่งควบคุม Speaker

แต่ Action Hint ไม่สามารถใช้แทน
ค่า Return Code ที่ตรวจสอบโดยตรงได้

ผลการทดลองจึงยืนยัน
Functional Event-to-Action Behavior

ไม่ได้ยืนยันค่า rc=0
ของทุกคำสั่งแยกเป็นรายเหตุการณ์

###### Test Summary

| Result | Number |
|---|---:|
| Total tests | 12 |
| Passed | 12 |
| Failed | 0 |
| Pending | 0 |
| Reported pass rate | 100% |

**Workshop 05B: PASS (12/12)**

**Physical Event-to-Action Control: CONFIRMED**

**Individual ACK Logs: NOT RECORDED**

**Firmware Flashing: NOT PERFORMED**


##### 4.13.14.2 Workshop 05B Physical Event-to-Action Verification

ใช้กิจกรรม ex17-key-action
เพื่อทดลองการส่งคำสั่งควบคุม Speaker
ตามเหตุการณ์จากปุ่มกด

###### Event-to-Action Architecture

```mermaid
flowchart TD
    A["Physical button"]
    A --> B["KeyEvent 0x2C"]
    B --> C["Decode and update history"]
    C --> D{"SHORT?"}
    D -->|No| E["Record only"]
    D -->|Yes| F["SfxCmd BEEP 0x84"]
    F --> G["WS28P Speaker"]
    F --> H["ACK pipeline"]
```

สำหรับ WS28P
ไม่มีการเรียก RGB LED Action
ตาม Board Target Configuration

###### Experimental Procedure

1. Disconnect จาก ex16
2. เลือก Ex17KeyAction ใน App.tsx
3. เชื่อมต่อ USB Serial
4. ทดลอง SHORT Event
5. ตรวจสอบ Action Hint
6. สังเกตเสียง Beep จาก Speaker
7. ทดลอง LONG และ DOUBLE
8. วิเคราะห์ Event Filter
9. ตรวจสอบ History Limit
10. ทดลอง Clear
11. Disconnect
12. ตรวจสอบ Browser Console

###### Actual Hardware Test Results

| Test ID | Verification | Result |
|---|---|---|
| W04-05B-T01 | Application opened | Pending |
| W04-05B-T02 | USB connection | Pending |
| W04-05B-T03 | SHORT reception | Pending |
| W04-05B-T04 | Action hint | Pending |
| W04-05B-T05 | Physical Beep | Pending |
| W04-05B-T06 | LONG filter | Pending |
| W04-05B-T07 | DOUBLE filter | Pending |
| W04-05B-T08 | LED capability gate | Pending |
| W04-05B-T09 | History limit | Pending |
| W04-05B-T10 | Clear | Pending |
| W04-05B-T11 | Disconnect | Pending |
| W04-05B-T12 | Browser console | Pending |

###### Actual Action Record

| Input Event | Action Hint | Physical Output |
|---|---|---|
| SHORT | Pending | Pending |
| LONG | Pending | Pending |
| DOUBLE | Pending | Pending |

###### Evidence Limitation

Action Hint ไม่ใช่ Return Code
ที่แสดงจาก Firmware โดยตรง

Source Code ใช้ writeAcked
แต่ไม่ได้ตรวจ rc เท่ากับ 0
ก่อนแสดง Action Hint

ผลการทดลองจึงต้องแยก
Event Reception, Action Hint,
Command ACK และ Physical Output

Workshop 05 hardware verification: Pending.

Firmware flashing: Not performed.

---
#### 4.13.15 Discussion

ผลการทดลอง Workshop 05
แสดงการทำงานของระบบ Event-driven Control

Firmware ตรวจจับเหตุการณ์จากปุ่มกด
และส่งข้อมูลมายัง Web Application

Application สามารถถอดรหัสข้อมูล
จัดเก็บประวัติ และแสดงผลตามเหตุการณ์

นอกจากนี้ยังสามารถใช้ Event
เป็นเงื่อนไขในการส่งคำสั่ง
กลับไปควบคุมอุปกรณ์จริงได้

##### Telemetry and Input Event Comparison

| Parameter | Telemetry | Input Events |
|---|---|---|
| Example | IMU and Battery | Physical buttons |
| Data source | Sensor measurement | User interaction |
| Transmission | Periodic | Event-driven |
| Application behavior | Update displayed state | Evaluate event |
| Device control | Optional | Event-triggered |

##### Workshop Comparison

| Feature | ex16 Key Hello | ex17 Key Action |
|---|---|---|
| Physical event reception | PASS | PASS |
| Event history | PASS | PASS |
| History capacity | 12 | 8 |
| Event-to-Action | Not included | PASS |
| Physical Speaker Control | Not mapped | PASS |

การทดลองแสดงความแตกต่างระหว่าง
Application ที่ทำหน้าที่รับข้อมูล

กับ Application ที่นำข้อมูลไปใช้
ตัดสินใจควบคุมอุปกรณ์

#### 4.13.16 Application to Digital Twin

```mermaid
flowchart LR
    A["Physical input"]
    A --> B["Firmware event"]
    B --> C["Digital event state"]
    C --> D["Control decision"]
    D --> E["Device command"]
    E --> F["Physical actuator"]
    E --> G["Command response"]
```

แนวคิด Event-driven Control
สามารถนำไปประยุกต์ใช้กับระบบ Digital Twin

ตัวอย่างเช่น

- ปุ่ม Start และ Stop ของเครื่องจักร
- Limit Switch ของระบบสายพาน
- Sensor Trigger ของระบบคัดแยกชิ้นงาน
- การสั่งงาน Actuator ตามเหตุการณ์
- การแจ้งเตือนเมื่อระบบเกิดความผิดปกติ

การทดลองครั้งนี้ยืนยันการสื่อสาร
และการควบคุมแบบสองทิศทาง

ภายในขอบเขต Button Events
และ Speaker Control

#### 4.13.17 Limitations

| Verification | Status |
|---|---|
| Physical button events | Confirmed |
| Event filtering | Confirmed |
| Event history | Confirmed |
| Physical speaker response | Confirmed |
| Exact hold time values | Not recorded |
| Event timestamp sequence | Not recorded |
| Firmware debounce threshold | Not measured |
| Individual command ACK | Not recorded |
| End-to-end event latency | Not measured |
| Independent offline UI checklist | Not reported |
| Synthetic decoder test | Not reported |
| Firmware flashing | Not performed |

ผลการทดสอบ Hardware
ไม่ถูกนำไปนับแทน Offline Test
หรือ Synthetic Decoder Test
ที่ไม่ได้รับการยืนยันแยกต่างหาก

#### 4.13.18 Laboratory Conclusion

Workshop 05 ศึกษาการรับเหตุการณ์
จากปุ่มกดจริงบนบอร์ด WS28P

และการนำเหตุการณ์ไปใช้ควบคุม Speaker

##### Overall Test Results

| Activity | Total Tests | Passed | Result |
|---|---:|---:|---|
| Workshop 05A Key Hello | 12 | 12 | PASS |
| Workshop 05B Key Action | 12 | 12 | PASS |
| Total hardware tests | 24 | 24 | PASS |

```mermaid
xychart-beta
    title "Workshop 05 Hardware Verification"
    x-axis ["Key Hello", "Key Action"]
    y-axis "Passed tests" 0 --> 12
    bar [12, 12]
```

ผู้ทดลองยืนยันผลผ่านครบทั้ง 24 รายการ

Application สามารถรับเหตุการณ์
จัดการ Event History
และควบคุม Speaker ตาม Event ได้

เป็นพื้นฐานสำหรับการพัฒนา
Event-driven Automation
และ Board-aware Application

**Workshop 05A: PASS (12/12)**

**Workshop 05B: PASS (12/12)**

**Workshop 05 Hardware: PASS (24/24)**

**Offline and Synthetic Decoder Tests: NOT REPORTED**

**Firmware Flashing: NOT PERFORMED**

**Next Workshop: Motion Level and Shake Detection**

---
### 4.14 Workshop 06: Motion Level and Shake Detection

#### 4.14.1 Introduction

Workshop 06 ศึกษาการประมวลผล
ข้อมูลจากเซนเซอร์จริง

เนื่องจากบอร์ด WS28P
ไม่ได้รายงาน CAP.MIC

จึงเลือก IMU Motion Level
เป็นกิจกรรมทดแทน Microphone Level Meter

ใช้ Source Code ต้นฉบับ
ex21-imu-shake

เป็นการต่อยอดจากการรับ IMU Telemetry
และการควบคุม Speaker
ใน Workshop ก่อนหน้า

#### 4.14.2 Learning Objectives

- เข้าใจ Acceleration Magnitude
- เข้าใจ Threshold Detection
- เข้าใจ Hysteresis และ Rearm
- สามารถปรับ Threshold
- สามารถตรวจจับ Shake Event
- เข้าใจ Sensor-to-Actuator Control
- เข้าใจ Busy State และ Command ACK
- สามารถประยุกต์ใช้กับระบบอัตโนมัติ

#### 4.14.3 Original Source Code

Repository: hardware-interface-workshop

Commit: cfd2302

Original example:

[ex21 IMU Shake](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/demos/src/pages/ex21-imu-shake)

| File | Responsibility |
|---|---|
| index.tsx | Page composition |
| useShakeSfx.ts | Shake detection and sound action |
| ImuCard.tsx | Motion UI and threshold controls |
| imu.ts | IMU decoding and magnitude |
| useAckedWrite.ts | Command acknowledgement |

กิจกรรมนี้เป็นการเลือก Workshop เพิ่มเติม
ให้เหมาะสมกับ Capability ของ WS28P

#### 4.14.4 Development Environment

| Parameter | Configuration |
|---|---|
| Application | React demos |
| Board target | ws28p |
| Firmware | robotos-fw/0.3.3 |
| Transport | USB Serial |
| Input | IMU |
| Output | Speaker |
| Firmware flashing | Not performed |

#### 4.14.5 Acceleration Magnitude

ขนาดเวกเตอร์ความเร่งคำนวณจาก

$$
|a|=\sqrt{a_x^2+a_y^2+a_z^2}
$$

เมื่อบอร์ดหยุดนิ่ง
Magnitude มักมีค่าใกล้เคียง
ความเร่งโน้มถ่วงของโลก

การเคลื่อนไหวอย่างรวดเร็ว
สามารถทำให้ Magnitude เปลี่ยนแปลงได้

Application ใช้ค่า Magnitude
เป็นข้อมูลสำหรับ Shake Detection

#### 4.14.6 Threshold and Hysteresis

| Parameter | Source Configuration |
|---|---:|
| Minimum threshold | 12 m/s² |
| Maximum threshold | 40 m/s² |
| Default threshold | 18 m/s² |
| Rearm ratio | 0.7 |

เงื่อนไขตรวจจับ Shake

$$
|a|\geq T
$$

โดยระบบต้องพร้อมตรวจจับ
และไม่มีคำสั่งที่กำลังรอผล

เงื่อนไขกลับเข้าสู่สถานะ Armed

$$
|a|<0.7T
$$

เมื่อกำหนด Threshold เท่ากับ 18 m/s²

$$
T_{rearm}=0.7\times18=12.6
$$

Hysteresis ช่วยลดการตรวจจับซ้ำ
ขณะค่า Magnitude ยังคงอยู่ระดับสูง

#### 4.14.7 System Architecture

```mermaid
flowchart LR
    A["Physical IMU"]
    A --> B["Imu 0x20"]
    B --> C["Magnitude calculation"]
    C --> D["Threshold detector"]
    D --> E["Shake counter"]
    D --> F["SfxCmd 0x84"]
    F --> G["Physical Speaker"]
    F --> H["CmdAck 0x27"]
```

การตัดสินใจตรวจจับ Shake
เกิดขึ้นใน Web Application

ไม่ได้ใช้ Hardware Shake Interrupt
โดยตรงจาก Firmware

#### 4.14.8 Shake Detection Algorithm

```mermaid
flowchart TD
    A["IMU sample"]
    A --> B["Calculate magnitude"]
    B --> C{"Below rearm threshold?"}

    C -->|Yes| D["Armed"]
    C -->|No| E{"Trigger conditions satisfied?"}

    E -->|No| F["Ignore sample for action"]
    E -->|Yes| G["Increment shake count"]
    G --> H["Send Beep"]
    H --> I["Wait for command completion"]
```

Application ใช้ Busy State
เพื่อป้องกันคำสั่งเสียงซ้อนกัน

ตัวนับ Shake เพิ่มขึ้น
เมื่อระบบตรวจจับเหตุการณ์

ไม่ได้ใช้เป็นหลักฐาน
ว่า Speaker ทำงานสำเร็จโดยลำพัง

#### 4.14.9 Communication Messages

| Message | ID | Direction |
|---|---|---|
| Imu | 0x20 | Board to Host |
| SfxCmd | 0x84 | Host to Board |
| CmdAck | 0x27 | Board to Host |

Sound preset: BEEP

Requested volume: 10

#### 4.14.10 Experimental Procedure

1. เลือก Ex21ImuShake ใน App.tsx
2. ตรวจสอบ Board Target เป็น ws28p
3. เชื่อมต่อ USB Serial
4. ตรวจสอบข้อมูล Acceleration
5. กำหนด Threshold เท่ากับ 18
6. ทดลองวางบอร์ดนิ่ง
7. ทดลองเอียงบอร์ดช้า ๆ
8. ทดลองขยับบอร์ดเพื่อสร้าง Shake
9. ตรวจสอบ Shake Counter
10. สังเกตเสียง Beep
11. ทดลอง Threshold หลายระดับ
12. ทดลอง Reset
13. ตรวจสอบการรับเหตุการณ์ใหม่
14. Disconnect และ Reconnect

#### 4.14.11 Actual Hardware Test Results

ดำเนินการทดลอง Motion Level and Shake Detection
ด้วย Source Code ต้นฉบับ ex21-imu-shake
จาก hardware-interface-workshop
Commit cfd2302

ใช้บอร์ด WS28P
Firmware robotos-fw/0.3.3
ผ่าน USB Serial

| Test ID | Verification | Result |
|---|---|---|
| W04-06-T01 | Application opened | PASS |
| W04-06-T02 | USB connection | PASS |
| W04-06-T03 | IMU reception | PASS |
| W04-06-T04 | Magnitude display | PASS |
| W04-06-T05 | Stationary behavior | PASS |
| W04-06-T06 | Gentle tilt behavior | PASS |
| W04-06-T07 | Shake detection | PASS |
| W04-06-T08 | Shake counter | PASS |
| W04-06-T09 | Physical Beep | PASS |
| W04-06-T10 | Threshold adjustment | PASS |
| W04-06-T11 | Reset counter | PASS |
| W04-06-T12 | Detection after reset | PASS |
| W04-06-T13 | Disconnect and reconnect | PASS |

##### Test Summary

| Result | Number |
|---|---:|
| Total tests | 13 |
| Passed | 13 |
| Failed | 0 |
| Pending | 0 |
| Reported pass rate | 100% |

ผลการทดลองได้รับการยืนยัน
จากผู้ทดลองครบทั้ง 13 รายการ

#### 4.14.12 Actual Motion Record

##### Actual IMU Measurement

| Parameter | Actual Result |
|---|---|
| Application | ex21-imu-shake |
| Development URL | localhost:5173 |
| Transport | USB Serial |
| Connection | Connected |
| Acceleration X | 0.73 m/s² |
| Acceleration Y | 0.69 m/s² |
| Acceleration Z | -9.67 m/s² |
| Displayed magnitude | 9.72 m/s² |
| Shake threshold | 18 m/s² |
| Shake count | 0 |

ข้อมูลดังกล่าวบันทึกจากหน้าจอ
Application ขณะทดลองจริง

##### Magnitude Calculation

$$
|a|=\sqrt{a_x^2+a_y^2+a_z^2}
$$

$$
|a|=\sqrt{0.73^2+0.69^2+(-9.67)^2}
$$

$$
|a|=\sqrt{94.5179}
$$

$$
|a|\approx9.722\ m/s^2
$$

ผลคำนวณสอดคล้องกับค่า
9.72 m/s² ที่ Application แสดง

```mermaid
xychart-beta
    title "Actual Three-axis Acceleration"
    x-axis ["X", "Y", "Z"]
    y-axis "Acceleration (m/s2)" -10 --> 10
    bar [0.73, 0.69, -9.67]
```

##### Threshold Verification

กำหนด Threshold เท่ากับ 18 m/s²

$$
T_{rearm}=0.7\times18=12.6
$$

จากค่าที่บันทึกได้จริง

$$
9.72<12.6<18
$$

Magnitude มีค่าต่ำกว่า
Trigger Threshold และ Rearm Threshold

จึงสอดคล้องกับค่า Shake Count
เท่ากับ 0 ณ เวลาที่บันทึกหน้าจอ

```mermaid
xychart-beta
    title "Magnitude and Shake Thresholds"
    x-axis ["Actual", "Rearm", "Trigger"]
    y-axis "Acceleration (m/s2)" 0 --> 20
    bar [9.72, 12.6, 18]
```

##### Physical Behavior Verification

| Condition | Reported Result | Numerical Record |
|---|---|---|
| Stationary behavior | PASS | One low-magnitude sample available |
| Gentle tilt | PASS | Not recorded |
| Shake detection | PASS | Peak acceleration not recorded |
| Shake counter | PASS | Per-trial count not recorded |
| Physical Beep | PASS | Audio measurement not performed |
| Threshold adjustment | PASS | Per-threshold results not recorded |
| Counter reset | PASS | Not recorded |
| Detection after reset | PASS | Not recorded |
| Reconnection | PASS | Not recorded |

ผลพฤติกรรมได้รับการยืนยัน
จากผู้ทดลอง

ไม่ได้บันทึกค่าตัวเลขแยกตามรอบ
ของการเขย่าและการปรับ Threshold

#### 4.14.13 Discussion

ผลการทดลองแสดงให้เห็นว่า
Application สามารถรับข้อมูล IMU
และประมวลผลเป็นเหตุการณ์ได้

ระบบใช้ Acceleration Magnitude
เปรียบเทียบกับ Threshold

เมื่อเข้าเงื่อนไขตรวจจับ Shake
Application จะเพิ่มตัวนับ
และส่งคำสั่งเล่นเสียงกลับไปยังบอร์ด

##### Monitoring and Control Comparison

| Feature | ex20 IMU Hello | ex21 IMU Shake |
|---|---|---|
| IMU monitoring | Supported | Supported |
| Three-axis acceleration | Supported | Supported |
| Magnitude calculation | Supported | Supported |
| Threshold detection | Not included | Supported |
| Shake counter | Not included | Supported |
| Sensor-triggered sound | Not included | Supported |

การใช้ Hysteresis
ช่วยลดการตรวจจับซ้ำ
ระหว่างที่ข้อมูลยังมีค่าระดับสูง

อย่างไรก็ตาม Shake Count
เป็นหลักฐานของการตรวจจับเหตุการณ์

ไม่ใช่หลักฐานโดยตรง
ว่าคำสั่งเสียงได้รับ rc=0

จึงใช้การสังเกตเสียงจริง
ประกอบการยืนยันผลการทำงาน

#### 4.14.14 Application to Automation and Digital Twin

```mermaid
flowchart LR
    A["Physical IMU"]
    A --> B["Digital measurement"]
    B --> C["Magnitude calculation"]
    C --> D["Threshold and hysteresis"]
    D --> E["Shake event"]
    E --> F["Device command"]
    F --> G["Physical Speaker"]
    E --> H["Event counter"]
```

การทดลองเป็นตัวอย่าง
Sensor-to-Actuator Control

สามารถนำหลักการไปต่อยอด
กับระบบแจ้งเตือนการเคลื่อนไหว
และการประมวลผลข้อมูลเซนเซอร์
ในระบบ Digital Twin

การประยุกต์ใช้กับเครื่องจักรจริง
ยังต้องกำหนด Threshold
ตามลักษณะของอุปกรณ์

และตรวจสอบความแม่นยำ
ของการตรวจจับเพิ่มเติม

#### 4.14.15 Limitations

| Verification | Status |
|---|---|
| IMU numerical sample | Available |
| Physical shake detection | Confirmed |
| Physical Beep response | Confirmed |
| Peak acceleration | Not recorded |
| Shake count per trial | Not recorded |
| Actual sampling rate | Not measured |
| Sensor calibration | Not performed |
| Detection accuracy | Not measured |
| False positive rate | Not measured |
| Command ACK per event | Not recorded |
| End-to-end latency | Not measured |
| Microphone VU meter | Not tested |
| Firmware flashing | Not performed |

กิจกรรม Motion Level เป็นกิจกรรมทดแทน
Microphone Level Meter

เนื่องจาก WS28P ไม่รายงาน CAP.MIC

จึงไม่ได้ประเมินการแสดงระดับเสียง
แบบ Logarithmic VU Meter ตามกิจกรรมเดิม

#### 4.14.16 Laboratory Conclusion

Workshop 06 ศึกษาการนำข้อมูล IMU
จากฮาร์ดแวร์จริงมาประมวลผล
ด้วย Threshold Detection

Application สามารถตรวจจับ Shake
เพิ่มตัวนับ และควบคุม Speaker ได้

ผู้ทดลองยืนยันผลผ่านครบ
ทั้ง 13 รายการ

```mermaid
xychart-beta
    title "Workshop 06 Verification"
    x-axis ["PASS", "FAIL", "Pending"]
    y-axis "Number of tests" 0 --> 13
    bar [13, 0, 0]
```

**Workshop 06: PASS (13/13)**

**IMU Reception: CONFIRMED**

**Shake Detection: CONFIRMED**

**Physical Speaker Response: CONFIRMED**

**Firmware Flashing: NOT PERFORMED**

**Next Workshop: Board-aware Dashboard**

---
### 4.15 Workshop 07: Board-aware Dashboard Capstone

#### 4.15.1 Introduction

Workshop 07 เป็นกิจกรรมประยุกต์
ความรู้จาก Workshop ก่อนหน้า

โดยมุ่งเน้นการออกแบบ Application
ให้รองรับความแตกต่างของฮาร์ดแวร์

และสามารถเลือกแสดงส่วนควบคุม
ตาม Capability ของบอร์ด

#### 4.15.2 Learning Objectives

- เข้าใจ Capability Bitmask
- สามารถใช้ Bitwise AND ตรวจสอบ Feature
- เข้าใจ Static และ Runtime Capability
- สามารถกำหนด Event-to-Action Mapping
- เข้าใจ Board-aware User Interface
- สามารถออกแบบ Single-session Dashboard
- ประยุกต์ใช้ความรู้จาก Workshop 01-06

#### 4.15.3 Workshop Selection

| Activity | Original Source | Purpose |
|---|---|---|
| 07A | ex25-caps-gate | Capability verification |
| 07B | ex24-button-appliance | Gesture-driven appliance |
| 07C | Derived application | Integrated WS28P dashboard |

เลือก ex25 และ ex24
จาก Source Code ต้นฉบับผู้สอน

ส่วน ex34-sense-appliance
ต้องใช้ Microphone PCM บน ES3C28P

จึงไม่เหมาะกับการทดลองครบทุกส่วน
บน WS28P ที่ไม่มี CAP.MIC

กิจกรรม 07C เป็นแผนพัฒนาต่อยอด
ไม่ใช่ Example ต้นฉบับของผู้สอน

#### 4.15.4 Development Environment

| Parameter | Configuration |
|---|---|
| Repository | hardware-interface-workshop |
| Reference commit | cfd2302 |
| Application | React demos |
| Development tool | Vite+ |
| Board | WS28P |
| Firmware | robotos-fw/0.3.3 |
| Transport | USB Serial |
| Firmware flashing | Not performed |

#### 4.15.5 Board Capability Matrix

| Capability | Bit | ES3C28P | WS28P |
|---|---|---|---|
| LED | 0x01 | Yes | No |
| MIC | 0x02 | Yes | No |
| IMU | 0x04 | No | Yes |
| RTC | 0x08 | No | Yes |
| BATT | 0x10 | Yes | Yes |
| BTN | 0x20 | Yes | Yes |
| Mask | - | 0x33 | 0x3C |

WS28P Capability Mask

$$
CAPS=0x04+0x08+0x10+0x20
$$

$$
CAPS=0x3C
$$

ใช้ Bitwise AND
เพื่อตรวจสอบ Feature แต่ละรายการ

```typescript
(capabilityMask & capabilityBit) !== 0
```

#### 4.15.6 Static and Runtime Capability

| Approach | Data Source |
|---|---|
| Static capability | WORKSHOP_BOARD_ID |
| Runtime capability | BoardInfo.caps |

ex25 ใช้ Static Capability
จาก Board Target Configuration

Dashboard ที่พัฒนาต่อยอด
ควรตรวจสอบ Runtime Capability
จากข้อมูลที่ได้รับจากบอร์ดจริง

#### 4.15.7 Workshop 07A: Capability Gate

ดำเนินการทดลอง ex25-caps-gate
จาก hardware-interface-workshop
Commit cfd2302

ศึกษาการตรวจสอบ Capability
ของบอร์ด WS28P และ ES3C28P

##### Actual Test Results

| Test ID | Verification | Result |
|---|---|---|
| W04-07A-T01 | Application opened | PASS |
| W04-07A-T02 | WS28P target | PASS |
| W04-07A-T03 | IMU supported | PASS |
| W04-07A-T04 | RTC supported | PASS |
| W04-07A-T05 | Battery and Buttons supported | PASS |
| W04-07A-T06 | LED and MIC unavailable | PASS |
| W04-07A-T07 | Alternative target display | PASS |
| W04-07A-T08 | Restore WS28P target | PASS |

##### Capability Verification

| Capability | WS28P | ES3C28P |
|---|---|---|
| RGB LED | No | Yes |
| Microphone | No | Yes |
| IMU | Yes | No |
| RTC | Yes | No |
| Battery | Yes | Yes |
| Buttons | Yes | Yes |
| Capability mask | 0x3C | 0x33 |

ผลการทดลองได้รับการยืนยัน
จากผู้ทดลองครบทั้ง 8 รายการ

ex25 ใช้ Static Capability
จาก Board Target Configuration

ไม่ใช่การอ่าน Capability ใหม่
จากบอร์ดจริงขณะทำงาน

หลังจบการทดลองได้เปลี่ยน
Board Target กลับเป็น ws28p

**Workshop 07A: REPORTED PASS (8/8)**

#### 4.15.8 Workshop 07B: Button Appliance

ดำเนินการทดลอง ex24-button-appliance
จาก Source Code ต้นฉบับผู้สอน

ใช้บอร์ด WS28P
Firmware robotos-fw/0.3.3
ผ่าน USB Serial

##### Actual Test Results

| Test ID | Verification | Result |
|---|---|---|
| W04-07B-T01 | Application opened | PASS |
| W04-07B-T02 | Physical connection | PASS |
| W04-07B-T03 | SHORT to Beep | PASS |
| W04-07B-T04 | DOUBLE to Chime | PASS |
| W04-07B-T05 | LONG and Stop hint | PASS |
| W04-07B-T06 | LED capability gate | PASS |
| W04-07B-T07 | History capacity | PASS |
| W04-07B-T08 | Clear | PASS |
| W04-07B-T09 | Action after Clear | PASS |
| W04-07B-T10 | Disconnect | PASS |

##### Gesture-to-Action Architecture

```mermaid
flowchart TD
    A["Physical button"] --> B["KeyEvent"]
    B --> C["Event router"]
    C --> D["SHORT"]
    C --> E["DOUBLE"]
    C --> F["LONG"]
    D --> G["Beep"]
    E --> H["Chime"]
    F --> I["Stop"]
    G --> J["Speaker"]
    H --> J
    I --> J
```

##### Reported Behavior

| Event | Expected Action | Result |
|---|---|---|
| SHORT | Beep | PASS |
| DOUBLE | Chime | PASS |
| LONG | Stop action hint | PASS |
| RGB LED | Excluded for WS28P | PASS |

ผู้ทดลองยืนยันการทำงาน
ครบทั้ง 10 รายการ

ไม่ได้บันทึก Event Log
และ Return Code รายคำสั่ง

จึงไม่ใช้ Action Hint
เป็นหลักฐานยืนยัน rc=0
หรือการหยุดเสียงที่กำลังเล่นจริง

##### Combined Verification

| Activity | Total Tests | Passed |
|---|---:|---:|
| 07A Capability Gate | 8 | 8 |
| 07B Button Appliance | 10 | 10 |
| Total | 18 | 18 |

**Workshop 07A: REPORTED PASS (8/8)**

**Workshop 07B: REPORTED PASS (10/10)**

**Original Examples: PASS (18/18)**

**Detailed logs: NOT RECORDED**

**Firmware Flashing: NOT PERFORMED**

**Next Activity: Integrated Dashboard Development**


#### 4.15.9 Workshop 07C: Integrated Dashboard Design

Proposed application:

WS28P Smart Hardware Dashboard

| Module | Responsibility |
|---|---|
| Board Identity | Hardware model and firmware |
| Capability Manager | Runtime feature detection |
| Battery Monitor | Voltage and percentage |
| Motion Monitor | Three-axis IMU and magnitude |
| Shake Detector | Threshold and event detection |
| RTC Monitor | Clock readback and synchronization |
| Button Monitor | KeyEvent and history |
| Speaker Control | Beep, Chime and Stop |
| Connection Manager | Single shared device session |

##### Proposed Architecture

```mermaid
flowchart TD
    A["Physical WS28P"]
    <--> B["Single USB Session"]
    B <--> C["Original Protocol Codecs"]

    C --> D["BoardInfo and Capabilities"]
    C --> E["Telemetry and Events"]

    D --> F["Capability Manager"]
    E --> G["Application State"]

    F --> H["Board-aware UI"]
    G --> H

    H --> I["Control Commands"]
    I --> C
```

Dashboard จะใช้ Session เดียว
ในการรับข้อมูลและส่งคำสั่ง

ลดปัญหาการเปิด Serial Port
ซ้ำจากหลาย Component

#### 4.15.10 Current Capstone Status

| Activity | Status |
|---|---|
| 07A Capability Gate | Pending experiment |
| 07B Button Appliance | Pending experiment |
| 07C Dashboard design | Proposed |
| 07C Implementation | Not started |
| Runtime capability gating | Pending |
| Integrated hardware verification | Pending |

Firmware flashing: Not performed.

---
##### Windows Software Verification

ดำเนินการเตรียมโปรเจกต์
WS28P Smart Hardware Dashboard v0.1
บน Windows PowerShell 5.1

###### Execution Policy Resolution

| Parameter | Actual Result |
|---|---|
| Effective Execution Policy | RemoteSigned |
| Zone.Identifier | Found |
| Initial script execution | Blocked |
| Resolution | Unblock-File |
| Script execution after unblock | PASS |
| Execution Policy modification | Not performed |

แก้ไขปัญหาโดยปลดบล็อก
เฉพาะไฟล์ prepare.ps1

ไม่ได้เปลี่ยน Execution Policy
ของระบบปฏิบัติการ

###### Original Source Preparation

Original instructor commit:

```text
cfd230299612fdb3a2806a4e8721b7819738f92b
```

Actual script output:

```text
Prepared instructor commit: cfd230299612fdb3a2806a4e8721b7819738f92b
Existing dependencies linked; no install performed.
```

| Component | Result |
|---|---|
| Original SDK | Prepared |
| Battery codec | Prepared |
| IMU codec | Prepared |
| KeyEvent codec | Prepared |
| TimeSync codec | Prepared |
| package.json | Prepared |
| package-lock.json | Prepared |
| Existing node_modules | Junction linked |

ใช้ Dependency เดิมจาก

`D:\Traning\ND2026\hardware-interface-workshop\web-app\node_modules`

ไม่มีการติดตั้ง Package ซ้ำ

###### Actual Automated Logic Test Results

| Test | Result |
|---|---|
| Missing identity denies capabilities | PASS |
| WS28P mask gates six features | PASS |
| ES3C28P alternate capability mask | PASS |
| Threshold equality triggers once when armed | PASS |
| Continuous high sample cannot retrigger | PASS |
| Rearm requires strictly below 70 percent | PASS |
| Invalid sample never triggers | PASS |
| Command eligibility guard | PASS |

Actual test summary:

```text
tests 8
suites 0
pass 8
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 191.7493
```

###### TypeScript Verification

```powershell
.\node_modules\.bin\tsc.cmd --noEmit
$LASTEXITCODE
```

Actual exit code:

```text
0
```

TypeScript Type Checking: PASS.

###### Development Server Verification

| Parameter | Actual Result |
|---|---|
| Tool | Vite+ |
| Version | 1.4.0 |
| Startup duration | 591 ms |
| Local URL | http://localhost:5176/ |
| Browser application | Opened successfully |

Actual server output:

```text
VITE+ v1.4.0 ready in 591 ms

Local: http://localhost:5176/
```

**Windows Project Preparation: PASS**

**Automated Logic Tests: PASS (8/8)**

**TypeScript Type Checking: PASS**

**Development Server: PASS**

**Firmware Flashing: NOT PERFORMED**
#### 4.15.14 Actual Integrated Hardware Test Results

ดำเนินการทดลอง WS28P Smart Hardware Dashboard v0.1
กับบอร์ด Waveshare WS28P จริง

ใช้ Firmware เดิม robotos-fw/0.3.3

Application พัฒนาด้วย Vanilla TypeScript
และ Vite+ โดยใช้ SDK และ Protocol Codec
ต้นฉบับจาก Repository ของผู้สอน

##### Development Environment

| Parameter | Actual Result |
|---|---|
| Operating System | Windows |
| PowerShell | 5.1 |
| Development Tool | Vite+ 1.4.0 |
| Development URL | http://localhost:5176/ |
| Startup duration | 591 ms |
| Automated logic tests | PASS 8/8 |
| TypeScript checking | Exit code 0 |
| Hardware | WS28P |
| Firmware | robotos-fw/0.3.3 |
| Transport | USB Serial |
| Firmware flashing | Not performed |

Original instructor commit:

`cfd230299612fdb3a2806a4e8721b7819738f92b`

##### Actual Board Identity

| Parameter | Actual Result |
|---|---|
| Hardware model | ws28p |
| Firmware version | robotos-fw/0.3.3 |
| Connection status | open |
| Ready | true |
| Transport | serial |
| Runtime capability | 0x3C |

##### Runtime Capability Detection

| Capability | Bit | Actual Support |
|---|---|---|
| RGB LED | 0x01 | No |
| Microphone | 0x02 | No |
| IMU | 0x04 | Yes |
| RTC | 0x08 | Yes |
| Battery | 0x10 | Yes |
| Buttons | 0x20 | Yes |

Application ตรวจสอบ Capability
จาก BoardInfo ที่ได้รับจากบอร์ดจริง

ไม่ใช้ Static Board Target
แทนข้อมูล Runtime Capability

##### Actual Battery Telemetry

| Parameter | Actual Result |
|---|---:|
| Battery percentage | 93% |
| Battery voltage | 4140 mV |
| Voltage | 4.140 V |
| Last received age | 0.9 seconds |

ข้อมูลได้รับจากบอร์ดจริง
ณ เวลาที่บันทึกหน้าจอ

ไม่ได้สอบเทียบด้วยเครื่องมือวัดภายนอก

##### Actual RTC Data

| Parameter | Actual Result |
|---|---|
| Board clock UTC | 2026-12-12T05:24:28.419Z |
| Thailand time | 2026-12-12 12:24:28.419 |
| Synced | true |
| Last BoardInfo age | 1.4 seconds |

ผู้ทดลองยืนยันว่า Dashboard
สามารถส่ง TimeSync
และอ่านข้อมูลเวลาที่อัปเดตได้

ไม่ได้บันทึก Timestamp
และ Return Code ของการทดลอง Sync เพิ่มเติม

##### Actual IMU Telemetry

| Parameter | Actual Result |
|---|---:|
| Acceleration X | 0.59 m/s² |
| Acceleration Y | 0.58 m/s² |
| Acceleration Z | -9.68 m/s² |
| Displayed magnitude | 9.71 m/s² |
| Shake threshold | 18 m/s² |
| Initial shake count | 0 |
| Initial detector state | Armed |
| Initial automatic Beep | Off |

##### Acceleration Magnitude Verification

$$
|a|=\sqrt{a_x^2+a_y^2+a_z^2}
$$

แทนค่าจากข้อมูลจริง

$$
|a|=\sqrt{0.59^2+0.58^2+(-9.68)^2}
$$

$$
|a|=\sqrt{94.3869}
$$

$$
|a|\approx9.7153\ m/s^2
$$

ผลคำนวณใกล้เคียงกับ
ค่า 9.71 m/s² ที่ Application แสดง

ความแตกต่างเล็กน้อยอาจเกิดจาก
การปัดเศษค่าของแต่ละแกนบนหน้าจอ

```mermaid
xychart-beta
    title "Actual IMU Acceleration"
    x-axis ["X", "Y", "Z"]
    y-axis "Acceleration (m/s2)" -10 --> 10
    bar [0.59, 0.58, -9.68]
```

##### Actual Capstone Verification Results

| Test ID | Verification | Result |
|---|---|---|
| CAP-T01 | Project preparation | PASS |
| CAP-T02 | Local automated logic tests | PASS |
| CAP-T03 | Type checking | PASS |
| CAP-T04 | Application startup | PASS |
| CAP-T05 | Disconnected UI | PASS |
| CAP-T06 | USB connection | PASS |
| CAP-T07 | Runtime BoardInfo | PASS |
| CAP-T08 | Runtime capability gate | PASS |
| CAP-T09 | Battery telemetry | PASS |
| CAP-T10 | IMU telemetry | PASS |
| CAP-T11 | Magnitude calculation | PASS |
| CAP-T12 | RTC synchronization and readback | PASS |
| CAP-T13 | Physical button events | PASS |
| CAP-T14 | Event history and clear | PASS |
| CAP-T15 | Manual speaker commands | PASS |
| CAP-T16 | Shake detection | PASS |
| CAP-T17 | Automatic Beep | PASS |
| CAP-T18 | Command guard | PASS |
| CAP-T19 | Disconnect and state cleanup | PASS |
| CAP-T20 | Reconnect and fresh telemetry | PASS |

##### Test Evidence Classification

| Test Group | Evidence |
|---|---|
| CAP-T01–T04 | PowerShell output |
| CAP-T06–T11 | PowerShell and actual Dashboard data |
| CAP-T05 | Experimenter confirmation |
| CAP-T12–T20 | Experimenter confirmation |

ผลการทดลองเพิ่มเติมได้รับการยืนยัน
จากผู้ทดลองว่าผ่านครบทุกกรณี

ไม่ได้บันทึก Event Log
และ Command ACK รายคำสั่งเพิ่มเติม

##### Physical Input and Output Verification

| Function | Reported Result |
|---|---|
| Physical button reception | PASS |
| Event history and clear | PASS |
| Manual Beep | PASS |
| Manual Chime | PASS |
| Stop command | PASS |
| Shake counter | PASS |
| Automatic Beep | PASS |
| RTC TimeSync | PASS |
| Command guard | PASS |

##### Connection Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Connecting: Connect USB
    Connecting --> Open: Port opened
    Open --> Ready: Session ready
    Ready --> Identified: BoardInfo received
    Identified --> Active: Telemetry and commands
    Active --> Idle: Disconnect
    Idle --> Connecting: Reconnect
```

Application สามารถล้างข้อมูลเดิม
เมื่อยกเลิกการเชื่อมต่อ

และรับข้อมูลใหม่เมื่อเชื่อมต่ออีกครั้ง

##### Test Summary

| Result | Number |
|---|---:|
| Total tests | 20 |
| Passed | 20 |
| Failed | 0 |
| Pending | 0 |
| Reported pass rate | 100% |

```mermaid
xychart-beta
    title "Capstone Verification Results"
    x-axis ["PASS", "FAIL", "Pending"]
    y-axis "Number of tests" 0 --> 20
    bar [20, 0, 0]
```

**Capstone Verification: PASS (20/20)**

**Automated Logic Tests: PASS (8/8)**

**TypeScript Checking: PASS**

**Physical WS28P Integration: CONFIRMED**

**Firmware Flashing: NOT PERFORMED**

#### 4.15.15 Current Capstone Status

| Activity | Result |
|---|---|
| 07A Capability Gate | PASS 8/8 |
| 07B Button Appliance | PASS 10/10 |
| 07C Dashboard Development | Completed |
| Local project preparation | PASS |
| Automated logic tests | PASS 8/8 |
| TypeScript checking | PASS |
| Runtime capability detection | PASS |
| Integrated Capstone verification | PASS 20/20 |
| Production build | Pending |
| Production preview | Pending |
| Firmware flashing | Not performed |

#### 4.15.16 Integrated Dashboard Architecture

```mermaid
flowchart TD
    A["Physical WS28P"]
    <--> B["Single USB Serial Session"]

    B <--> C["Original SDK and Protocol Codecs"]

    C --> D["Runtime BoardInfo"]
    C --> E["Battery telemetry"]
    C --> F["IMU telemetry"]
    C --> G["Button events"]

    D --> H["Capability manager"]
    D --> I["RTC monitor"]

    H --> J["Integrated Dashboard"]
    E --> J
    F --> J
    G --> J
    I --> J

    F --> K["Shake detector"]

    J --> L["Manual commands"]
    K --> M["Automatic Beep"]

    L --> N["Shared command guard"]
    M --> N

    N --> B
```

Application ใช้ BoardSession เพียงหนึ่งชุด

ข้อมูลจากเซนเซอร์ทุกชนิด
ผ่านระบบรับข้อมูลร่วมกัน

และใช้ Command Guard กลาง
สำหรับคำสั่งที่ต้องรอ ACK

#### 4.15.17 Discussion

ผลการพัฒนา Capstone
แสดงให้เห็นการบูรณาการความรู้
จาก Workshop ก่อนหน้า

Application สามารถรับข้อมูล
จากฮาร์ดแวร์จริงหลายประเภท

ตรวจสอบ Capability
และเลือกแสดงส่วนควบคุม
ตามความสามารถของบอร์ด

นอกจากนี้ยังสามารถประมวลผล
ข้อมูล IMU เป็นเหตุการณ์

และส่งคำสั่งกลับไปควบคุม Speaker

การใช้ Serial Session เดียว
ช่วยลดความซ้ำซ้อนของการเชื่อมต่อ

ส่วน Command Guard
ช่วยจัดการการส่งคำสั่งที่ต้องรอผลตอบกลับ

#### 4.15.18 Limitations

| Verification | Status |
|---|---|
| Integrated WS28P functionality | PASS |
| Runtime capability on WS28P | PASS |
| Physical ES3C28P integration | Not tested |
| Individual command ACK logs | Not recorded |
| Command latency | Not measured |
| Sensor accuracy calibration | Not performed |
| Long-duration stability | Not tested |
| Unexpected USB removal | Not separately verified |
| Concurrency under stress | Not tested |
| Volume NVS persistence | Not verified |
| Backlight NVS persistence | Not verified |
| Production build | Pending |
| Production preview | Pending |

ผลการทดลองยืนยันการทำงาน
ภายในขอบเขตกรณีทดสอบที่กำหนด

ยังไม่ได้ประเมินความทนทาน
ในระดับระบบอุตสาหกรรม

#### 4.15.19 Application to Digital Twin

```mermaid
flowchart LR
    A["Physical device"]
    --> B["Sensor and event data"]
    --> C["Digital representation"]

    C --> D["Application logic"]
    D --> E["Device command"]
    E --> A

    A --> F["Command response"]
    F --> C
```

Capstone Dashboard เป็นพื้นฐาน
สำหรับการพัฒนาระบบ Digital Twin

เนื่องจากมีการเชื่อมโยง
ข้อมูลจากฮาร์ดแวร์จริง

การแสดงสถานะในรูปแบบดิจิทัล
และการส่งคำสั่งควบคุมกลับไปยังอุปกรณ์

สามารถนำไปประยุกต์ใช้กับ

- IoT monitoring
- Industrial dashboards
- Robot monitoring
- Sensor-based automation
- Digital Twin applications

การทดลองครั้งนี้ยังไม่ได้สร้าง
แบบจำลองพฤติกรรมทางกายภาพ
ของอุปกรณ์อย่างสมบูรณ์

#### 4.15.20 Laboratory Conclusion

| Activity | Total Tests | Passed |
|---|---:|---:|
| 07A Capability Gate | 8 | 8 |
| 07B Button Appliance | 10 | 10 |
| 07C Integrated Dashboard | 20 | 20 |
| Total | 38 | 38 |

```mermaid
xychart-beta
    title "Workshop 07 Results"
    x-axis ["07A", "07B", "07C"]
    y-axis "Passed tests" 0 --> 20
    bar [8, 10, 20]
```

Workshop 07 สามารถดำเนินการทดลอง
ผ่านครบทั้ง 38 รายการ
ตาม Checklist ที่กำหนด

ชิ้นงาน Capstone สามารถสื่อสาร
กับบอร์ด WS28P จริง

รับข้อมูลเซนเซอร์และเหตุการณ์

ตรวจสอบ Runtime Capability

และควบคุม Speaker ได้

**Workshop 07: PASS (38/38)**

**Capstone Development Verification: PASS**

**Production Verification: PENDING**

**Firmware Flashing: NOT PERFORMED**

---
### 4.17 Final Production Verification

#### 4.17.1 Final Logic Tests

ดำเนินการทดสอบ Automated Logic Tests
ของ WS28P Smart Hardware Dashboard v0.1
ก่อนสร้าง Production Build

| Parameter | Actual Result |
|---|---:|
| Total tests | 8 |
| Passed | 8 |
| Failed | 0 |
| Cancelled | 0 |
| Skipped | 0 |
| Todo | 0 |
| Duration | 109.7208 ms |
| Exit code | 0 |

**Final Logic Tests: PASS (8/8)**

#### 4.17.2 Final TypeScript Verification

ตรวจสอบ TypeScript ด้วยคำสั่ง

```powershell
.\node_modules\.bin\tsc.cmd --noEmit
```

Actual exit code: 0

**TypeScript Checking: PASS**

#### 4.17.3 Production Preview Initial Issue

พบข้อผิดพลาดเมื่อเรียก Production Preview
ก่อนดำเนินการ Production Build

```text
Error: The directory "dist" does not exist.
Did you build your project?
```

| Verification | Result |
|---|---|
| Source Code Logic Tests | PASS |
| TypeScript Checking | PASS |
| Production Build | Not executed |
| dist/index.html | Not found |
| Production Preview | Blocked |

สาเหตุเกิดจากยังไม่ได้ดำเนินการ vp build

แนวทางแก้ไขคือดำเนินการ Production Build
ก่อนเปิด Production Preview

ไม่มีการแก้ไข Source Code
ไม่มีการติดตั้ง Dependency ซ้ำ
และไม่มีการ Flash Firmware

Resolution status: Pending verification.

---
##### Production Preview Recovery

หลังจากพบข้อผิดพลาด
เนื่องจากยังไม่มีโฟลเดอร์ dist

สามารถเปิด Production Preview
และใช้งาน Dashboard ได้สำเร็จ

| Verification | Actual Result |
|---|---|
| Production Preview | PASS |
| Production URL | http://127.0.0.1:4176/ |
| Dashboard rendering | PASS |
| Physical USB connection | PASS |
| Production Build raw output | Not recorded |
| Production Build exit code | Not recorded |

ปัญหาการเปิด Production Preview
ได้รับการแก้ไขในเชิงการใช้งานแล้ว

ยังต้องบันทึกรายละเอียด Build Output
เพิ่มเติมเพื่อให้หลักฐานครบถ้วน

Resolution status: FUNCTIONALLY RESOLVED.

##### Production Build Artifact Verification

ดำเนินการตรวจสอบไฟล์
ที่ได้จาก Production Build
ของ WS28P Smart Hardware Dashboard v0.1

ตรวจสอบไฟล์หลักด้วยคำสั่ง

```powershell
Test-Path .\dist\index.html
```

Actual result:

```text
True
```

ตรวจสอบรายการไฟล์ทั้งหมด

```powershell
Get-ChildItem .\dist -Recurse -File |
    Select-Object FullName, Length
```

###### Actual Production Files

| File | Size (bytes) | Size (KiB) |
|---|---:|---:|
| index.html | 3443 | 3.36 |
| assets/index-CiRCJf8K.js | 138877 | 135.62 |
| assets/index-CxN2y35N.css | 1767 | 1.73 |
| Total | 144087 | 140.71 |

###### Production Directory Structure

```text
dist/
├── index.html
└── assets/
    ├── index-CiRCJf8K.js
    └── index-CxN2y35N.css
```

###### Total Build Size Verification

```powershell
Get-ChildItem .\dist -Recurse -File |
    Measure-Object -Property Length -Sum
```

Actual output:

```text
Count    : 3
Sum      : 144087
Property : Length
```

###### Production Bundle Composition

| Component | Size (bytes) | Percentage |
|---|---:|---:|
| JavaScript | 138877 | 96.38% |
| HTML | 3443 | 2.39% |
| CSS | 1767 | 1.23% |

```mermaid
pie showData
    title Production Bundle Composition
    "JavaScript" : 138877
    "HTML" : 3443
    "CSS" : 1767
```

Production Application มีขนาดรวม
144087 bytes หรือประมาณ 140.71 KiB

เป็นขนาดไฟล์จริงก่อนการบีบอัด
สำหรับส่งข้อมูลผ่านเครือข่าย

###### PowerShell Command Issue

พบข้อผิดพลาดระหว่างตรวจสอบ
ขนาดไฟล์ Production

```text
A parameter cannot be found that matches
parameter name 'Sumcd'.
```

สาเหตุเกิดจากคำสั่ง PowerShell
สองคำสั่งถูกนำมาต่อกัน

แก้ไขโดยเรียก Measure-Object
ด้วยพารามิเตอร์ -Sum ที่ถูกต้อง

ผลการตรวจสอบครั้งถัดไปสำเร็จ

ข้อผิดพลาดดังกล่าวไม่เกี่ยวข้อง
กับ Source Code ของ Dashboard

###### Build Verification Summary

| Verification | Result |
|---|---|
| Production directory | Found |
| dist/index.html | PASS |
| JavaScript bundle | Found |
| CSS bundle | Found |
| Total production files | 3 |
| Total production size | 144087 bytes |
| Production Preview | PASS |
| Functional build outcome | Confirmed |
| Original build exit code | Not recorded |
| Build duration | Not recorded |
| Compressed transfer size | Not measured |
| Firmware flashing | Not performed |

การตรวจสอบไฟล์และการเปิด Production Preview
ยืนยันว่า Production Application
สามารถนำมาใช้งานได้

ไม่ได้บันทึก Raw Build Log
และ Exit Code จากคำสั่ง vp build

จึงไม่กำหนดระยะเวลา Build
หรือ Exit Code ขึ้นเอง

**Production Build Artifacts: PASS**

**Production Preview: PASS**

**PowerShell Command Issue: RESOLVED**



#### 4.17.4 Production Preview Verification

ดำเนินการทดลอง
WS28P Smart Hardware Dashboard v0.1
ผ่าน Production Preview

| Parameter | Actual Result |
|---|---|
| Production URL | http://127.0.0.1:4176/ |
| Secure Context | true |
| Web Serial API | true |
| Connection | open |
| Ready | true |
| Transport | USB Serial |
| Hardware model | ws28p |
| Firmware | robotos-fw/0.3.3 |
| Runtime Capability | 0x3C |

ตรวจสอบ Browser API ด้วยคำสั่ง

```javascript
console.table({
    secureContext: window.isSecureContext,
    webSerial: "serial" in navigator
});
```

Actual result:

| Property | Value |
|---|---|
| secureContext | true |
| webSerial | true |

Production Preview สามารถเข้าถึง
Web Serial API และเชื่อมต่อ
กับฮาร์ดแวร์จริงได้

#### 4.17.5 Actual Production Telemetry

##### Battery Telemetry

| Parameter | Sample 1 | Sample 2 |
|---|---:|---:|
| Battery percentage | 95% | 78% |
| Battery voltage | 4158 mV | 4008 mV |
| Voltage | 4.158 V | 4.008 V |
| Last received age | 5.1 s | 4.1 s |

ข้อมูลได้จากการแสดงผล
Production Dashboard จริง

ไม่ได้สอบเทียบแรงดัน
หรือวัดอัตราการคายประจุ

##### IMU Telemetry

| Parameter | Sample 1 | Sample 2 |
|---|---:|---:|
| X (m/s²) | -1.61 | 0.40 |
| Y (m/s²) | -1.48 | 1.26 |
| Z (m/s²) | -8.03 | -9.70 |
| Magnitude (m/s²) | 8.32 | 9.79 |
| Shake threshold | 23 | 23 |
| Shake count | 0 | 0 |
| Detector state | Armed | Armed |
| Automatic Beep | Off | Off |

##### Magnitude Verification

Sample 1:

$$
|a|=\sqrt{(-1.61)^2+(-1.48)^2+(-8.03)^2}
$$

$$
|a|\approx8.32\ m/s^2
$$

Sample 2:

$$
|a|=\sqrt{0.40^2+1.26^2+(-9.70)^2}
$$

$$
|a|\approx9.79\ m/s^2
$$

ผลคำนวณสอดคล้องกับค่าที่แสดง
บน Production Dashboard

```mermaid
xychart-beta
    title "Production IMU Telemetry"
    x-axis ["Sample 1", "Sample 2"]
    y-axis "Magnitude (m/s2)" 0 --> 12
    bar [8.32, 9.79]
```

##### Shake Detection State

กำหนด Threshold เท่ากับ 23 m/s²

$$
T_{rearm}=0.7\times23=16.1
$$

ทั้งสองตัวอย่างมี Magnitude
ต่ำกว่า Rearm Threshold

จึงสอดคล้องกับสถานะ Armed
และ Shake Count เท่ากับ 0

ยังไม่ได้บันทึกผลการตรวจจับ Shake
จากภาพการทดลอง Production รอบนี้

#### 4.17.6 RTC and Command Verification

##### Actual RTC Data

| Parameter | Actual Result |
|---|---|
| Board time UTC | 2026-12-12T06:38:37.377Z |
| Thailand time | 2026-12-12 13:38:37.377 |
| Synced | true |
| Last BoardInfo age | 25.1 seconds |

##### Actual Command ACK Records

| Timestamp UTC | Command | Return Code |
|---|---|---:|
| 06:38:44.857 | Beep (volume=10) | 0 |
| 06:38:45.772 | Chime (volume=10) | 0 |
| 06:39:00.155 | TimeSync | 0 |

Actual application log:

```text
2026-12-12T06:38:44.857Z
Beep (volume=10): rc=0 (ACK success)

2026-12-12T06:38:45.772Z
Chime (volume=10): rc=0 (ACK success)

2026-12-12T06:39:00.155Z
TimeSync: rc=0 (ACK success)
```

Production Application สามารถส่งคำสั่ง
และรับ Command ACK จาก Firmware ได้

เวลา BoardInfo ที่บันทึกไว้
เกิดขึ้นก่อน TimeSync ACK ล่าสุด

จึงยังต้องตรวจสอบ Readback
หลังการส่ง TimeSync เพิ่มเติม

##### Command Verification Boundary

| Verification | Status |
|---|---|
| Beep command ACK | PASS |
| Chime command ACK | PASS |
| TimeSync command ACK | PASS |
| Physical speaker response | Pending confirmation |
| RTC readback after latest Sync | Pending |
| NVS parameter persistence | Not verified |

#### 4.17.7 Connection and Browser Observations

##### Actual Connection Event Sequence

| Timestamp UTC | Event |
|---|---|
| 06:38:01.271 | Connection error |
| 06:38:14.321 | Connection open |
| 06:38:16.825 | BoardInfo received |

พบ Connection Error หนึ่งรายการ
ก่อนสามารถเชื่อมต่อได้สำเร็จ

ยังไม่ทราบสาเหตุของ Error

Application สามารถรับ BoardInfo
และส่งคำสั่งได้ภายหลัง Error ดังกล่าว

##### Browser Serial Blocklist

Chrome แสดงข้อความเกี่ยวกับ
Serial blocklist ของอุปกรณ์ Bluetooth

ข้อความดังกล่าวไม่ได้ขัดขวาง
การเชื่อมต่อ WS28P ผ่าน USB

ไม่ได้แก้ไข Browser Security
หรือ Serial blocklist

##### Console Verification

| Evidence | Status |
|---|---|
| Secure Context | PASS |
| Web Serial API | PASS |
| Bluetooth blocklist messages | Observed |
| Console error counter | 1 observed |
| Unexpected error classification | Pending |

ยังไม่สรุปว่า Browser Console
ปราศจาก Error ที่ไม่คาดหมาย

#### 4.17.8 Final Verification Results

ดำเนินการทดสอบ Production Application
ของ WS28P Smart Hardware Dashboard v0.1

ผ่าน Production Preview ที่

http://127.0.0.1:4176/

โดยใช้บอร์ด WS28P จริง
และ Firmware robotos-fw/0.3.3 เดิม

##### Final Test Results

| Test ID | Verification | Result |
|---|---|---|
| FINAL-T01 | Logic Tests | PASS |
| FINAL-T02 | Type Checking | PASS |
| FINAL-T03 | Production Build | Indirectly verified |
| FINAL-T04 | Build output inspection | PASS |
| FINAL-T05 | Production Preview | PASS |
| FINAL-T06 | Secure Context and Web Serial | PASS |
| FINAL-T07 | USB connection | PASS |
| FINAL-T08 | Runtime BoardInfo | PASS |
| FINAL-T09 | Battery telemetry | PASS |
| FINAL-T10 | IMU telemetry | PASS |
| FINAL-T11 | RTC sync and readback | PASS |
| FINAL-T12 | Physical button events | PASS |
| FINAL-T13 | Physical speaker and ACK | PASS |
| FINAL-T14 | Shake and Automatic Beep | PASS |
| FINAL-T15 | Disconnect and reconnect | PASS |
| FINAL-T16 | Browser console review | PASS |

##### Evidence Classification

| Evidence | Result |
|---|---|
| Automated logic tests | PowerShell output |
| Type checking | Exit code 0 |
| Production artifacts | PowerShell output |
| Production Preview | Browser observation |
| Runtime BoardInfo | Actual Dashboard data |
| Battery telemetry | Actual Dashboard data |
| IMU telemetry | Actual Dashboard data |
| Beep ACK | rc=0 recorded |
| Chime ACK | rc=0 recorded |
| TimeSync ACK | rc=0 recorded |
| Additional hardware tests | Experimenter confirmed |
| Final console review | Experimenter confirmed |
| Original build exit code | Not recorded |
| Build duration | Not recorded |

ผู้ทดลองยืนยันผลการทดลองเพิ่มเติม
ใน Production Preview ผ่านครบทุกกรณี

สำหรับ Production Build
มีหลักฐานจากไฟล์ที่สร้างขึ้น
และการใช้งาน Production Preview สำเร็จ

แต่ไม่ได้บันทึก Exit Code
ของคำสั่ง vp build โดยตรง

##### Final Verification Summary

| Result | Number |
|---|---:|
| Total planned tests | 16 |
| PASS | 15 |
| Indirectly verified | 1 |
| Unresolved failed tests | 0 |
| Pending functional tests | 0 |

```mermaid
xychart-beta
    title "Final Production Verification"
    x-axis ["PASS", "Indirect", "FAIL", "Pending"]
    y-axis "Number of tests" 0 --> 16
    bar [15, 1, 0, 0]
```

ผลการทดลองยืนยันว่า
Production Application สามารถทำงาน
ร่วมกับฮาร์ดแวร์จริงได้

ภายในขอบเขต Functional Checklist
ที่กำหนดไว้

**Production Build Artifacts: PASS**

**Production Preview: PASS**

**Physical Hardware Integration: PASS**

**Final Production Verification: COMPLETED**

**Firmware Flashing: NOT PERFORMED**
---

#### 4.17.9 Production Application Summary

##### Build Configuration

| Parameter | Actual Result |
|---|---|
| Application | WS28P Smart Hardware Dashboard |
| Version | 0.1 |
| Language | TypeScript |
| Development tool | Vite+ 1.4.0 |
| Production output | dist |
| Production URL | http://127.0.0.1:4176/ |
| Total files | 3 |
| Total size | 144087 bytes |
| Total size (KiB) | 140.71 |
| Type checking | PASS |
| Logic tests | PASS 8/8 |
| Final logic test duration | 109.7208 ms |

##### Production File Structure

```text
dist/
├── index.html
└── assets/
    ├── index-CiRCJf8K.js
    └── index-CxN2y35N.css
```

| File | Size (bytes) |
|---|---:|
| index.html | 3443 |
| index-CiRCJf8K.js | 138877 |
| index-CxN2y35N.css | 1767 |
| Total | 144087 |

```mermaid
pie showData
    title Production Application Size
    "JavaScript" : 138877
    "HTML" : 3443
    "CSS" : 1767
```

Production Application สามารถทำงาน
ผ่าน Local Preview Server

โดยไม่ต้องใช้ Development Server
สำหรับประมวลผล TypeScript ระหว่างใช้งาน

#### 4.17.10 Development and Production Comparison

| Feature | Development | Production |
|---|---|---|
| Application rendering | PASS | PASS |
| USB Serial connection | PASS | PASS |
| Runtime BoardInfo | PASS | PASS |
| Runtime capability detection | PASS | PASS |
| Battery telemetry | PASS | PASS |
| IMU telemetry | PASS | PASS |
| RTC synchronization | PASS | PASS |
| Physical button events | PASS | PASS |
| Speaker control | PASS | PASS |
| Shake detection | PASS | PASS |
| Automatic Beep | PASS | PASS |
| Disconnect and reconnect | PASS | PASS |

ผลการทดลองแสดงว่า
Application ที่ผ่าน Production Build
ยังคงสามารถทำงานร่วมกับฮาร์ดแวร์จริงได้

ภายในขอบเขตการทดสอบที่กำหนด

#### 4.17.11 Issues and Resolutions

| Issue | Cause or Observation | Resolution |
|---|---|---|
| prepare.ps1 blocked | RemoteSigned and downloaded file marker | Unblock-File |
| Production Preview failed initially | dist directory not found | Production artifacts generated |
| PowerShell Sumcd error | Incorrect command concatenation | Corrected command |
| Bluetooth serial blocklist | Chrome device filtering | USB Serial used normally |
| Initial connection error | Cause not established | Subsequent connection succeeded |
| Console error indicator | Observed during initial preview | Final review reported PASS |

ข้อผิดพลาดจาก PowerShell
ได้รับการแก้ไขแล้ว

Application สามารถเชื่อมต่อ
และทำงานได้ภายหลัง Connection Error

ยังไม่ได้ระบุ Root Cause
ของ Connection Error ครั้งแรก

ไม่มีการเปลี่ยน Execution Policy
ไม่มีการปิด Browser Security
ไม่มีการติดตั้ง Dependency ซ้ำ
และไม่มีการ Flash Firmware

#### 4.17.12 Final Production Conclusion

ดำเนินการตรวจสอบ Software
และ Production Application สำเร็จ

Application สามารถรับข้อมูล
จากฮาร์ดแวร์จริงหลายประเภท

ตรวจสอบ Runtime Capability
ประมวลผลเหตุการณ์จากเซนเซอร์
และส่งคำสั่งควบคุมอุปกรณ์

ใช้ Serial Session ร่วมกันเพียงหนึ่งชุด

ผลการทดสอบ Production
ผ่าน 15 รายการ

และยืนยันผล Build ทางอ้อมอีก 1 รายการ
จาก Production Artifacts
และการใช้งาน Preview สำเร็จ

ไม่พบกรณีทดสอบเชิงหน้าที่
ที่ยังไม่ได้รับการยืนยัน

**Final Logic Tests: PASS (8/8)**

**TypeScript Checking: PASS**

**Production Artifacts: PASS**

**Production Preview: PASS**

**Production Hardware Verification: PASS**

**Original Build Exit Code: NOT RECORDED**

**Production Verification: COMPLETED**

---
### 4.18 Week 04 Conclusion

#### 4.18.1 Laboratory Overview

Week 04: The Real Board

ศึกษาและทดลองการเชื่อมต่อ
Web Application กับฮาร์ดแวร์จริง

โดยใช้บอร์ด WS28P
ซึ่งใช้ ESP32-S3 เป็นหน่วยประมวลผล

ดำเนินการทดลองโดยใช้
Source Code ต้นฉบับของผู้สอน

และพัฒนา Application ต่อยอด
เป็น Capstone Project

#### 4.18.2 Hardware and Development Environment

| Parameter | Configuration |
|---|---|
| Hardware | WS28P |
| Microcontroller | ESP32-S3 |
| Firmware | robotos-fw/0.3.3 |
| Transport | USB Serial |
| Runtime capability | 0x3C |
| Operating system | Windows |
| Development language | TypeScript |
| UI development | React and Vanilla TypeScript |
| Development tool | Vite+ |
| Protocol | COBS, CRC16 and Protobuf |
| Firmware flashing | Not performed |

#### 4.18.3 Original Source References

- [ND02 Week 04 Course Documentation](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs/week04)

- [Firmware ESP32-S3 Workshop](https://github.com/drsanti/firmware-esp32-s3-workshop)

- [Hardware Interface Workshop](https://github.com/drsanti/hardware-interface-workshop)

Reference application commit:

cfd230299612fdb3a2806a4e8721b7819738f92b

Reference firmware source commit:

c701f3f

#### 4.18.4 Overall Workshop Results

| Workshop | Activity | Total | Passed |
|---|---|---:|---:|
| 01 | First Connect | 12 | 12 |
| 02 | Real Telemetry | 18 | 18 |
| 03 | Device Commands | 18 | 18 |
| 04 | Live Parameters and RTC | 38 | 38 |
| 05 | Physical Input Events | 24 | 24 |
| 06 | Motion Level and Shake Detection | 13 | 13 |
| 07 | Board-aware Dashboard | 38 | 38 |
| Total | Laboratory Checklist | 161 | 161 |

```mermaid
xychart-beta
    title "ND02 Week 04 Laboratory Results"
    x-axis ["W01", "W02", "W03", "W04", "W05", "W06", "W07"]
    y-axis "Passed tests" 0 --> 40
    bar [12, 18, 18, 38, 24, 13, 38]
```

#### 4.18.5 Final Verification Summary

| Verification Group | Total | PASS | Indirect |
|---|---:|---:|---:|
| Laboratory checklist | 161 | 161 | 0 |
| Final production checklist | 16 | 15 | 1 |
| Total verification records | 177 | 176 | 1 |

ผลรวมดังกล่าวเป็นจำนวนรายการตรวจสอบ
จากการทดลองในแต่ละรอบ

Final Production Verification
เป็นการทดสอบซ้ำบางความสามารถ
หลังสร้าง Production Application

จึงไม่ใช่จำนวนกรณีทดสอบ
ที่ไม่ซ้ำกันทั้งหมด

#### 4.18.6 Final Capstone Project

Project name:

**WS28P Smart Hardware Dashboard v0.1**

Project directory:

`labs/week04/ws28p-dashboard/`

##### Application Features

| Module | Verification |
|---|---|
| USB Serial connection | PASS |
| Single BoardSession | PASS |
| Runtime BoardInfo | PASS |
| Runtime capability detection | PASS |
| Battery monitoring | PASS |
| Three-axis IMU monitoring | PASS |
| Acceleration magnitude | PASS |
| Hardware RTC | PASS |
| RTC synchronization | PASS |
| Physical button events | PASS |
| Event history | PASS |
| Speaker control | PASS |
| Shake detection | PASS |
| Automatic Beep | PASS |
| Command busy guard | PASS |
| Disconnect and reconnect | PASS |

##### Capstone Architecture

```mermaid
flowchart TD
    A["Physical WS28P"]

    A <--> B["Single USB Serial Session"]

    B <--> C["COBS CRC16 Protobuf"]

    C --> D["BoardInfo"]
    C --> E["Battery"]
    C --> F["IMU"]
    C --> G["Button Events"]

    D --> H["Runtime Capability"]
    D --> I["Hardware RTC"]

    E --> J["Integrated Dashboard"]
    F --> J
    G --> J
    H --> J
    I --> J

    F --> K["Shake Detection"]
    K --> L["Automatic Action"]

    J --> M["Manual Commands"]

    L --> N["Shared Command Guard"]
    M --> N

    N --> B
```

#### 4.18.7 Learning Outcomes

จากการทดลองสามารถอธิบาย
และประยุกต์ใช้หลักการต่อไปนี้ได้

1. การเชื่อมต่อ Browser กับฮาร์ดแวร์
   ผ่าน Web Serial API

2. การรับและถอดรหัส Binary Protocol

3. การตรวจสอบ Hardware Model
   และ Firmware Version

4. การตรวจสอบ Hardware Capability
   ด้วย Bitmask

5. การรับข้อมูล Battery และ IMU

6. การควบคุม Speaker
   ผ่าน Command และ ACK

7. การปรับ Live DSP Parameters

8. การตั้งเวลาและอ่าน Hardware RTC

9. การรับ Physical Button Events

10. การควบคุมแบบ Event-driven

11. การประมวลผล Threshold
    และ Hysteresis

12. การออกแบบ Board-aware Dashboard

13. การจัดการ Single Serial Session

14. การทดสอบ Software Logic

15. การสร้าง Production Application

#### 4.18.8 Learning Progression

```mermaid
flowchart TD
    A["Week 01: Web Application"]
    --> B["Week 02: Hardware Access and TypeScript"]

    B --> C["Week 03: Browser Hardware Communication"]

    C --> D["Week 04: Real Hardware"]

    D --> E["Telemetry and Device Commands"]

    E --> F["Event-driven Control"]

    F --> G["Board-aware Dashboard"]

    G --> H["Production Application"]
```

การทดลอง Week 04
เป็นการนำความรู้จากสัปดาห์ก่อนหน้า
มาประยุกต์ใช้กับฮาร์ดแวร์จริง

จากการแสดงข้อมูลบน Web Application
ไปสู่การรับข้อมูลเซนเซอร์จริง

การประมวลผลเหตุการณ์

และการส่งคำสั่งควบคุมอุปกรณ์

#### 4.18.9 Application to Digital Twin

```mermaid
flowchart LR
    A["Physical Hardware"]
    --> B["Sensor and Event Data"]

    B --> C["Digital Representation"]

    C --> D["Application Decision"]

    D --> E["Control Command"]

    E --> A

    A --> F["Command ACK"]

    F --> C
```

Capstone Dashboard แสดงหลักการ
เชื่อมโยงข้อมูลระหว่างฮาร์ดแวร์จริง
กับ Application

สามารถใช้เป็นพื้นฐาน
สำหรับการพัฒนาระบบ Digital Twin
และระบบควบคุมอัตโนมัติ

อย่างไรก็ตาม ยังไม่ได้พัฒนา
แบบจำลองพฤติกรรมทางกายภาพ
หรือระบบ Simulation ที่สมบูรณ์

จึงจัดเป็นพื้นฐานของระบบ Digital Twin
ในด้านการเชื่อมโยงข้อมูลและการควบคุม

#### 4.18.10 Limitations

| Item | Status |
|---|---|
| Volume NVS persistence | Not verified |
| Backlight NVS persistence | Not verified |
| RTC retention | Reported PASS |
| RTC drift and accuracy | Not measured |
| Microphone Level Meter | Adapted to IMU |
| RGB LED hardware | Not supported on WS28P |
| Physical ES3C28P testing | Not performed |
| Sensor calibration | Not performed |
| Command latency | Not measured |
| Long-duration stability | Not tested |
| USB removal robustness | Not separately verified |
| Stress concurrency | Not tested |
| Initial connection error root cause | Not established |
| Original Build Exit Code | Not recorded |
| Build duration | Not recorded |

ผลการทดลองครอบคลุม
ความสามารถของบอร์ด WS28P
ตามแผนการทดลองที่ปรับไว้

ไม่ได้ยืนยันการจัดเก็บ Volume
และ Backlight ลง NVS

การทดลอง RTC Retention
ไม่สามารถใช้แทนหลักฐานดังกล่าวได้

#### 4.18.11 Final Reflection

จากการทดลองพบว่า
การพัฒนา Application ที่เชื่อมต่อฮาร์ดแวร์
จำเป็นต้องเข้าใจทั้งการสื่อสารข้อมูล

การจัดการสถานะของการเชื่อมต่อ
และความสามารถของอุปกรณ์แต่ละรุ่น

การส่งคำสั่งสำเร็จ
ไม่ได้หมายความว่าอุปกรณ์
ตอบสนองทางกายภาพตามที่ต้องการเสมอไป

จึงต้องตรวจสอบทั้ง Command ACK
และผลที่เกิดขึ้นกับฮาร์ดแวร์จริง

การพัฒนา Capstone ช่วยให้เข้าใจ
การรวมข้อมูลเซนเซอร์หลายประเภท
และการจัดการคำสั่งผ่าน Session เดียว

ความรู้ที่ได้รับสามารถนำไปต่อยอด
กับระบบ IoT ระบบอัตโนมัติ
และการพัฒนา Digital Twin ได้

#### 4.18.12 Final Status

| Verification | Result |
|---|---|
| Laboratory checklist | PASS 161/161 |
| Capstone verification | PASS 20/20 |
| Automated logic tests | PASS 8/8 |
| TypeScript checking | PASS |
| Production artifacts | PASS |
| Production preview | PASS |
| Final production checklist | 15 PASS + 1 indirect |
| Physical hardware integration | PASS |
| Volume and Backlight NVS Persistence | Not verified |
| Firmware flashing | Not performed |
| Git commit | Completed |
| GitHub push | Completed |
| GitHub repository verification | PASS 8/8 |

**ND02 Week 04 Adapted Laboratory: COMPLETED**

**WS28P Smart Hardware Dashboard v0.1: COMPLETED**

**Production Application: VERIFIED**

**GitHub Publication: CONFIRMED BY EXPERIMENTER**

**Original NVS Persistence Objective: NOT FULLY VERIFIED**
#### 4.18.13 GitHub Publication and Repository Verification

ดำเนินการจัดเก็บผลงาน Week 04
ใน Repository ของ ND02 Mini-Project 01

ครอบคลุมเอกสารการทดลอง
Source Code ของ Capstone Dashboard
และ Automated Logic Tests

##### Actual GitHub Verification

| Test ID | Verification | Result |
|---|---|---|
| GH-W04-T01 | Week 04 README content | PASS |
| GH-W04-T02 | Markdown tables and Mermaid | PASS |
| GH-W04-T03 | Dashboard project directory | PASS |
| GH-W04-T04 | Source code and logic tests | PASS |
| GH-W04-T05 | Source preparation script | PASS |
| GH-W04-T06 | Dependency and build exclusions | PASS |
| GH-W04-T07 | Original SDK and codec exclusions | PASS |
| GH-W04-T08 | Local and remote commit matching | PASS |

##### Published Project Structure

```text
labs/week04/ws28p-dashboard/
├── .gitignore
├── README.md
├── index.html
├── main.ts
├── logic.ts
├── style.css
├── prepare.ps1
├── tsconfig.json
├── vite.config.ts
└── tests/
    └── logic.test.mjs
```

โครงสร้างข้างต้นแสดงไฟล์หลัก
ของชิ้นงานที่พัฒนาขึ้น

SDK และ Protocol Codec
ต้นฉบับของผู้สอนสามารถเตรียมใหม่
ผ่าน prepare.ps1

โดยอ้างอิง Git Commit

cfd230299612fdb3a2806a4e8721b7819738f92b

ไม่ได้เผยแพร่ node_modules, dist
หรือสำเนา SDK และ Codec
ที่เตรียมจากต้นฉบับ

##### Publication Summary

| Parameter | Result |
|---|---|
| Git commit | Completed |
| GitHub push | Completed |
| Repository verification | PASS 8/8 |
| Local and remote commit | Matching |
| Exact portfolio commit SHA | Not recorded |
| Evidence source | Experimenter confirmation |

**GitHub Verification: PASS (8/8)**

**Week 04 Publication: COMPLETED**

#### 4.18.14 Week 04 Final Completion

ดำเนินการทดลอง Week 04
ตามแผนที่ปรับให้เหมาะสมกับ WS28P สำเร็จ

รวมถึงการพัฒนา Capstone Dashboard
การทดลองกับฮาร์ดแวร์จริง
การตรวจสอบ Production Application
และการเผยแพร่ Source Code บน GitHub

ยังคงข้อจำกัดเกี่ยวกับ
Volume และ Backlight NVS Persistence
ที่ไม่ได้รับการยืนยัน

**Week 04: COMPLETED WITH DOCUMENTED LIMITATIONS**

**Next: Week 05**

---


---
## Week 05

### Self-learning and Mini-Project Integration

### 5.1 Introduction

Week 05 เป็นช่วงการเรียนรู้ด้วยตนเอง
เพื่อทบทวนและสังเคราะห์ความรู้
สำหรับจัดทำ Mini-Project 01

ศึกษาหลักการทำงานของ Source Code
และสถาปัตยกรรมของ Application

โดยเชื่อมโยงกับผลการทดลองจริง
จาก Week 01 ถึง Week 04

### 5.2 Original Course References

- [ND02 Course Schedule](https://github.com/drsanti/kmutt-nd69/blob/main/Schedule/ND2.md)

- [ND02 Course Documents](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/README.md)

- [Mini-Project 01 Requirements](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week06/README.md)

- [Hardware Interface Workshop](https://github.com/drsanti/hardware-interface-workshop)

Reference application commit:

cfd230299612fdb3a2806a4e8721b7819738f92b

### 5.3 Original Course Document Verification

| Verification | Result |
|---|---|
| Online course schedule | Reviewed |
| Session 5 topic | Mini-Project 1 self-study |
| Session 5 date | 2026-11-07 |
| ND02 course index | Reviewed |
| Week 05 direct index link | Not found |
| Online Week 05 README | Not accessible |
| Local Week 05 documents | Pending inspection |
| Week 06 Mini-Project requirements | Reviewed |

ยังไม่สามารถยืนยันรายละเอียด
Workshop เฉพาะของ Week 05

กิจกรรมทบทวนที่กำหนดเพิ่มเติม
จึงเป็น Proposed Self-learning Activities

### 5.4 Learning Objectives

- เข้าใจโครงสร้าง Application
- เข้าใจ Communication Layer
- เข้าใจการจัดการ Connection State
- เข้าใจ Protocol Codec
- เข้าใจ Runtime Capability
- เข้าใจ Command Acknowledgement
- วิเคราะห์ผลการทดลองและข้อจำกัด
- สังเคราะห์ความรู้สำหรับ Mini-Project

### 5.5 Proposed Self-learning Activities

| Activity | Topic |
|---|---|
| 01 | Original Source Code Review |
| 02 | Communication Architecture |
| 03 | Application State Management |
| 04 | Sensor-to-Actuator Control |
| 05 | Software Testing |
| 06 | AI-assisted Development |
| 07 | Mini-Project Integration |

กิจกรรมข้างต้นเป็นแผนการทบทวน
ที่จัดทำเพิ่มเติมสำหรับ Learning Portfolio

ไม่ใช่รายการ Workshop ต้นฉบับ
ที่ได้รับการยืนยันจากผู้สอน

### 5.6 Previous Learning Evidence

| Week | Topic | Status |
|---|---|---|
| 01 | Web Dashboard | Completed |
| 02 | Hardware Access and TypeScript | Completed |
| 03 | Browser Hardware Communication | Completed |
| 04 | Real Hardware Integration | Completed |

ใช้ชิ้นงาน WS28P Smart Hardware Dashboard
เป็นกรณีศึกษาสำหรับ Week 05

### 5.7 Workshop 01: Original Source Code Review

#### 5.7.1 Original Source Architecture

| Layer | Responsibility |
|---|---|
| User Interface | Display and user interaction |
| Application Logic | State and decision making |
| BoardSession | Hardware connection |
| Frame Codec | Binary framing |
| Payload Codec | Protobuf encoding and decoding |
| Physical Board | Sensor and actuator operation |

```mermaid
flowchart TD
    A["User Interface"]
    <--> B["Application Logic"]
    B <--> C["BoardSession"]
    C <--> D["Frame and Payload Codec"]
    D <--> E["USB Serial or BLE"]
    E <--> F["Physical Hardware"]
```

#### 5.7.2 Source Code References

| Source | Responsibility |
|---|---|
| ex10-web-serial/main.ts | Application and UI |
| sdk/session.ts | Session management |
| sdk/browser.ts | Browser capability |
| sdk/caps.ts | Hardware capability |
| sdk/wire/frame.ts | Frame handling |
| sdk/wire/boardInfo.ts | Board identity decoding |
| sdk/wire/sfx.ts | Speaker commands |

#### 5.7.3 Connection State

```mermaid
flowchart TD
    A["Idle"] --> B["Picking"]
    B --> C["Open"]
    C --> D["Open and ready"]
    D --> E["BoardInfo received"]
    E --> F["Application active"]
    F --> A
    B --> A
```

Ready เป็นสถานะความพร้อม
ที่แยกจาก Connection Status

Application ต้องตรวจสอบข้อมูลบอร์ด
ก่อนเปิดใช้งานส่วนควบคุมที่เกี่ยวข้อง

#### 5.7.4 Command Acknowledgement

```mermaid
sequenceDiagram
    participant A as Application
    participant S as BoardSession
    participant B as Physical Board

    A->>S: Command
    S->>B: Encoded Frame
    B-->>S: Command ACK
    S-->>A: Return Code
```

Command ACK เป็นผลตอบกลับ
จากการประมวลผลคำสั่ง

ไม่สามารถใช้แทนการตรวจสอบ
Physical Output หรือ NVS Persistence
#### 5.7.5 Local Source Review Results

ดำเนินการศึกษาเอกสารและ Source Code
ต้นฉบับของผู้สอน

รวมถึงเปรียบเทียบกับ Source Code
ของ WS28P Smart Hardware Dashboard v0.1

| Test ID | Verification | Result |
|---|---|---|
| W05-01-T01 | Inspect local course documents | PASS |
| W05-01-T02 | Verify original application commit | PASS |
| W05-01-T03 | Inspect original SDK structure | PASS |
| W05-01-T04 | Review ex10 application source | PASS |
| W05-01-T05 | Review BoardSession source | PASS |
| W05-01-T06 | Review ACK implementation | PASS |
| W05-01-T07 | Review Capstone source | PASS |
| W05-01-T08 | Compare original and derived application | PASS |

##### Review Summary

| Parameter | Result |
|---|---|
| Total review items | 8 |
| Completed | 8 |
| Pending | 0 |
| Reported completion rate | 100% |
| Local document output | Not recorded |
| Detailed source inspection output | Not recorded |
| Evidence | Learner confirmation |

#### 5.7.6 Learning Reflection

จากการศึกษา Source Code
สามารถอธิบายการแบ่งหน้าที่ระหว่าง
User Interface, Application Logic,
Communication Layer และ Protocol Codec

เข้าใจการใช้ BoardSession
สำหรับจัดการการเชื่อมต่อฮาร์ดแวร์

และการรับส่งข้อมูลผ่าน Frame
ที่มี Message Type และ Sequence Number

การเปรียบเทียบกับ Capstone
ช่วยให้เห็นแนวทางนำ SDK ต้นฉบับ
มาประยุกต์ใช้กับ Application
ที่รับข้อมูลจากเซนเซอร์หลายประเภท

การตรวจสอบ Command ACK
ต้องแยกจากการสังเกต Physical Output
และการตรวจสอบ Parameter Persistence

#### 5.7.7 Workshop Conclusion

ดำเนินการศึกษาและทบทวน Source Code
ครบทั้ง 8 รายการตามที่กำหนด

ไม่ได้บันทึกผลการอ่าน Source Code
รายบรรทัดเพิ่มเติม

ผลการศึกษาจึงอ้างอิง
การยืนยันจากผู้ศึกษา

**Source Code Review: REPORTED PASS (8/8)**

**Dependency Installation: NOT PERFORMED**

**Firmware Flashing: NOT PERFORMED**

### 5.8 Workshop 02: Communication Architecture

#### 5.8.1 Introduction

ศึกษาสถาปัตยกรรมการสื่อสารข้อมูล
ระหว่าง Web Application และ Embedded Device

โดยใช้ Protocol Codec
ต้นฉบับของผู้สอน

ทำการทดลอง Encoding และ Decoding
โดยไม่เชื่อมต่อฮาร์ดแวร์

กิจกรรมนี้เป็น Self-learning Activity
สำหรับทบทวนความรู้จาก Week 03 และ Week 04

#### 5.8.2 Learning Objectives

- เข้าใจ Binary Communication
- เข้าใจหน้าที่ของ Protobuf
- เข้าใจ COBS Encoding และ Decoding
- เข้าใจ CRC16 Error Detection
- เข้าใจ Binary Frame Structure
- เข้าใจ Streaming Frame Decoder
- สามารถทดลอง Protocol Codec
- สามารถอธิบายการปฏิเสธข้อมูลที่เสียหาย

#### 5.8.3 Original Source References

Repository:

[hardware-interface-workshop](https://github.com/drsanti/hardware-interface-workshop)

Reference commit:

cfd230299612fdb3a2806a4e8721b7819738f92b

| File | Responsibility |
|---|---|
| sdk/wire/frame.ts | Frame encoding and streaming decoding |
| sdk/wire/cobs.ts | COBS encoding and decoding |
| sdk/wire/crc16.ts | CRC-16/XMODEM calculation |

ใช้ Source Code ต้นฉบับที่เตรียมไว้
ใน Capstone Project ของ Week 04

ไม่ได้แก้ไข Protocol Codec

#### 5.8.4 Communication Architecture

```mermaid
flowchart TD
    A["Application data"]
    --> B["Protobuf payload"]

    B --> C["Binary frame"]
    C --> D["CRC16"]
    D --> E["COBS encoding"]

    E --> F["USB Serial or BLE"]

    F --> G["COBS decoding"]
    G --> H["CRC verification"]
    H --> I["Payload decoding"]
    I --> J["Application state"]
```

การสื่อสารประกอบด้วย
Transport Layer, Framing Layer
และ Payload Encoding

แต่ละส่วนทำหน้าที่แตกต่างกัน

#### 5.8.5 Binary Frame Structure

| Field | Size |
|---|---:|
| Message Type | 1 byte |
| Sequence Number | 2 bytes |
| Payload Length | 2 bytes |
| Payload | N bytes |
| CRC16 | 2 bytes |

Frame body length:

$$
L=7+N
$$

Sequence Number, Payload Length
และ CRC16 ใช้ Little-endian

On-wire structure:

```text
0x00 | COBS encoded frame body | 0x00
```

#### 5.8.6 CRC16 Error Detection

Source Code ใช้ CRC-16/XMODEM

| Parameter | Value |
|---|---|
| Polynomial | 0x1021 |
| Initial value | 0x0000 |
| Standard test input | 123456789 |
| Expected CRC | 0x31C3 |

CRC16 ใช้ตรวจจับความผิดพลาด
ของข้อมูลใน Frame

ไม่ได้ทำหน้าที่แก้ไขข้อมูลที่เสียหาย

#### 5.8.7 COBS Encoding and Decoding

Synthetic input:

```text
17, 0, 34, 0, 51
```

Expected encoded data:

```text
2, 17, 2, 34, 2, 51
```

Expected decoded data:

```text
17, 0, 34, 0, 51
```

COBS ทำให้ข้อมูลที่เข้ารหัส
ไม่มีค่า 0x00 ภายใน

จึงสามารถใช้ 0x00
เป็น Frame Delimiter ได้

#### 5.8.8 Synthetic Frame Experiment

| Parameter | Test Value |
|---|---|
| Message Type | 0x7E |
| Sequence | 42 |
| Payload | 10, 0, 20, 30 |
| Payload length | 4 bytes |
| Frame body length | 11 bytes |

ข้อมูลที่ใช้เป็น Synthetic Test Data

ไม่ใช่ข้อมูลจากบอร์ดจริง
หรือคำสั่งที่ส่งไปยัง Firmware

#### 5.8.9 Streaming Frame Decoder

```mermaid
sequenceDiagram
    participant S as Data Stream
    participant D as FrameDecoder
    participant A as Application

    S->>D: Partial frame
    Note over D: Store incomplete bytes
    S->>D: Remaining bytes
    D->>D: Validate length and CRC
    D->>A: Valid complete frame
```

FrameDecoder สามารถเก็บข้อมูล
ที่ยังไม่ครบ Frame ไว้ชั่วคราว

และส่งคืน Frame
เมื่อได้รับข้อมูลครบและผ่านการตรวจสอบ

#### 5.8.10 Corrupted Frame Verification

```mermaid
flowchart TD
    A["Encoded frame"]
    --> B["Change one payload byte"]

    B --> C["Keep original CRC"]
    C --> D["COBS encode again"]
    D --> E["FrameDecoder"]

    E --> F{"CRC valid?"}
    F -->|Yes| G["Accept"]
    F -->|No| H["Reject"]
```

การทดลองเปลี่ยนข้อมูล Payload
โดยไม่คำนวณ CRC ใหม่

เพื่อศึกษาการปฏิเสธข้อมูล
ที่ไม่ผ่านการตรวจสอบ

#### 5.8.11 Experimental Environment

| Parameter | Configuration |
|---|---|
| Application | WS28P Smart Hardware Dashboard |
| Development URL | localhost:5176 |
| Runtime | Chrome browser |
| Tools | Existing Vite+ |
| Test execution | Browser Developer Console |
| Codec | Original instructor SDK |
| Physical board connection | Not required |
| Dependency installation | Not performed |
| Firmware flashing | Not performed |

#### 5.8.12 Actual Protocol Test Results

ดำเนินการทดลอง Protocol Codec
ต้นฉบับของผู้สอนผ่าน Browser Console

ใช้ WS28P Smart Hardware Dashboard
เป็นสภาพแวดล้อมสำหรับการทดลอง

Development URL: http://localhost:5176/

##### Actual CRC16 Results

| Parameter | Original | Modified |
|---|---|---|
| Input | 123456789 | 123456788 |
| CRC16 decimal | 12739 | 8674 |
| CRC16 hexadecimal | 0x31C3 | 0x21E2 |
| Different | - | true |

ผล CRC16 ของข้อมูลต้นฉบับ
ตรงกับ Standard Test Vector

เมื่อเปลี่ยนข้อมูล
ค่า CRC เปลี่ยนแปลงตามข้อมูลที่ใช้ทดสอบ

##### Actual COBS Results

```text
Original:      [17, 0, 34, 0, 51]
Encoded:       [2, 17, 2, 34, 2, 51]
Decoded:       [17, 0, 34, 0, 51]
Contains zero: false
Round trip:    true
```

| Verification | Actual Result |
|---|---|
| Original data length | 5 bytes |
| Encoded data length | 6 bytes |
| Decoded data length | 5 bytes |
| Zero byte in encoded data | false |
| Data recovery | true |

สามารถถอดรหัสข้อมูล
กลับเป็นข้อมูลต้นฉบับได้ครบถ้วน

##### Actual Automated Protocol Test Results

| Test ID | Verification | Result |
|---|---|---|
| W05-02-T01 | CRC16 standard vector | PASS |
| W05-02-T02 | CRC detects changed input | PASS |
| W05-02-T03 | COBS removes zero delimiters | PASS |
| W05-02-T04 | COBS round trip | PASS |
| W05-02-T05 | Frame delimiters | PASS |
| W05-02-T06 | Frame encode/decode | PASS |
| W05-02-T07 | Fragmented frame recovery | PASS |
| W05-02-T08 | Multiple frames | PASS |
| W05-02-T09 | Corrupted frame rejected | PASS |
| W05-02-T10 | Recovery after corrupted frame | PASS |

##### Actual Browser Console Summary

```text
Protocol tests: 10/10
Hardware commands sent: 0
```

##### Test Summary

| Parameter | Actual Result |
|---|---:|
| Total tests | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass rate | 100% |
| Hardware commands sent | 0 |

```mermaid
xychart-beta
    title "Week 05 Protocol Verification"
    x-axis ["CRC16", "COBS", "Binary Frame"]
    y-axis "Passed tests" 0 --> 6
    bar [2, 2, 6]
```

#### 5.8.13 Discussion

ผลการทดลองแสดงให้เห็นว่า
Protocol Codec ต้นฉบับสามารถเข้ารหัส
และถอดรหัสข้อมูลได้ตามกรณีที่กำหนด

CRC16 สามารถตรวจจับ
การเปลี่ยนแปลงข้อมูลในกรณีที่ทดลอง

COBS สามารถเข้ารหัสข้อมูล
โดยไม่มี Zero Byte ภายใน

FrameDecoder สามารถจัดการ
ข้อมูลที่แบ่งเป็นหลายช่วง

รวมถึงกรณีที่ได้รับหลาย Frame
ภายในข้อมูลชุดเดียวกัน

เมื่อได้รับ Frame ที่ CRC ไม่ถูกต้อง
Decoder สามารถปฏิเสธ Frame ดังกล่าว

และรับ Frame ที่ถูกต้องในครั้งถัดไปได้

ผลการทดลองช่วยให้เข้าใจกลไก
การสื่อสารของ Dashboard
ที่พัฒนาขึ้นใน Week 04

#### 5.8.14 Limitations

| Verification | Status |
|---|---|
| CRC16 standard vector | PASS |
| COBS round trip | PASS |
| Fragmented frame | PASS |
| Multiple frames | PASS |
| Selected corruption rejection | PASS |
| Decoder recovery | PASS |
| Physical serial transmission | Not tested |
| Physical BLE transmission | Not tested |
| Transmission latency | Not measured |
| Bit error rate | Not measured |
| Protobuf message semantics | Not tested |
| Exhaustive corruption testing | Not performed |

การทดลองใช้ Synthetic Data

ไม่ได้ส่งข้อมูลไปยังบอร์ดจริง
และไม่ได้ทดสอบความผิดพลาดทุกประเภท

#### 5.8.15 Laboratory Conclusion

Workshop 02 ศึกษา Communication Architecture
โดยใช้ Protocol Codec ต้นฉบับของผู้สอน

ผลการทดลองผ่านครบทั้ง 10 รายการ

สามารถอธิบายหน้าที่ของ CRC16, COBS
Binary Frame และ Streaming Decoder ได้

**Offline Protocol Verification: PASS (10/10)**

**Hardware Commands Sent: 0**

**Original Protocol Codec Modification: NOT PERFORMED**

**Dependency Installation: NOT PERFORMED**

**Firmware Flashing: NOT PERFORMED**

---
### 5.9 Workshop 03: Application State Management

#### 5.9.1 Introduction

ศึกษาการจัดการสถานะของ Application
ที่เชื่อมต่อกับ Embedded Device

โดยใช้ BoardSession และ Capability
จาก Source Code ต้นฉบับของผู้สอน

ร่วมกับ Application State
ของ WS28P Smart Hardware Dashboard

#### 5.9.2 Learning Objectives

- เข้าใจ Connection State
- เข้าใจ Session Ready Flag
- เข้าใจ Runtime BoardInfo
- เข้าใจ Capability Bitmask
- เข้าใจ Conditional UI Rendering
- เข้าใจ Command Busy Guard
- สามารถตรวจสอบ DOM State
- สามารถทดสอบ Application Logic

#### 5.9.3 Source Code References

Original repository:

[hardware-interface-workshop](https://github.com/drsanti/hardware-interface-workshop)

Reference commit:

cfd230299612fdb3a2806a4e8721b7819738f92b

| File | Source | Responsibility |
|---|---|---|
| sdk/session.ts | Instructor | Session management |
| sdk/caps.ts | Instructor | Capability checking |
| main.ts | Capstone | Application state |
| logic.ts | Capstone | Application guards |
| index.html | Capstone | UI structure |

#### 5.9.4 Connection State

| Status | Description |
|---|---|
| idle | Not connected |
| picking | Selecting an interface |
| open | Transport opened |
| error | Connection error |

Ready เป็น Boolean Flag
ที่แยกจาก Connection Status

USB Serial settle time:

2500 milliseconds

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Picking: Connect
    Picking --> Idle: Cancel
    Picking --> Open: Port opened
    Picking --> Error: Failed
    Open --> Idle: Disconnect
    Error --> Picking: Connect again
```

#### 5.9.5 Application State Variables

| Variable | Responsibility |
|---|---|
| board | Serial session |
| info | Runtime BoardInfo |
| busy | Pending command state |
| transitioning | Connection transition |
| generation | Connection lifecycle identity |
| armed | Shake detection state |
| lastImu | Latest IMU reception time |
| lastBattery | Latest battery reception time |

Application State ใช้ควบคุม
การแสดงผลและสิทธิ์การส่งคำสั่ง

#### 5.9.6 Runtime Capability

| Capability | Bit | WS28P | ES3C28P |
|---|---|---|---|
| LED | 0x01 | No | Yes |
| MIC | 0x02 | No | Yes |
| IMU | 0x04 | Yes | No |
| RTC | 0x08 | Yes | No |
| BATT | 0x10 | Yes | Yes |
| BTN | 0x20 | Yes | Yes |

WS28P capability mask:

0x3C

ES3C28P capability mask:

0x33

ใช้ Bitwise AND
ตรวจสอบ Feature แต่ละรายการ

เมื่อยังไม่มี BoardInfo
จะถือว่า Capability ยังไม่ทราบ

#### 5.9.7 Command Eligibility

```mermaid
flowchart TD
    A["Command request"]
    --> B{"Application ready?"}

    B -->|No| X["Block command"]
    B -->|Yes| C{"Hardware is WS28P?"}

    C -->|No| X
    C -->|Yes| D{"Command busy?"}

    D -->|Yes| X
    D -->|No| E["Allow command"]
```

Application ตรวจสอบ
ความพร้อมของ Session

รุ่นฮาร์ดแวร์ และ Busy State
ก่อนอนุญาตให้ส่งคำสั่ง

คำสั่ง TimeSync
ต้องตรวจสอบ CAP.RTC เพิ่มเติม

#### 5.9.8 State Cleanup

เมื่อยกเลิกการเชื่อมต่อ

Application จะล้าง BoardInfo
ข้อมูล Battery และ IMU
ข้อมูล RTC และประวัติปุ่ม

รวมถึงปิด Automatic Beep

เพื่อป้องกันการนำข้อมูลเก่า
มาแสดงเป็นข้อมูลสด

#### 5.9.9 Experimental Environment

| Parameter | Configuration |
|---|---|
| Application | WS28P Smart Hardware Dashboard |
| Development URL | localhost:5176 |
| Runtime | Chrome |
| Test execution | Browser Console |
| Instructor SDK | Existing local copy |
| Physical board | Not required |
| Hardware commands | Not sent by test script |
| Dependency installation | Not performed |
| Firmware flashing | Not performed |

#### 5.9.10 Actual Application State Test Results

ดำเนินการทดลอง Application State Management
โดยใช้ SDK ต้นฉบับของผู้สอน
ร่วมกับ WS28P Smart Hardware Dashboard v0.1

ทดลองผ่าน Browser Console
และตรวจสอบพฤติกรรมของ User Interface

##### Automated State Test Results

| Test ID | Verification | Result |
|---|---|---|
| W05-03-T01 | Original BoardSession initial state | PASS |
| W05-03-T02 | Dashboard idle state | PASS |
| W05-03-T03 | Hardware panels hidden | PASS |
| W05-03-T04 | Disconnected command controls | PASS |
| W05-03-T05 | Missing identity denies capabilities | PASS |
| W05-03-T06 | WS28P capability agreement | PASS |
| W05-03-T07 | ES3C28P capability agreement | PASS |
| W05-03-T08 | Not ready blocks commands | PASS |
| W05-03-T09 | Unknown model blocks commands | PASS |
| W05-03-T10 | Wrong board blocks commands | PASS |
| W05-03-T11 | Busy state blocks commands | PASS |
| W05-03-T12 | Ready WS28P permits command | PASS |

##### Manual State Test

| Test ID | Verification | Result |
|---|---|---|
| W05-03-T13 | Cancel picker and return to idle | PASS |

##### Command Eligibility Verification

| Scenario | Expected permission | Reported result |
|---|---|---|
| Session not ready | Blocked | PASS |
| Unknown hardware model | Blocked | PASS |
| ES3C28P model | Blocked | PASS |
| Command busy | Blocked | PASS |
| Ready WS28P without busy command | Allowed | PASS |

การปฏิเสธคำสั่งสำหรับ ES3C28P
เป็นข้อกำหนดของ Capstone รุ่นปัจจุบัน

ไม่ได้หมายความว่าบอร์ด ES3C28P
ไม่สามารถรองรับคำสั่งควบคุมอุปกรณ์ได้

##### Test Summary

| Parameter | Result |
|---|---:|
| Automated tests | 12 |
| Automated tests passed | 12 |
| Manual tests | 1 |
| Manual tests passed | 1 |
| Total tests | 13 |
| Reported passed | 13 |
| Reported failed | 0 |
| Reported pass rate | 100% |

```mermaid
xychart-beta
    title "Application State Verification"
    x-axis ["Automated", "Manual"]
    y-axis "Passed tests" 0 --> 12
    bar [12, 1]
```

##### Evidence Classification

| Evidence | Status |
|---|---|
| Automated State Test results | Learner confirmed |
| Device Picker cancellation | Learner confirmed |
| Detailed Console output | Not recorded |
| Physical device commands | Not part of this experiment |

ผลการทดลองได้รับการยืนยัน
จากผู้ศึกษาครบทั้ง 13 รายการ

ไม่ได้บันทึก Console Output
รายกรณีเพิ่มเติม

#### 5.9.11 Discussion

ผลการทดลองแสดงให้เห็นว่า
Application สามารถจัดการสถานะเริ่มต้น
และเงื่อนไขการอนุญาตคำสั่งได้

การใช้ Runtime Capability
ช่วยให้ User Interface สอดคล้อง
กับความสามารถของฮาร์ดแวร์

เมื่อยังไม่มี BoardInfo
Application จะไม่เปิดใช้งาน
ความสามารถของบอร์ดโดยอาศัยข้อมูลสมมติ

การใช้ Command Guard
ช่วยป้องกันการส่งคำสั่ง
ในสถานะที่ไม่เหมาะสม

ส่วนการทดลอง Cancel Device Picker
แสดงให้เห็นว่า Application
สามารถกลับสู่สถานะ idle ได้

หลักการดังกล่าวมีความสำคัญ
ต่อการพัฒนา IoT Dashboard
และระบบควบคุมอุปกรณ์ผ่าน Browser

#### 5.9.12 Limitations

| Verification | Status |
|---|---|
| Initial application state | Reported PASS |
| Capability fixture evaluation | Reported PASS |
| Command eligibility logic | Reported PASS |
| Device Picker cancellation | Reported PASS |
| Detailed Console output | Not recorded |
| Physical ES3C28P connection | Not tested |
| Physical device command execution | Not tested in this activity |
| Command concurrency under stress | Not tested |
| Unexpected USB removal | Not tested |
| All connection failure scenarios | Not tested |
| Firmware modification | Not performed |

การทดลองมุ่งเน้นการตรวจสอบ
Application Logic และ UI State

ไม่ได้ใช้ข้อมูลสังเคราะห์
เป็นหลักฐานแทนการทำงาน
ของฮาร์ดแวร์จริง

#### 5.9.13 Laboratory Conclusion

Workshop 03 ศึกษาการจัดการสถานะ
ของ Application ที่เชื่อมต่อฮาร์ดแวร์

ครอบคลุม Connection State,
Runtime Capability,
Conditional User Interface
และ Command Eligibility

ผู้ศึกษายืนยันผลผ่านครบ
ทั้ง 13 รายการ

**Application State Verification: REPORTED PASS (13/13)**

**Automated State Tests: REPORTED PASS (12/12)**

**Manual State Test: REPORTED PASS (1/1)**

**Detailed Console Output: NOT RECORDED**

**Dependency Installation: NOT PERFORMED**

**Firmware Flashing: NOT PERFORMED**

**Next: Sensor-to-Actuator Control**

---
### 5.10 Workshop 04: Sensor-to-Actuator Control

#### 5.10.1 Introduction

ศึกษาการนำข้อมูลจากเซนเซอร์
มาประมวลผลเพื่อสร้างเหตุการณ์

และใช้เหตุการณ์เป็นเงื่อนไข
ในการสร้างคำสั่งควบคุม Actuator

ใช้ ex21-imu-shake ต้นฉบับของผู้สอน
และ WS28P Smart Hardware Dashboard v0.1
เป็นกรณีศึกษา

กิจกรรมนี้เป็น Self-learning Activity
ที่จัดทำเพิ่มเติมสำหรับ Mini-Project 01

#### 5.10.2 Learning Objectives

- เข้าใจ Sensor-to-Actuator Architecture
- เข้าใจการถอดรหัสข้อมูล IMU
- สามารถคำนวณ Acceleration Magnitude
- เข้าใจ Threshold และ Hysteresis
- เข้าใจ Armed State และ Rearm
- เข้าใจ Event-driven Control
- เข้าใจ Automatic Action และ Command Guard
- สามารถสร้าง SFX Command Payload
- เข้าใจ Command ACK และ Physical Output

#### 5.10.3 Original Source References

Repository:

[hardware-interface-workshop](https://github.com/drsanti/hardware-interface-workshop)

Reference commit:

cfd230299612fdb3a2806a4e8721b7819738f92b

Original example:

[ex21-imu-shake](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/demos/src/pages/ex21-imu-shake)

| Source File | Responsibility |
|---|---|
| useShakeSfx.ts | Shake event and sound action |
| imu.ts | IMU decoding and magnitude |
| sfx.ts | Speaker command encoding |
| frame.ts | Command framing |
| led.ts | Command ACK decoding |
| session.ts | Command transmission and ACK handling |
| logic.ts | Capstone detection and command guards |
| main.ts | Integrated application behavior |

#### 5.10.4 Sensor-to-Actuator Architecture

```mermaid
flowchart TD
    A["Physical Sensor"]
    --> B["IMU Message"]

    B --> C["Decode IMU"]
    C --> D["Calculate Magnitude"]
    D --> E["Threshold Detection"]
    E --> F["Shake Event"]

    F --> G["Shake Counter"]
    F --> H["Automatic Action Policy"]

    H --> I["Command Guard"]
    I --> J["Encode SfxCmd"]
    J --> K["Serial Transport"]
    K --> L["Physical Speaker"]
    K --> M["Command ACK"]
```

แผนภาพแสดงสถาปัตยกรรม
ของระบบที่เชื่อมต่อกับฮาร์ดแวร์

การทดลอง Offline ในกิจกรรมนี้
จะหยุดอยู่ที่การสร้างข้อมูลคำสั่ง
และตรวจสอบ Codec

ไม่ได้ส่งคำสั่งผ่าน Serial Transport

#### 5.10.5 Acceleration Magnitude

ขนาดเวกเตอร์ความเร่งคำนวณจาก

$$
|a|=\sqrt{a_x^2+a_y^2+a_z^2}
$$

กำหนดข้อมูลสังเคราะห์ดังนี้

| Axis | Value |
|---|---:|
| X | 6 m/s² |
| Y | 8 m/s² |
| Z | 0 m/s² |

Expected magnitude:

$$
|a|=\sqrt{6^2+8^2+0^2}
$$

$$
|a|=10\ m/s^2
$$

ใช้ accelMagnitude()
จาก Source Code ต้นฉบับ

ข้อมูลที่กำหนดขึ้น
ไม่ใช่ผลการวัด IMU จริง

#### 5.10.6 Threshold and Hysteresis

| Parameter | Configuration |
|---|---:|
| Default threshold | 18 m/s² |
| Capstone threshold range | 16-40 m/s² |
| Rearm ratio | 0.7 |
| Rearm threshold at default | 12.6 m/s² |
| Initial armed state | false |

Trigger condition:

$$
|a|\geq T
$$

ระบบต้องอยู่ในสถานะ Armed
จึงจะตรวจจับเหตุการณ์ใหม่ได้

Rearm condition:

$$
|a|<0.7T
$$

การใช้ Hysteresis
ช่วยป้องกันการตรวจจับซ้ำ
ขณะที่ค่าความเร่งยังอยู่ระดับสูง

#### 5.10.7 Shake Detection State

```mermaid
stateDiagram-v2
    [*] --> NotArmed

    NotArmed --> Armed: Below rearm threshold

    Armed --> NotArmed: At or above trigger threshold

    NotArmed --> NotArmed: Continuous high sample

    Armed --> Armed: Below trigger threshold
```

เมื่อเกิด Shake Event
Application จะเพิ่ม Shake Counter

แต่การตรวจจับเหตุการณ์
ไม่ได้หมายความว่ามีการส่งคำสั่งเสียง
สำเร็จทุกครั้ง

#### 5.10.8 Synthetic Motion Sequence

กำหนด Threshold เท่ากับ 18 m/s²

| Sample | Magnitude | Expected Armed | Expected Trigger | Expected Count |
|---|---:|---|---|---:|
| 1 | 20 | false | false | 0 |
| 2 | 9.81 | true | false | 0 |
| 3 | 18 | false | true | 1 |
| 4 | 24 | false | false | 1 |
| 5 | 12.6 | false | false | 1 |
| 6 | 12 | true | false | 1 |
| 7 | 20 | false | true | 2 |
| 8 | 9.81 | true | false | 2 |

```mermaid
xychart-beta
    title "Synthetic Acceleration Sequence"
    x-axis ["1","2","3","4","5","6","7","8"]
    y-axis "Acceleration (m/s2)" 0 --> 30
    line [20, 9.81, 18, 24, 12.6, 12, 20, 9.81]
    line [18, 18, 18, 18, 18, 18, 18, 18]
    line [12.6, 12.6, 12.6, 12.6, 12.6, 12.6, 12.6, 12.6]
```

ตารางและกราฟแสดงข้อมูล
ที่กำหนดสำหรับการทดลอง

ยังไม่ใช่ผลทดสอบที่ได้รับจริง

#### 5.10.9 Automatic Action and Command Guard

```mermaid
flowchart TD
    A["Detected Shake"]
    --> B["Increment Counter"]

    B --> C{"Automatic Beep enabled?"}

    C -->|No| D["No command"]

    C -->|Yes| E{"Command allowed?"}

    E -->|No| D

    E -->|Yes| F["Create Beep command"]
```

Application แยก Shake Detection
ออกจาก Speaker Control

กำหนดให้การสร้างคำขอส่งเสียง
ต้องผ่านเงื่อนไข Automatic Beep,
Application Ready,
Hardware Model และ Busy State

ในชุดทดสอบ Offline
มีการนำเงื่อนไขดังกล่าว
มาสร้าง Test Harness แยกต่างหาก

ไม่ได้เรียก send() ของ main.ts
หรือเปิด Serial Connection

#### 5.10.10 Original and Derived Implementation

| Feature | Original ex21 | Capstone v0.1 |
|---|---|---|
| IMU input | Supported | Supported |
| Default threshold | 18 | 18 |
| Rearm ratio | 0.7 | 0.7 |
| Initial detector | Armed | Not armed |
| Automatic Beep | On detection | User-selectable |
| Busy handling | Local hook | Shared guard |
| ACK result display | Not explicit in hook | Command log |
| Stale IMU auto-disable | Not found in hook | Implemented |

Capstone พัฒนาต่อยอด
จากหลักการของ Source Code ผู้สอน

โดยเพิ่มการจัดการสถานะ
และการตรวจสอบเงื่อนไขของคำสั่ง

#### 5.10.11 Command Encoding

| Parameter | Synthetic Test Value |
|---|---|
| Message type | 0x84 |
| Preset | BEEP |
| Preset value | 2 |
| Requested volume | 10 |
| Requested loops | 1 |
| Frame sequence | 42 |

ใช้ encodeSfxPlay()
จาก SDK ต้นฉบับ

นำ Payload ไปสร้าง Binary Frame
ด้วย frameEncode()

และตรวจสอบข้อมูล
ด้วย FrameDecoder

ไม่มีการส่ง Frame ไปยัง Firmware

#### 5.10.12 Command ACK

| Evidence | Meaning |
|---|---|
| Shake counter | Detected event |
| Encoded command | Command representation |
| rc=0 from actual board | Firmware-reported success |
| rc nonzero from actual board | Firmware-reported unsuccessful result |
| ACK timeout | Outcome unconfirmed |
| Physical sound | Observable actuator response |

การทดลองใช้ Synthetic ACK Payload
เพื่อศึกษาการทำงานของ decodeCmdAck()

ข้อมูล ACK ที่สร้างขึ้น
ไม่ได้มาจาก Firmware จริง

#### 5.10.13 Experimental Environment

| Parameter | Configuration |
|---|---|
| Application | WS28P Smart Hardware Dashboard v0.1 |
| Development URL | localhost:5176 |
| Runtime | Chrome |
| Test execution | Browser Console |
| SDK | Original instructor source |
| Application logic | Derived Capstone logic |
| Test data | Synthetic |
| Physical hardware connection | Not required |
| Dependency installation | Not performed |
| Firmware flashing | Not performed |

#### 5.10.14 Actual Sensor-to-Actuator Test Results

| Test ID | Verification | Result |
|---|---|---|
| W05-04-T01 | Synthetic IMU payload decoded | Pending |
| W05-04-T02 | Acceleration magnitude | Pending |
| W05-04-T03 | Unarmed high sample blocked | Pending |
| W05-04-T04 | Low sample arms detector | Pending |
| W05-04-T05 | Threshold equality triggers | Pending |
| W05-04-T06 | Repeated high sample blocked | Pending |
| W05-04-T07 | Rearm equality does not arm | Pending |
| W05-04-T08 | Below rearm threshold arms | Pending |
| W05-04-T09 | Second shake after rearm | Pending |
| W05-04-T10 | Invalid sensor values rejected | Pending |
| W05-04-T11 | Automatic command guards | Pending |
| W05-04-T12 | Beep command payload | Pending |
| W05-04-T13 | SFX command frame round trip | Pending |
| W05-04-T14 | Synthetic ACK return code decoding | Pending |

Actual Console output: Pending.

#### 5.10.15 Discussion

การควบคุมแบบ Sensor-to-Actuator
ประกอบด้วยการรับข้อมูล

การประมวลผลเงื่อนไข
การสร้างเหตุการณ์
และการสร้างคำสั่งควบคุม

การใช้ Threshold และ Hysteresis
ช่วยจัดการเหตุการณ์จากเซนเซอร์

Command Guard ช่วยตรวจสอบ
ความพร้อมก่อนส่งคำสั่ง

ผลอภิปรายจากการทดลองจริง
จะเพิ่มเติมหลังได้รับ Console Output

#### 5.10.16 Application to Digital Twin

```mermaid
flowchart LR
    A["Physical Sensor"]
    --> B["Digital State"]

    B --> C["Decision Logic"]
    C --> D["Actuator Command"]
    D --> E["Physical Actuator"]

    E --> F["Physical Response"]
```

แนวคิดนี้สามารถนำไปประยุกต์ใช้
กับระบบควบคุมอัตโนมัติ

ตัวอย่างเช่น

- Motor vibration warning
- Conveyor sensor-triggered control
- Robot motion monitoring
- Machine condition monitoring
- Event-driven Digital Twin

การประยุกต์ดังกล่าวเป็นแนวทางต่อยอด
ยังไม่ได้ทดสอบในระบบอุตสาหกรรมจริง

#### 5.10.17 Limitations

- ใช้ข้อมูล IMU สังเคราะห์
- ไม่ได้วัดค่าจากเซนเซอร์จริงในรอบนี้
- ไม่ได้เชื่อมต่อ Serial Port
- ไม่ได้ส่ง SFX Command ไปยัง Firmware
- ไม่ได้ทดสอบ Physical Speaker Response
- ACK ที่ใช้เป็น Synthetic Fixture
- ไม่ได้ทดสอบ writeAcked lifecycle จริง
- ไม่ได้ทดสอบ Concurrency ทุกกรณี
- ไม่ได้วัด End-to-end Latency
- ไม่ได้แก้ไข Source Code หรือ Firmware

#### 5.10.18 Laboratory Conclusion

Sensor-to-Actuator source review: Prepared.

Offline codec and logic experiment: Pending.

Physical hardware integration: Not tested in this activity.

Firmware flashing: Not performed.

---

### 5.11 Workshop 05: Software Testing

#### 5.11.1 Introduction

ศึกษาหลักการทดสอบ Software
สำหรับ Application ที่เชื่อมต่อฮาร์ดแวร์

ใช้ WS28P Smart Hardware Dashboard v0.1
เป็นกรณีศึกษา

ทบทวน Automated Logic Tests เดิม
และเพิ่มเติมการทดสอบ Boundary Conditions
และ Negative Testing

รวมถึงวิเคราะห์ความน่าเชื่อถือ
ของหลักฐานจากการทดลองที่ผ่านมา

#### 5.11.2 Learning Objectives

- เข้าใจ Unit Testing
- เข้าใจ Integration Testing
- เข้าใจ System Testing
- เข้าใจ Regression Testing
- สามารถออกแบบ Boundary Value Test
- สามารถออกแบบ Negative Test
- เข้าใจ Assertion
- สามารถวิเคราะห์ Test Evidence
- สามารถสร้าง Test Traceability Matrix

#### 5.11.3 Source Code References

Original repository:

[hardware-interface-workshop](https://github.com/drsanti/hardware-interface-workshop)

Reference commit:

cfd230299612fdb3a2806a4e8721b7819738f92b

Capstone location:

`labs/week04/ws28p-dashboard/`

| Source File | Responsibility |
|---|---|
| logic.ts | Capability and detection logic |
| tests/logic.test.mjs | Automated logic tests |
| sdk/caps.ts | Original capability logic |
| main.ts | Integrated application |
| tsconfig.json | TypeScript configuration |

ใช้ Source Code และ Dependency เดิม

ไม่มีการติดตั้งเครื่องมือเพิ่มเติม

#### 5.11.4 Software Testing Levels

| Test Level | Example |
|---|---|
| Unit testing | Shake detection function |
| Component testing | Protocol codec |
| Integration testing | Browser and firmware |
| System testing | Complete WS28P dashboard |
| Acceptance testing | Capstone checklist |
| Regression testing | Re-execution of existing tests |

```mermaid
flowchart TD
    A["Unit Testing"]
    --> B["Component Testing"]

    B --> C["Integration Testing"]

    C --> D["System Testing"]

    D --> E["Acceptance Testing"]
```

การทดสอบแต่ละระดับ
มีวัตถุประสงค์แตกต่างกัน

ผล Unit Test ไม่สามารถใช้แทน
Physical Hardware Verification ได้

#### 5.11.5 Arrange-Act-Assert

```mermaid
flowchart LR
    A["Arrange"]
    --> B["Act"]
    B --> C["Assert"]
    C --> D["Test Result"]
```

Arrange เป็นการกำหนดข้อมูล
และเงื่อนไขเริ่มต้น

Act เป็นการเรียกฟังก์ชัน
หรือดำเนินกิจกรรมที่ต้องการทดสอบ

Assert เป็นการเปรียบเทียบผลจริง
กับผลที่คาดหวัง

#### 5.11.6 Regression Testing

ดำเนินการทดสอบ Automated Logic Tests
ของ WS28P Smart Hardware Dashboard v0.1
อีกครั้งใน Week 05

เพื่อทบทวนการตรวจสอบความถูกต้อง
ของ Application Logic ที่พัฒนาใน Week 04

##### Experimental Environment

| Parameter | Actual Result |
|---|---|
| Operating system | Windows |
| PowerShell | 7.6.11 |
| Test runner | Node.js built-in test runner |
| Test file | tests/logic.test.mjs |
| Application | WS28P Smart Hardware Dashboard v0.1 |

##### Test Execution

```powershell
node --experimental-strip-types --test tests/logic.test.mjs

$LASTEXITCODE
```

##### Actual Automated Test Results

| Test | Duration (ms) | Result |
|---|---:|---|
| Missing identity denies capabilities | 1.0719 | PASS |
| WS28P mask gates six features | 0.9952 | PASS |
| ES3C28P alternate capability mask | 0.1058 | PASS |
| Threshold equality triggers once when armed | 0.3357 | PASS |
| Continuous high sample cannot retrigger | 0.2951 | PASS |
| Rearm requires strictly below 70 percent | 0.0762 | PASS |
| Invalid sample never triggers | 0.0826 | PASS |
| Commands require ready known WS28P and no busy command | 0.1824 | PASS |

##### Actual Test Summary

```text
tests 8
suites 0
pass 8
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 181.2034
```

Actual exit code:

```text
0
```

##### Verification Summary

| Parameter | Expected | Actual |
|---|---:|---:|
| Total tests | 8 | 8 |
| Passed | 8 | 8 |
| Failed | 0 | 0 |
| Cancelled | 0 | 0 |
| Skipped | 0 | 0 |
| Exit code | 0 | 0 |
| Duration (ms) | Not specified | 181.2034 |

##### Historical Test Comparison

| Test Run | Passed | Failed | Duration (ms) |
|---|---:|---:|---:|
| Week 04 Initial Verification | 8 | 0 | 191.7493 |
| Week 04 Final Verification | 8 | 0 | 109.7208 |
| Week 05 Regression Testing | 8 | 0 | 181.2034 |

```mermaid
xychart-beta
    title "Regression Test Execution Time"
    x-axis ["W04 Initial", "W04 Final", "W05 Regression"]
    y-axis "Duration (ms)" 0 --> 220
    bar [191.7493, 109.7208, 181.2034]
```

ผลการทดสอบทั้งสามรอบ
ผ่านครบทั้ง 8 กรณี

ไม่พบ Regression
ภายในขอบเขตชุดทดสอบที่กำหนด

ระยะเวลาที่แตกต่างกัน
ยังไม่เพียงพอสำหรับสรุป
การเปลี่ยนแปลงประสิทธิภาพของโปรแกรม

**Regression Logic Tests: PASS (8/8)**

**Exit Code: 0**

#### 5.11.7 TypeScript Verification

ดำเนินการตรวจสอบความถูกต้อง
ของชนิดข้อมูลใน Source Code

โดยใช้ TypeScript Compiler
จาก Dependency เดิมของ Capstone

##### Test Execution

```powershell
.\node_modules\.bin\tsc.cmd --noEmit

$LASTEXITCODE
```

##### Actual Result

```text
0
```

| Verification | Result |
|---|---|
| TypeScript command execution | Completed |
| TypeScript diagnostics | None displayed |
| Exit code | 0 |
| Type checking | PASS |
| JavaScript emission | Disabled by --noEmit |

TypeScript Compiler
ไม่รายงานข้อผิดพลาด
จากการตรวจสอบในรอบนี้

อย่างไรก็ตาม Type Checking
ไม่ได้ยืนยันความถูกต้อง
ของพฤติกรรม Application ทุกกรณี

จึงต้องใช้ร่วมกับ
Automated Logic Tests
และ Hardware Verification

**TypeScript Checking: PASS**

**Exit Code: 0**


#### 5.11.8 Boundary Value Analysis

กำหนด Trigger Threshold
เท่ากับ 18 m/s²

| Input | Expected Trigger |
|---:|---|
| 17.99 | false |
| 18.00 | true |
| 18.01 | true |

กำหนด Rearm Threshold
เท่ากับ 12.6 m/s²

| Input | Expected Armed |
|---:|---|
| 12.59 | true |
| 12.60 | false |
| 12.61 | false |

การทดสอบค่าบริเวณขอบเขต
ช่วยตรวจสอบความถูกต้อง
ของเงื่อนไขเปรียบเทียบในโปรแกรม

#### 5.11.9 Negative Testing

| Scenario | Expected Behavior |
|---|---|
| NaN | No trigger |
| Positive infinity | No trigger |
| Negative infinity | No trigger |
| Negative magnitude | No trigger |
| Unknown hardware model | Command blocked |
| Zero capability mask | All capabilities unavailable |

ข้อมูลดังกล่าวเป็น Synthetic Test Data

ไม่ได้ส่งข้อมูลไปยัง Firmware จริง

#### 5.11.10 Actual Software Test Results

ดำเนินการทดสอบ Software
ของ WS28P Smart Hardware Dashboard v0.1

ประกอบด้วย Regression Testing,
TypeScript Checking,
Boundary Value Analysis
และ Negative Testing

##### Regression and Static Verification

| Test ID | Verification | Result |
|---|---|---|
| W05-05-R01 | Existing logic tests 8/8 | PASS |
| W05-05-R02 | TypeScript checking | PASS |

##### Actual Boundary and Negative Test Results

| Test ID | Verification | Result |
|---|---|---|
| W05-05-T01 | Below trigger | PASS |
| W05-05-T02 | Exactly at trigger | PASS |
| W05-05-T03 | Above trigger | PASS |
| W05-05-T04 | Below rearm | PASS |
| W05-05-T05 | Exactly at rearm | PASS |
| W05-05-T06 | Above rearm | PASS |
| W05-05-T07 | Minimum threshold 16 | PASS |
| W05-05-T08 | Maximum threshold 40 | PASS |
| W05-05-T09 | Invalid sensor inputs | PASS |
| W05-05-T10 | Hardware model case handling | PASS |
| W05-05-T11 | Zero capability mask | PASS |
| W05-05-T12 | All six capability bits | PASS |

##### Actual Browser Console Summary

```text
Boundary and Negative Tests: 12/12
Hardware commands sent by script: 0
```

##### Test Category Summary

| Category | Total | Passed |
|---|---:|---:|
| Trigger boundary | 3 | 3 |
| Rearm boundary | 3 | 3 |
| Threshold range | 2 | 2 |
| Invalid sensor inputs | 1 | 1 |
| Hardware model handling | 1 | 1 |
| Capability mask | 2 | 2 |
| Total | 12 | 12 |

```mermaid
xychart-beta
    title "Boundary and Negative Test Results"
    x-axis ["Trigger", "Rearm", "Range", "Invalid", "Model", "Capability"]
    y-axis "Passed tests" 0 --> 4
    bar [3, 3, 2, 1, 1, 2]
```

##### Actual Software Verification Summary

| Parameter | Actual Result |
|---|---|
| Regression logic tests | PASS 8/8 |
| Regression duration | 181.2034 ms |
| Regression exit code | 0 |
| TypeScript checking | PASS |
| TypeScript exit code | 0 |
| Boundary and negative tests | PASS 12/12 |
| Hardware commands sent by script | 0 |
| PowerShell output | Recorded |
| Browser Console output | Recorded |

##### Workshop Test Accounting

| Verification Group | Total | Passed |
|---|---:|---:|
| Regression test suite | 1 | 1 |
| TypeScript checking | 1 | 1 |
| Boundary and negative tests | 12 | 12 |
| Total | 14 | 14 |

นับ Regression Test Suite
เป็นหนึ่งรายการใน Checklist ของ Workshop

ไม่นับ Unit Test ย่อยทั้ง 8 รายการ
ซ้ำอีกครั้งในผลรวม

##### Evidence Classification

| Evidence | Status |
|---|---|
| Node.js test runner output | Direct evidence |
| TypeScript exit code | Direct evidence |
| Browser Console test table | Direct evidence |
| Historical hardware verification | Referenced from Week 04 |
| New physical hardware experiment | Not performed |

**Regression Verification: PASS**

**Static Verification: PASS**

**Boundary and Negative Tests: PASS (12/12)**

**Overall Workshop Verification: PASS (14/14)**



#### 5.11.11 Historical Hardware Evidence

| Verification | Previous Evidence |
|---|---|
| Week 04 laboratory | PASS 161/161 |
| Capstone checklist | PASS 20/20 |
| Logic tests | PASS 8/8 |
| TypeScript checking | Exit code 0 |
| Production artifacts | 3 files |
| Production size | 144087 bytes |
| Production verification | 15 PASS + 1 indirect |
| GitHub verification | PASS 8/8 |

ข้อมูลในตารางเป็นหลักฐานเดิม
จากการทดลอง Week 04

ไม่ได้เป็นผลการทดลอง
ฮาร์ดแวร์รอบใหม่ใน Week 05

#### 5.11.12 Test Traceability Matrix

| Requirement ID | Requirement | Test Reference |
|---|---|---|
| REQ-01 | Hardware connection | CAP-T06 |
| REQ-02 | Board identity | CAP-T07 |
| REQ-03 | Runtime capability | CAP-T08 |
| REQ-04 | Battery monitoring | CAP-T09 |
| REQ-05 | Motion monitoring | CAP-T10–T11 |
| REQ-06 | RTC synchronization | CAP-T12 |
| REQ-07 | Button events | CAP-T13–T14 |
| REQ-08 | Speaker control | CAP-T15 |
| REQ-09 | Shake detection | CAP-T16–T17 |
| REQ-10 | Command guard | CAP-T18 |
| REQ-11 | Connection lifecycle | CAP-T19–T20 |

Requirement Traceability
ช่วยตรวจสอบว่าข้อกำหนดของระบบ
มีกรณีทดสอบรองรับหรือไม่

ไม่ใช่การวัด Code Coverage

#### 5.11.13 Evidence Classification

| Evidence Type | Interpretation |
|---|---|
| Automated test output | Direct logic test evidence |
| TypeScript exit code | Static verification evidence |
| Dashboard telemetry | Hardware communication evidence |
| Firmware ACK | Command result evidence |
| Physical observation | Actuator response evidence |
| Build artifacts | Production output evidence |
| Learner confirmation | Reported verification |
| Missing evidence | Not verified |

การสรุปผลต้องพิจารณา
ประเภทและขอบเขตของหลักฐาน

ไม่ใช้ผลการทดสอบส่วนหนึ่ง
แทนการตรวจสอบอีกส่วนหนึ่ง

#### 5.11.14 Discussion

ผลการทดลองแสดงให้เห็นว่า
Application Logic ของ Capstone
ยังสามารถทำงานผ่านชุดทดสอบเดิม
ในการตรวจสอบ Regression รอบใหม่

Automated Logic Tests ผ่านครบ 8 รายการ

และ TypeScript Compiler
ไม่รายงานข้อผิดพลาด

การทดสอบ Boundary Value Analysis
ยืนยันพฤติกรรมของ Shake Detector
บริเวณ Trigger Threshold
และ Rearm Threshold

ระบบสามารถตรวจจับเหตุการณ์
เมื่ออยู่ในสถานะ Armed
และค่าความเร่งถึง Threshold

ส่วนการกลับเข้าสู่สถานะ Armed
ต้องได้รับค่าความเร่ง
ต่ำกว่า Rearm Threshold

การทดสอบ Negative Testing
ช่วยตรวจสอบการจัดการข้อมูลผิดปกติ

รวมถึงเงื่อนไข Hardware Model
และ Capability Mask

ผลการทดสอบทุกกรณี
สอดคล้องกับเงื่อนไขที่กำหนดไว้

อย่างไรก็ตาม การผ่านชุดทดสอบ
ไม่ได้หมายความว่า Application
ปราศจากข้อผิดพลาดทุกประเภท

จึงต้องพิจารณาขอบเขตของกรณีทดสอบ
และหลักฐานจากฮาร์ดแวร์ร่วมด้วย

#### 5.11.15 Limitations

| Verification | Status |
|---|---|
| Existing logic regression | PASS |
| TypeScript checking | PASS |
| Selected trigger boundaries | PASS |
| Selected rearm boundaries | PASS |
| Minimum and maximum thresholds | PASS |
| Selected invalid sensor inputs | PASS |
| Hardware model handling | PASS |
| Capability mask evaluation | PASS |
| Statement coverage | Not measured |
| Branch coverage | Not measured |
| Exhaustive input combinations | Not tested |
| Stress concurrency | Not tested |
| Communication latency | Not measured |
| Sensor calibration | Not performed |
| New physical hardware verification | Not performed |
| Volume NVS persistence | Not verified |
| Backlight NVS persistence | Not verified |

การทดลองครั้งนี้เน้นตรวจสอบ
Software Logic และเงื่อนไขขอบเขต

โดยใช้ข้อมูลสังเคราะห์
และ Source Code ที่มีอยู่เดิม

ไม่ได้ใช้ผลการทดลอง Offline
แทนหลักฐานการทำงานของฮาร์ดแวร์จริง

#### 5.11.16 Laboratory Conclusion

Workshop 05 ศึกษาหลักการ
Software Testing และ Regression Testing

สามารถทดสอบ Logic เดิม
ตรวจสอบ TypeScript

และออกแบบการทดลองเพิ่มเติม
สำหรับ Boundary Conditions
และ Negative Testing

| Verification | Result |
|---|---|
| Regression logic tests | PASS 8/8 |
| TypeScript checking | PASS |
| Boundary and negative tests | PASS 12/12 |
| Workshop checklist | PASS 14/14 |

**Software Testing Workshop: PASS (14/14)**

**Regression Logic Tests: PASS (8/8)**

**TypeScript Checking: PASS**

**Boundary and Negative Tests: PASS (12/12)**

**Hardware Commands Sent by Script: 0**

**Dependency Installation: NOT PERFORMED**

**Firmware Flashing: NOT PERFORMED**

**Next: AI-assisted Development**

---
### 5.12 Workshop 06: AI-assisted Development

#### 5.12.1 Introduction

ศึกษาการใช้ Generative AI
เป็นเครื่องมือสนับสนุนการพัฒนา Software

โดยใช้ประสบการณ์การพัฒนา
ND02 Mini-Project 01
ตั้งแต่ Week 01 ถึง Week 05

เป็นกรณีศึกษา

มุ่งเน้นการกำหนด Requirements
การวิเคราะห์ Source Code
การสร้างและตรวจสอบโปรแกรม

รวมถึงการประเมินความถูกต้อง
ของคำตอบจาก AI

กิจกรรมนี้เป็น Self-learning Activity
ที่จัดทำเพิ่มเติมตามแนวทาง Mini-Project

#### 5.12.2 Learning Objectives

- เข้าใจบทบาทของ AI ใน Software Development
- สามารถเขียน Prompt ที่มีข้อกำหนดชัดเจน
- สามารถใช้ AI วิเคราะห์ Source Code
- สามารถตรวจสอบ AI-generated Code
- เข้าใจกระบวนการ Debugging ร่วมกับ AI
- สามารถใช้ผลการทดลองตรวจสอบคำตอบ AI
- เข้าใจข้อจำกัดของ Generative AI
- สามารถจัดทำเอกสารและ Version History

#### 5.12.3 AI-assisted Development Workflow

```mermaid
flowchart TD
    A["Requirements"]
    --> B["Source Code and Context"]

    B --> C["Prompt"]
    C --> D["AI-generated response"]

    D --> E["Human review"]
    E --> F["Actual testing"]

    F --> G{"Verified?"}

    G -->|No| H["Collect error evidence"]
    H --> C

    G -->|Yes| I["Documentation"]
    I --> J["Version control"]
```

AI ทำหน้าที่สนับสนุน
การวิเคราะห์และการพัฒนา

ผู้พัฒนาทำหน้าที่ตรวจสอบ
และยืนยันผลการทำงานจริง

#### 5.12.4 AI-assisted Development in Mini-Project

| Week | AI-assisted Activity |
|---|---|
| 01 | Web dashboard development |
| 02 | TypeScript and application logic |
| 03 | Hardware communication |
| 04 | Real hardware integration |
| 05 | Source review and software testing |

ใช้ AI สนับสนุนการอธิบายหลักการ

วิเคราะห์ Source Code
สร้างตัวอย่างโปรแกรม
ออกแบบกรณีทดสอบ

และจัดทำเอกสารประกอบการทดลอง

#### 5.12.5 Actual Development Case Studies

| Case | Problem or Task | Verification |
|---|---|---|
| AI-01 | Web dashboard development | Browser execution |
| AI-02 | TypeScript development | Type checking |
| AI-03 | Serial communication | Actual telemetry |
| AI-04 | Hardware capability selection | Runtime BoardInfo |
| AI-05 | Dependency compatibility | Existing environment |
| AI-06 | PowerShell execution policy | Script execution |
| AI-07 | Integrated dashboard development | Software and hardware tests |
| AI-08 | Missing production artifacts | Build output and preview |
| AI-09 | Protocol testing | Console tests 10/10 |
| AI-10 | Boundary testing | Console tests 12/12 |

กรณีศึกษาข้างต้นมาจาก
กระบวนการพัฒนา Mini-Project จริง

ไม่ได้สร้างผลการทดลองเพิ่มเติม
เพื่อใช้ประกอบรายงาน

#### 5.12.6 Hardware-aware AI Assistance

Runtime BoardInfo ของ WS28P:

| Parameter | Actual Result |
|---|---|
| Hardware model | ws28p |
| Firmware | robotos-fw/0.3.3 |
| Capability mask | 0x3C |

ใช้ข้อมูล Capability จริง
ประกอบการเลือกกิจกรรม

ปรับกิจกรรม Microphone Level Meter
เป็น IMU Motion Level
และ Shake Detection

เลือก Speaker Control
ให้เหมาะสมกับฮาร์ดแวร์ที่ใช้งาน

#### 5.12.7 AI-assisted Troubleshooting

##### Case: PowerShell Execution Policy

| Parameter | Observation |
|---|---|
| Script | prepare.ps1 |
| Initial error | PSSecurityException |
| Execution Policy | RemoteSigned |
| Downloaded file marker | Zone.Identifier found |
| Resolution | Unblock-File |
| Final script execution | PASS |

ตรวจสอบสาเหตุจากข้อมูลจริง

เลือกแก้ไขปัญหาเฉพาะไฟล์
หลังตรวจสอบ Source Code

ไม่ได้เปลี่ยน Execution Policy
ของระบบปฏิบัติการ

##### Case: Production Preview

| Parameter | Observation |
|---|---|
| Initial problem | dist not found |
| Required activity | Production build |
| Production artifacts | 3 files |
| Total size | 144087 bytes |
| Production Preview | PASS |

ผลการตรวจสอบยืนยัน
การใช้งาน Production Application

ไม่ได้บันทึก Build Exit Code
และ Build Duration โดยตรง

#### 5.12.8 AI-assisted Capstone Development

Project:

WS28P Smart Hardware Dashboard v0.1

| Development Stage | AI Contribution |
|---|---|
| Requirements | Requirement analysis |
| Architecture | Application structure |
| Implementation | Code generation and explanation |
| Debugging | Error analysis |
| Testing | Test case design |
| Documentation | Markdown preparation |
| Version control | Git workflow guidance |

ผลการพัฒนาต้องผ่าน
การตรวจสอบจากผู้ทดลอง

ไม่ถือว่าคำตอบของ AI
เป็นหลักฐานการทำงานจริงโดยอัตโนมัติ

#### 5.12.9 Prompt Engineering

Prompt ที่ใช้ในการพัฒนาโปรแกรม
ประกอบด้วยองค์ประกอบสำคัญ

| Component | Purpose |
|---|---|
| Role | Define expertise |
| Context | Explain application background |
| Task | Define required work |
| Source | Provide source code |
| Constraints | Limit permitted actions |
| Verification | Define acceptance criteria |
| Output | Specify expected response |

การกำหนดขอบเขตที่ชัดเจน
ช่วยให้สามารถตรวจสอบ
คำตอบจาก AI ได้เป็นระบบ

#### 5.12.10 Source-grounded AI Review

ดำเนินการใช้ Generative AI
วิเคราะห์ Source Code ของ Capstone

ประกอบด้วยไฟล์

- logic.ts
- tests/logic.test.mjs

โดยให้ AI วิเคราะห์หน้าที่ของฟังก์ชัน
เงื่อนไขการตรวจสอบข้อมูล
และความครอบคลุมของ Automated Tests

##### Git History Verification

| Commit | Description |
|---|---|
| c1b3353 | Week 04 hardware workshops and dashboard |
| c26a6a1 | Week 03 browser hardware communication |
| b1b0e2c | Week 02 hardware access |
| 8880cb4 | Week 01 dashboard |
| 24d85e4 | Create learning portfolio |
| 6d9eadc | Initial commit |

##### Current Repository Status

```text
## main
 M README.md
```

| Parameter | Result |
|---|---|
| Current branch | main |
| Current HEAD | c1b3353 |
| Commits displayed | 6 |
| Capstone commit | c1b3353 |
| Modified tracked file | README.md |
| Week 05 commit | Pending |

##### Actual Source Code Analysis

| Function | Responsibility |
|---|---|
| hasCapability() | Capability bitmask evaluation |
| commandAllowed() | Command eligibility |
| shakeStep() | Shake detection and hysteresis |

##### Existing Automated Tests

| Function | Test Blocks |
|---|---:|
| hasCapability() | 3 |
| shakeStep() | 4 |
| commandAllowed() | 1 |
| Total | 8 |

ผลการรัน Automated Tests
ใน Workshop 05 ผ่านครบ 8 รายการ

การวิเคราะห์ AI ครั้งนี้
เป็น Static Source Code Analysis

ไม่ได้รัน Automated Tests ใหม่

##### AI Response Verification

| Review Item | Result |
|---|---|
| Source Code provided | Completed |
| Structured prompt submitted | Completed |
| Capability explanation | Consistent with source |
| Command guard explanation | Consistent with source |
| Shake detection explanation | Consistent with source |
| Invalid data handling | Consistent with source |
| Existing test block count | Correct |
| Code coverage limitations | Correctly identified |

##### Comparison with Previous Experiments

| AI Recommendation | Previous Evidence | Status |
|---|---|---|
| Trigger boundary testing | W05-05-T01–T03 | PASS |
| Rearm boundary testing | W05-05-T04–T06 | PASS |
| Variable thresholds | W05-05-T07–T08 | PASS |
| Invalid magnitude | W05-05-T09 | PASS |
| Uppercase model | W05-05-T10 | PASS |
| Zero capability mask | W05-05-T11 | PASS |
| All capability bits | W05-05-T12 | PASS |
| State transition testing | W05-04-T03–T09 | Reported PASS |
| Invalid threshold testing | No direct evidence | Not verified |
| Composite bitmask | Static analysis | Not tested |
| Complete result assertions | Partial evidence | Partial |
| Code coverage | No measurement | Not measured |

##### Additional Findings

AI ตรวจพบว่า hasCapability()
ตรวจสอบการตรงกันของบิต
อย่างน้อยหนึ่งตำแหน่ง

ไม่ได้ตรวจสอบว่าบิตทั้งหมด
ที่ร้องขอต้องตรงกัน

ส่วน commandAllowed()
รองรับชื่อรุ่นแบบตัวพิมพ์ใหญ่
และตัวพิมพ์เล็ก

แต่ไม่ได้ตัดช่องว่างออกจากชื่อรุ่น

ฟังก์ชัน shakeStep()
รักษาค่า Armed เดิม
เมื่อได้รับข้อมูลที่ไม่ถูกต้อง

และต้องอาศัยโปรแกรมส่วนที่เรียกใช้งาน
ในการส่งต่อสถานะระหว่างการประมวลผล

##### AI Review Conclusion

คำอธิบายของ AI ในประเด็นที่ตรวจสอบ
มีความสอดคล้องกับ Source Code

ข้อเสนอการเพิ่มกรณีทดสอบบางส่วน
ได้รับการทดลองแล้วใน Workshop ก่อนหน้า

จึงต้องพิจารณาประวัติการทดลอง
ร่วมกับคำตอบของ AI

ก่อนตัดสินใจเพิ่มหรือแก้ไขโปรแกรม

ไม่มีการแก้ไข Application Source Code
จากข้อเสนอของ AI ในกิจกรรมนี้


#### 5.12.11 Human Verification

```mermaid
flowchart LR
    A["AI response"]
    --> B["Source verification"]

    B --> C["Test execution"]
    C --> D["Actual evidence"]

    D --> E["Human decision"]
```

ผู้พัฒนาต้องตรวจสอบ

- ความถูกต้องของ Source Code
- ความสอดคล้องกับ Requirements
- ความเข้ากันได้กับฮาร์ดแวร์
- ผลการทดสอบจริง
- ข้อจำกัดของหลักฐาน

#### 5.12.12 AI Limitations and Responsible Use

| Risk | Verification Approach |
|---|---|
| Incorrect generated code | Software tests |
| Unsupported hardware assumptions | Runtime BoardInfo |
| Incorrect API usage | Original source review |
| Fabricated test results | Actual execution evidence |
| Unsupported persistence claim | Readback verification |
| Unnecessary dependency installation | Environment inspection |
| Inappropriate security changes | Review execution scope |
| Unverified documentation | Compare with actual evidence |

ไม่เปิดเผย API Key
ข้อมูลลับ หรือข้อมูลระบุตัวอุปกรณ์
ที่ไม่จำเป็นต่อการทดลอง

ตรวจสอบสิทธิ์การใช้ Source Code
ก่อนนำไปเผยแพร่

#### 5.12.13 Knowledge Check

ดำเนินการประเมินความเข้าใจ
เกี่ยวกับ AI-assisted Development

โดยใช้แบบประเมินจำนวน 8 ข้อ

##### Actual Assessment Results

| Question | Learner Answer | Correct Answer | Result |
|---|---|---|---|
| 1 | False | False | Correct |
| 2 | True | True | Correct |
| 3 | True | False | Incorrect |
| 4 | True | True | Correct |
| 5 | True | True | Correct |
| 6 | True | False | Incorrect |
| 7 | True | True | Correct |
| 8 | True | True | Correct |

##### Assessment Summary

| Parameter | Actual Result |
|---|---:|
| Total questions | 8 |
| Correct answers | 6 |
| Incorrect answers | 2 |
| Score | 75% |

```mermaid
pie showData
    title AI-assisted Development Knowledge Check
    "Correct" : 6
    "Incorrect" : 2
```

##### Learning Points Requiring Review

Question 3:

การได้รับ Command ACK
ไม่สามารถใช้เป็นหลักฐานยืนยัน
NVS Persistence โดยตรง

ต้องตรวจสอบการจัดเก็บค่า
และการอ่านค่าหลังเริ่มระบบใหม่

Question 6:

AI สามารถกำหนด Expected Result
และช่วยออกแบบ Test Cases ได้

แต่การบันทึกผล PASS หรือ FAIL
ต้องอาศัยหลักฐานจากการทดลองจริง

ผลการประเมินครั้งแรก
มีคะแนนเท่ากับ 6/8 หรือ 75%

ไม่ได้กำหนดเกณฑ์คะแนนผ่าน
สำหรับแบบประเมินนี้

#### 5.12.14 Actual Workshop Results

ดำเนินการศึกษาการใช้ AI
สนับสนุนการพัฒนา Software

โดยใช้ Source Code และประวัติการพัฒนา
ND02 Mini-Project 01 เป็นกรณีศึกษา

| Test ID | Verification | Result |
|---|---|---|
| W05-06-T01 | Git history inspection | PASS |
| W05-06-T02 | Original and derived source review | Completed |
| W05-06-T03 | Structured prompt preparation | Completed |
| W05-06-T04 | AI source explanation review | PASS |
| W05-06-T05 | Compare AI response with actual tests | Completed |
| W05-06-T06 | Analyze development case studies | Completed |
| W05-06-T07 | Review AI limitations | Completed |
| W05-06-T08 | Knowledge check and review | Completed |

##### Workshop Summary

| Parameter | Result |
|---|---|
| Total learning activities | 8 |
| Completed activities | 8 |
| Completion rate | 100% |
| First-attempt knowledge score | 6/8 |
| First-attempt percentage | 75% |
| Follow-up review | Completed |
| Git HEAD during inspection | c1b3353 |
| Application Source Code modification | Not performed |

ผู้ศึกษาได้ทบทวนประเด็นเกี่ยวกับ
Command ACK และ NVS Persistence

รวมถึงความแตกต่างระหว่าง
Expected Result และ Actual Result

##### Evidence Classification

| Evidence | Status |
|---|---|
| Git history | Recorded PowerShell output |
| Application logic | Source Code inspected |
| Automated test source | Source Code inspected |
| AI-generated analysis | Recorded and reviewed |
| Previous automated test results | Referenced |
| Knowledge check | Learner confirmed |
| Final learning reflection | Learner confirmed |

ผลการศึกษาครบทั้ง 8 กิจกรรม
เป็นผลการดำเนินกิจกรรมการเรียนรู้

ไม่ใช่คะแนน Knowledge Check 100%

**AI-assisted Development Activities: COMPLETED (8/8)**

**First-attempt Knowledge Check: 6/8 (75%)**


#### 5.12.15 Discussion

การใช้ AI ช่วยวิเคราะห์ Source Code
ทำให้สามารถอธิบายหน้าที่
ของฟังก์ชันแต่ละส่วนได้ชัดเจนขึ้น

รวมถึงตรวจพบข้อจำกัด
ของ Automated Tests เดิม

อย่างไรก็ตาม AI วิเคราะห์
จาก Source Code ที่ได้รับใน Prompt

จึงอาจไม่ทราบประวัติการทดลอง
ที่ดำเนินการเพิ่มเติมก่อนหน้า

เมื่อนำข้อเสนอของ AI
มาเปรียบเทียบกับผลการทดลองจริง

พบว่ากรณีทดสอบบางส่วน
ได้รับการตรวจสอบแล้ว

ผู้พัฒนาจึงควรพิจารณา
Source Code, Requirements
และประวัติการทดสอบร่วมกัน

ก่อนตัดสินใจแก้ไขโปรแกรม
หรือเพิ่มกรณีทดสอบ

การจัดทำ Version History
และบันทึก Actual Test Results

ช่วยให้สามารถตรวจสอบ
กระบวนการพัฒนาร่วมกับ AI ได้

#### 5.12.16 Limitations

| Item | Status |
|---|---|
| Static source analysis | Completed |
| Existing unit tests | Previously verified |
| Additional boundary tests | Previously verified |
| Invalid threshold tests | Not verified |
| Composite bitmask tests | Not executed |
| Code coverage | Not measured |
| AI model comparison | Not performed |
| AI development time reduction | Not measured |
| Statistical AI accuracy | Not measured |
| Physical hardware retesting | Not performed |

กิจกรรมนี้เป็นการศึกษา
และสะท้อนกระบวนการพัฒนาโปรแกรม

ไม่ได้เป็นการวิจัยทดลอง
เพื่อเปรียบเทียบประสิทธิผลของ AI

ไม่ได้วัดว่า AI
ช่วยลดเวลาในการพัฒนาได้เท่าใด

และไม่ได้ใช้ Static Analysis
เป็นหลักฐานแทนการทดสอบจริง

#### 5.12.17 Laboratory Conclusion

Workshop 06 ศึกษาการใช้ Generative AI
สนับสนุนการพัฒนา Software

โดยใช้ Source Code จริง
ประวัติการพัฒนา Git
และผลการทดลองจาก Mini-Project

สามารถวิเคราะห์หน้าที่ของฟังก์ชัน
ตรวจสอบคำอธิบายที่ได้รับจาก AI
และพิจารณาข้อจำกัดของ Automated Tests

ผู้ศึกษาได้เปรียบเทียบข้อเสนอจาก AI
กับผลการทดลองก่อนหน้า

เพื่อพิจารณาว่ากรณีใด
ได้รับการตรวจสอบแล้ว

และกรณีใดควรศึกษาเพิ่มเติมในอนาคต

ผล Knowledge Check ครั้งแรก
เท่ากับ 6/8 หรือ 75%

ได้ทบทวนประเด็นที่ตอบผิดแล้ว
โดยยังคงบันทึกคะแนนครั้งแรกไว้ตามจริง

การศึกษาครั้งนี้ช่วยให้เข้าใจว่า
ผู้พัฒนาต้องตรวจสอบคำตอบของ AI
กับ Source Code และหลักฐานการทดลอง

ไม่สรุปผลการทำงานของโปรแกรม
จากคำตอบของ AI เพียงอย่างเดียว

**AI-assisted Development: COMPLETED (8/8)**

**Source-grounded AI Review: COMPLETED**

**Knowledge Check: 6/8 (75%)**

**Final Learning Reflection: COMPLETED**

**Application Source Code Modification: NOT PERFORMED**

**Dependency Installation: NOT PERFORMED**

**Firmware Flashing: NOT PERFORMED**

**Next: Mini-Project Integration**

---

### 5.13 Workshop 07: Mini-Project Integration

#### 5.13.1 Introduction

กิจกรรมสุดท้ายของ Week 05
มุ่งรวบรวมและสังเคราะห์องค์ความรู้
จากการศึกษา Week 01 ถึง Week 05

รวมถึงตรวจสอบความสมบูรณ์
ของ Learning Portfolio

เพื่อเตรียมส่ง Mini-Project 01
ตามข้อกำหนดของผู้สอน

#### 5.13.2 Original Assignment References

- [ND02 Mini-Project 01 Assignment](https://github.com/drsanti/kmutt-nd69/blob/main/nd2/docs/week06/README.md)

- [ND02 Course Schedule](https://github.com/drsanti/kmutt-nd69/blob/main/Schedule/ND2.md)

- [GitHub Hands-On](https://github.com/drsanti/github-hands-on)

ศึกษาข้อกำหนดการจัดทำ Mini-Project

โดยเน้นการสังเคราะห์ความรู้
การจัดทำเอกสาร Markdown
และการเผยแพร่ผลงานผ่าน GitHub

#### 5.13.3 Learning Objectives

- สามารถสังเคราะห์ความรู้จาก Week 01–05
- สามารถอธิบายสถาปัตยกรรม Web Application
- สามารถอธิบายการสื่อสารกับ Embedded Device
- สามารถเชื่อมโยง Sensor กับ Actuator
- สามารถวิเคราะห์ผล Software Testing
- สามารถสะท้อนกระบวนการใช้ AI
- สามารถจัดทำ Learning Portfolio
- สามารถใช้ Git และ GitHub จัดเก็บผลงาน

#### 5.13.4 Learning Integration

| Week | Knowledge | Practical Application |
|---|---|---|
| 01 | HTML, CSS, JavaScript | Dashboard development |
| 02 | TypeScript and Vite | Application development |
| 03 | Web Serial and Web Bluetooth | Hardware communication |
| 04 | Real sensors and actuators | Integrated WS28P dashboard |
| 05 | Testing and AI-assisted development | Application verification |

```mermaid
flowchart TD
    A["Week 01: Web Application"]
    --> B["Week 02: Development Tools"]

    B --> C["Week 03: Hardware Communication"]
    C --> D["Week 04: Real Hardware Integration"]

    D --> E["Week 05: Software Verification"]
    E --> F["Mini-Project Learning Portfolio"]
```

ความรู้จากแต่ละสัปดาห์
สามารถนำมาเชื่อมโยงกัน

เพื่อพัฒนา Application
ที่สื่อสารกับฮาร์ดแวร์จริงได้

#### 5.13.5 Final Project Architecture

```mermaid
flowchart TD
    A["User Interface"]
    <--> B["Application State"]

    B --> C["Runtime Capability"]
    B --> D["Sensor Processing"]

    D --> E["Shake Detection"]
    E --> F["Command Guard"]
    B --> F

    F --> G["BoardSession"]

    G <--> H["Protocol Codec"]
    H <--> I["USB Serial"]

    I <--> J["WS28P ESP32-S3"]

    J --- K["Battery"]
    J --- L["IMU"]
    J --- M["RTC"]
    J --- N["Buttons"]
    J --- O["Speaker"]
```

Application แบ่งหน้าที่
ระหว่างส่วนแสดงผล

ส่วนประมวลผลตรรกะ
ส่วนจัดการการสื่อสาร
และอุปกรณ์จริง

การนำ SDK ต้นฉบับมาใช้
ช่วยให้สามารถมุ่งพัฒนา
Application Logic

โดยไม่ต้องสร้างระบบ Protocol ใหม่ทั้งหมด

#### 5.13.6 Monitor and Control Architecture

ระบบ Monitor and Control
ประกอบด้วยกระบวนการสำคัญสองส่วน

##### Monitoring

```mermaid
flowchart LR
    A["Physical Sensors"]
    --> B["Hardware Firmware"]
    B --> C["Binary Protocol"]
    C --> D["Browser Decoder"]
    D --> E["Application State"]
    E --> F["Dashboard"]
```

ข้อมูลจากฮาร์ดแวร์
ถูกส่งผ่าน Communication Interface

และถอดรหัสเพื่อแสดงผล
ภายใน Web Application

##### Control

```mermaid
flowchart LR
    A["User or Sensor Event"]
    --> B["Application Logic"]

    B --> C["Command Guard"]
    C --> D["Command Encoder"]
    D --> E["BoardSession"]
    E --> F["Firmware"]
    F --> G["Actuator"]
    F --> H["Command ACK"]
```

คำสั่งควบคุมอุปกรณ์
ต้องผ่านการตรวจสอบสถานะ

และสร้างข้อมูลตาม Protocol
ที่ฮาร์ดแวร์รองรับ

Command ACK และ Physical Response
เป็นหลักฐานคนละประเภท

จึงต้องตรวจสอบให้เหมาะสม
กับวัตถุประสงค์การทดลอง

#### 5.13.7 Application to IoT and Digital Twin

ความรู้จาก Mini-Project
สามารถนำไปประยุกต์ใช้

กับระบบ IoT ระบบติดตามเครื่องจักร
และระบบควบคุมอัตโนมัติ

```mermaid
flowchart LR
    A["Physical System"]
    --> B["Sensor Data"]
    B --> C["Digital Representation"]

    C --> D["Decision Logic"]
    D --> E["Control Command"]
    E --> A
```

Capstone แสดงหลักการเชื่อมโยง
ข้อมูลระหว่าง Physical Device
กับ Digital Application

มีการรับข้อมูลและส่งคำสั่ง
ระหว่างฮาร์ดแวร์กับ Browser

จึงสามารถใช้เป็นพื้นฐาน
สำหรับการพัฒนาระบบ Digital Twin

อย่างไรก็ตาม ยังไม่ได้พัฒนา
Physical Simulation หรือ Behavioral Model
ของอุปกรณ์อย่างสมบูรณ์

จึงไม่ถือว่า Capstone
เป็น Digital Twin สมบูรณ์ทุกองค์ประกอบ

#### 5.13.8 Software Quality and Verification

| Verification Method | Purpose |
|---|---|
| Unit testing | Verify isolated application logic |
| Protocol testing | Verify data encoding and decoding |
| Boundary testing | Verify threshold conditions |
| Negative testing | Verify selected invalid inputs |
| Type checking | Verify TypeScript consistency |
| Hardware testing | Verify physical device interaction |
| Regression testing | Recheck existing functionality |
| Git history | Trace project development |

ใช้หลักฐานหลายประเภท
ประกอบการตรวจสอบผลการพัฒนา

ไม่สรุปว่าระบบปราศจากข้อผิดพลาด
เพียงเพราะชุดทดสอบที่กำหนดผ่านทั้งหมด

#### 5.13.9 AI-assisted Development Integration

ใช้ AI สนับสนุนการเรียนรู้
การวิเคราะห์ Source Code
การพัฒนาโปรแกรม
และการออกแบบ Test Cases

```mermaid
flowchart LR
    A["Requirements"]
    --> B["AI Assistance"]
    B --> C["Source Review"]
    C --> D["Actual Testing"]
    D --> E["Human Verification"]
    E --> F["Documentation"]
```

ผู้พัฒนาต้องตรวจสอบ
ความถูกต้องของคำตอบ AI

โดยพิจารณา Source Code จริง
ข้อกำหนดของระบบ
และหลักฐานการทดลอง

ไม่ใช้คำตอบ AI
แทนผลการทดสอบจริง

#### 5.13.10 Previous Git History

| Commit | Development Activity |
|---|---|
| 6d9eadc | Initial repository |
| 24d85e4 | Create learning portfolio |
| 8880cb4 | Week 01 |
| b1b0e2c | Week 02 |
| c26a6a1 | Week 03 |
| c1b3353 | Week 04 and WS28P capstone |

Git history แสดงพัฒนาการ
ของ Mini-Project ตามลำดับ

ข้อมูลดังกล่าวมาจาก
การตรวจสอบ PowerShell ใน Workshop 06

ไม่ได้สร้าง Commit ID ขึ้นเอง

#### 5.13.11 Final Project Review Checklist

| Test ID | Verification | Result |
|---|---|---|
| W05-07-T01 | Original assignment requirements reviewed | Reviewed |
| W05-07-T02 | Week 01–05 knowledge synthesis | Pending final review |
| W05-07-T03 | Final application architecture | Pending final review |
| W05-07-T04 | Test evidence and limitations reviewed | Pending final review |
| W05-07-T05 | Final README and project structure | Pending |
| W05-07-T06 | Git commit | Pending |
| W05-07-T07 | GitHub push and remote commit matching | Pending |
| W05-07-T08 | Public visibility and rendered README | Pending |

#### 5.13.12 Conclusion

Workshop 07 รวบรวมความรู้
จากการศึกษาตลอด Week 01 ถึง Week 05

และสังเคราะห์เป็นภาพรวม
ของการพัฒนา Web Application
สำหรับ IoT และ Edge Devices

จัดทำ Final README
เพื่ออธิบายหลักการ
กระบวนการพัฒนา
ผลการทดลอง และข้อจำกัด

**Knowledge Integration: Prepared**

**Final Repository Verification: Pending**

**Mini-Project Submission: Pending**

---
### 5.14 Week 05 Conclusion

#### 5.14.1 Self-learning Activities

Week 05 เป็นช่วงการศึกษาด้วยตนเอง

เพื่อทบทวนและสังเคราะห์ความรู้
สำหรับจัดทำ Mini-Project 01

กิจกรรมที่จัดทำเพิ่มเติม
เน้นการศึกษา Source Code
สถาปัตยกรรมการสื่อสาร
การจัดการ Application State

การประมวลผลข้อมูลเซนเซอร์
การทดสอบ Software

และการใช้ AI สนับสนุนการพัฒนา

#### 5.14.2 Activity Summary

| Workshop | Activity | Total | Completed |
|---|---|---:|---:|
| 01 | Original Source Code Review | 8 | 8 |
| 02 | Communication Architecture | 10 | 10 |
| 03 | Application State Management | 13 | 13 |
| 04 | Sensor-to-Actuator Control | 14 | 14 |
| 05 | Software Testing | 14 | 14 |
| 06 | AI-assisted Development | 8 | 8 |
| Subtotal | Workshop 01–06 | 67 | 67 |
| 07 | Mini-Project Integration | 8 | Pending review |

จำนวนดังกล่าวเป็นรายการตรวจสอบ
และกิจกรรมการเรียนรู้ตามแผนที่กำหนด

ไม่ได้หมายถึงจำนวน Software Tests
ที่ไม่ซ้ำกันทั้งหมด

#### 5.14.3 Evidence Summary

| Workshop | Evidence |
|---|---|
| 01 | Learner-confirmed source review |
| 02 | Actual Browser Console output |
| 03 | Learner-confirmed state tests |
| 04 | Learner-confirmed sensor-to-actuator tests |
| 05 | PowerShell and Browser Console output |
| 06 | Git history, Source Code and AI review |
| 07 | Final repository verification |

#### 5.14.4 Software Verification

| Verification | Result |
|---|---|
| Protocol tests | PASS 10/10 |
| Application state tests | Reported PASS 13/13 |
| Sensor-to-actuator tests | Reported PASS 14/14 |
| Regression logic tests | PASS 8/8 |
| Regression duration | 181.2034 ms |
| Regression exit code | 0 |
| TypeScript checking | Exit code 0 |
| Boundary and negative tests | PASS 12/12 |

#### 5.14.5 Learning Reflection

การศึกษา Week 05
ช่วยให้เข้าใจการทำงานเบื้องหลัง
ของ Application ที่พัฒนาใน Week 04

สามารถอธิบายการรับส่งข้อมูล
การจัดการสถานะ
การประมวลผลข้อมูลเซนเซอร์

และการสร้างคำสั่งควบคุมอุปกรณ์

การทดสอบ Software
ช่วยให้เข้าใจความสำคัญ
ของการกำหนด Expected Result

การตรวจสอบค่าบริเวณขอบเขต
และการเก็บหลักฐานผลการทดลอง

การใช้ AI ช่วยพัฒนาโปรแกรม
ต้องอาศัยการตรวจสอบจากผู้พัฒนา

โดยเปรียบเทียบคำตอบ
กับ Source Code จริง

และผลการทดลองที่ตรวจสอบได้

#### 5.14.6 Final Status

| Activity | Status |
|---|---|
| Workshop 01–06 | Completed |
| Learning verification subtotal | 67/67 |
| Knowledge check | 6/8 (75%) |
| Workshop 07 | Pending final repository review |
| Week 05 final commit | Pending |
| Week 05 GitHub publication | Pending |

**Week 05 Learning Activities 01–06: COMPLETED**

**Mini-Project Integration: IN PROGRESS**

**Dependency Installation: NOT PERFORMED**

**Firmware Flashing: NOT PERFORMED**

---
## Final Mini-Project Conclusion

### 1. Project Summary

ND02 Mini-Project 01
เป็นการรวบรวมองค์ความรู้
จากการศึกษา Week 01 ถึง Week 05

เริ่มจากการพัฒนา Web Application
การใช้ TypeScript และ Vite

การเข้าถึงฮาร์ดแวร์ผ่าน Browser
และการสื่อสารกับ Embedded Device

นำความรู้มาประยุกต์ใช้
ในการพัฒนา WS28P Smart Hardware Dashboard

สามารถรับข้อมูลจากเซนเซอร์
แสดงสถานะของอุปกรณ์
และส่งคำสั่งควบคุมฮาร์ดแวร์

โดยใช้ Source Code และ SDK
ต้นฉบับของผู้สอนเป็นพื้นฐาน

### 2. Knowledge Synthesis

| Knowledge Area | Acquired Knowledge |
|---|---|
| Web development | HTML, CSS, JavaScript and DOM |
| Application architecture | State and component responsibilities |
| Development tools | TypeScript, Node.js and Vite |
| Hardware communication | Web Serial and Web Bluetooth |
| Data protocol | JSON, Protobuf, COBS and CRC16 |
| Embedded hardware | Sensor and actuator interaction |
| Control logic | Threshold, hysteresis and event-driven control |
| Software quality | Unit, boundary and regression testing |
| AI-assisted development | Prompting, code review and verification |
| Version control | Git and GitHub |

### 3. Practical Achievement

ผลงานหลักของโครงการคือ
WS28P Smart Hardware Dashboard v0.1

ประกอบด้วยความสามารถ

- เชื่อมต่อฮาร์ดแวร์ผ่าน USB Serial
- ตรวจสอบ BoardInfo และ Runtime Capability
- แสดงข้อมูล Battery
- แสดงข้อมูล IMU และ Acceleration Magnitude
- อ่านข้อมูลและตั้งเวลา RTC
- รับ Physical Button Events
- ควบคุม Speaker
- ตรวจจับ Shake Event
- สร้าง Automatic Beep
- จัดการ Command Guard
- จัดการ Disconnect และ Reconnect

ผลการทดลองกับฮาร์ดแวร์จริง
ได้รับการบันทึกไว้ใน Week 04

มีการตรวจสอบ Application
ทั้ง Development และ Production

### 4. Final Verification Summary

| Verification | Result |
|---|---|
| Week 04 laboratory checklist | PASS 161/161 |
| Capstone checklist | PASS 20/20 |
| Original logic tests | PASS 8/8 |
| TypeScript checking | PASS |
| Production artifacts | 3 files |
| Production size | 144087 bytes |
| Production verification | 15 PASS + 1 indirect |
| Week 05 protocol tests | PASS 10/10 |
| Week 05 state tests | Reported PASS 13/13 |
| Week 05 sensor-to-actuator tests | Reported PASS 14/14 |
| Week 05 software testing | PASS 14/14 |
| AI-assisted development activities | Completed 8/8 |

ผลการตรวจสอบข้างต้น
มาจากหลายระดับการทดสอบ

รวมถึงการทดสอบซ้ำ
เพื่อยืนยันความสามารถเดิม

จึงไม่นำมารวมเป็นจำนวน
กรณีทดสอบที่ไม่ซ้ำกันทั้งหมด

### 5. Learning Reflection

จากการศึกษาและทดลองพบว่า
การพัฒนา Application สำหรับ IoT
จำเป็นต้องเข้าใจทั้ง Software
และการทำงานของฮาร์ดแวร์

การออกแบบ User Interface
ต้องพิจารณาความสามารถของอุปกรณ์

การสื่อสารข้อมูลต้องมีการจัดรูปแบบ
และตรวจสอบความถูกต้องของข้อมูล

การส่งคำสั่งควบคุม
ต้องพิจารณาสถานะของระบบ
และผลตอบกลับจากอุปกรณ์

การใช้ Software Testing
ช่วยตรวจสอบตรรกะของโปรแกรม

ส่วนการทดลองกับฮาร์ดแวร์จริง
ช่วยยืนยันพฤติกรรมทางกายภาพ

การนำ AI มาใช้ในการพัฒนา
สามารถสนับสนุนการอธิบายหลักการ

การวิเคราะห์ Source Code
การแก้ปัญหา
และการออกแบบกรณีทดสอบ

อย่างไรก็ตาม ผู้พัฒนา
ยังต้องรับผิดชอบในการตรวจสอบ
และยืนยันความถูกต้องของผลลัพธ์

### 6. Application to Engineering Education

องค์ความรู้จาก Mini-Project
สามารถนำไปประยุกต์ใช้
ในการจัดการเรียนการสอน

ด้านอิเล็กทรอนิกส์
ไมโครคอนโทรลเลอร์
เมคคาทรอนิกส์ และระบบอัตโนมัติ

ตัวอย่างแนวทางการประยุกต์ใช้

- Web-based electronics laboratory
- Real-time sensor monitoring
- Microcontroller control dashboard
- IoT learning activities
- Embedded device troubleshooting
- Digital Twin learning environment
- AI-assisted programming exercises

ผู้เรียนสามารถศึกษาการเชื่อมโยง
ระหว่างโปรแกรมกับฮาร์ดแวร์จริง

ฝึกวิเคราะห์ข้อมูลเซนเซอร์
ออกแบบเงื่อนไขการควบคุม
และตรวจสอบผลที่เกิดขึ้น

แนวทางดังกล่าวเป็นข้อเสนอ
สำหรับการประยุกต์ใช้ทางการศึกษา

ยังไม่ได้ทดลองใช้กับกลุ่มผู้เรียน
หรือประเมินประสิทธิผลทางการเรียนรู้

### 7. Limitations and Future Development

| Area | Current Limitation |
|---|---|
| Volume NVS persistence | Not verified |
| Backlight NVS persistence | Not verified |
| Microphone sensing | Adapted to IMU |
| Alternative hardware | No physical ES3C28P test |
| Sensor calibration | Not performed |
| Code coverage | Not measured |
| Communication latency | Not measured |
| Long-duration stability | Not tested |
| Invalid threshold testing | Not fully verified |
| Digital Twin simulation | Not implemented |

แนวทางพัฒนาในอนาคต
สามารถเพิ่มเติมการทดสอบ Persistence

การรองรับฮาร์ดแวร์หลายรุ่น
การวัดประสิทธิภาพระบบสื่อสาร

และการสร้างแบบจำลอง
พฤติกรรมทางกายภาพของอุปกรณ์

ข้อเสนอดังกล่าว
ยังไม่ใช่ความสามารถที่พัฒนาสำเร็จแล้ว

### 8. Original Course References

- [KMUTT ND69 Course Repository](https://github.com/drsanti/kmutt-nd69)
- [ND02 Course Documentation](https://github.com/drsanti/kmutt-nd69/tree/main/nd2/docs)
- [Hardware Interface Workshop](https://github.com/drsanti/hardware-interface-workshop)
- [Firmware ESP32-S3 Workshop](https://github.com/drsanti/firmware-esp32-s3-workshop)
- [GitHub Hands-On](https://github.com/drsanti/github-hands-on)

Reference hardware application commit:

`cfd230299612fdb3a2806a4e8721b7819738f92b`

Reference firmware source commit:

`c701f3f`

### 9. Acknowledgements

ขอขอบคุณผู้สอนรายวิชา ND02
สำหรับเอกสารประกอบการเรียน

Source Code ต้นฉบับ
และตัวอย่าง Workshop

ที่ใช้เป็นพื้นฐานในการศึกษา
และพัฒนา Mini-Project

ใช้ Generative AI เป็นเครื่องมือ
สนับสนุนการศึกษา Source Code

การพัฒนา Application
การออกแบบกรณีทดสอบ

การวิเคราะห์ปัญหา
และการจัดทำเอกสาร

ผลการทดลองและข้อจำกัด
ได้รับการบันทึกตามหลักฐาน
และการยืนยันของผู้ทดลอง

---

**ND02 Mini-Project 01**

**Learning Portfolio: Week 01–05**

**Capstone: WS28P Smart Hardware Dashboard v0.1**




---
---

## Conclusion

จากการศึกษาและลงมือปฏิบัติในรายวิชา ND02 ตั้งแต่ Week 01–05 ทำให้มีความรู้และความเข้าใจเกี่ยวกับการพัฒนา Web Application สำหรับการเชื่อมต่อกับอุปกรณ์ IoT และ Embedded Devices อย่างเป็นระบบ โดยสามารถสังเคราะห์องค์ความรู้ที่ได้รับในแต่ละสัปดาห์ได้ดังนี้

| Week | องค์ความรู้ที่ได้รับ | การนำไปประยุกต์ใช้ |
|---|---|---|
| Week 01 | HTML, CSS, JavaScript และ DOM | การสร้าง Web Dashboard สำหรับแสดงข้อมูลและรับคำสั่งจากผู้ใช้ |
| Week 02 | TypeScript, Node.js, Vite และ Browser Hardware APIs | การพัฒนาโปรแกรมที่มีโครงสร้างชัดเจนและตรวจสอบชนิดข้อมูลได้ |
| Week 03 | Web Serial, Web Bluetooth และ Data Communication | การรับส่งข้อมูลระหว่าง Browser กับอุปกรณ์ภายนอก |
| Week 04 | Embedded Hardware, Binary Protocol, Sensors และ Actuators | การพัฒนา Dashboard สำหรับติดตามและควบคุมฮาร์ดแวร์จริง |
| Week 05 | Application Architecture, Software Testing และ AI-assisted Development | การวิเคราะห์ Source Code การตรวจสอบความถูกต้อง และการสังเคราะห์องค์ความรู้ |

### การเชื่อมโยงองค์ความรู้

```mermaid
flowchart TD
    W1["Week 01: Web Development"]
    W2["Week 02: TypeScript and Development Tools"]
    W3["Week 03: Hardware Communication"]
    W4["Week 04: Real Hardware Integration"]
    W5["Week 05: Testing and Knowledge Integration"]

    W1 --> W2
    W2 --> W3
    W3 --> W4
    W4 --> W5

    W5 --> P["WS28P Smart Hardware Dashboard"]

    P --> A["IoT Applications"]
    P --> B["Embedded Systems"]
    P --> C["Digital Twin Foundation"]
    P --> D["Engineering Education"]
```

องค์ความรู้จากทั้งห้าสัปดาห์ถูกนำมาประยุกต์ใช้ในการพัฒนา **WS28P Smart Hardware Dashboard v0.1** ซึ่งเป็น Web Application ที่สามารถเชื่อมต่อกับบอร์ด WS28P ผ่าน USB Serial โดยใช้ SDK ต้นฉบับของผู้สอนร่วมกับ Application Logic ที่พัฒนาขึ้นเพิ่มเติม

ระบบสามารถแสดงข้อมูล Battery, IMU, RTC และเหตุการณ์จากปุ่มกด ควบคุม Speaker ตรวจจับการเขย่าบอร์ด และสร้างคำสั่งตอบสนองต่อเหตุการณ์จากเซนเซอร์ได้ โดยมีการตรวจสอบความพร้อมของการเชื่อมต่อและความสามารถของฮาร์ดแวร์ก่อนอนุญาตให้ส่งคำสั่ง

### ผลการพัฒนาและการตรวจสอบ

| Verification | Result |
|---|---|
| Week 04 Laboratory Checklist | PASS 161/161 |
| Capstone Dashboard | PASS 20/20 |
| Automated Logic Tests | PASS 8/8 |
| TypeScript Checking | PASS |
| Production Verification | 15 PASS + 1 Indirectly Verified |
| Week 05 Protocol Tests | PASS 10/10 |
| Application State Management | Reported PASS 13/13 |
| Sensor-to-Actuator Control | Reported PASS 14/14 |
| Software Testing | PASS 14/14 |
| AI-assisted Development Activities | Completed 8/8 |
| AI Knowledge Check | 6/8 (75%) |

ผลการตรวจสอบประกอบด้วยหลักฐานจาก Automated Tests, PowerShell, Browser Console การทดลองกับฮาร์ดแวร์จริง และการยืนยันของผู้ทดลอง โดยบางรายการเป็นการทดสอบซ้ำหรือเป็นส่วนหนึ่งของ Checklist ที่ใหญ่กว่า จึงไม่นำมารวมเป็นจำนวนกรณีทดสอบที่ไม่ซ้ำกันทั้งหมด

ผลการดำเนินงานแสดงให้เห็นว่าสามารถนำความรู้ด้าน Web Development มาประยุกต์ใช้ร่วมกับการสื่อสารข้อมูล การประมวลผลเซนเซอร์ และการควบคุมอุปกรณ์จริงได้ รวมถึงสามารถใช้ Software Testing ตรวจสอบตรรกะของโปรแกรมก่อนนำไปใช้งานร่วมกับฮาร์ดแวร์

อย่างไรก็ตาม ยังมีข้อจำกัดเกี่ยวกับการตรวจสอบการจัดเก็บค่า Volume และ Backlight ลงใน NVS การทดลองกับฮาร์ดแวร์รุ่นอื่น การวัดประสิทธิภาพการสื่อสาร และความเสถียรของระบบในระยะยาว ซึ่งสามารถนำไปศึกษาและพัฒนาเพิ่มเติมในอนาคต

---

## Overall Learning Reflection

### 1. ความรู้และทักษะที่ได้รับ

จากการศึกษาในรายวิชา ND02 ทำให้ข้าพเจ้ามีความเข้าใจเกี่ยวกับกระบวนการพัฒนา Web Application ที่สามารถเชื่อมต่อและควบคุมฮาร์ดแวร์ได้โดยตรงผ่าน Browser มากขึ้น โดยเฉพาะการใช้ Web Serial API ซึ่งช่วยให้สามารถสร้างส่วนติดต่อผู้ใช้สำหรับอุปกรณ์ไมโครคอนโทรลเลอร์ได้โดยไม่จำเป็นต้องพัฒนาโปรแกรม Desktop ขึ้นมาเฉพาะ

การศึกษา TypeScript ทำให้เข้าใจความสำคัญของการกำหนดชนิดข้อมูล การจัดโครงสร้างโปรแกรม และการแยกส่วนประมวลผลตรรกะออกจากส่วนแสดงผลและส่วนสื่อสารกับฮาร์ดแวร์ ซึ่งช่วยให้สามารถตรวจสอบและปรับปรุงโปรแกรมได้สะดวกขึ้น

นอกจากนี้ การศึกษา Binary Protocol, Protobuf, COBS และ CRC16 ทำให้เข้าใจว่าการสื่อสารระหว่าง Application กับไมโครคอนโทรลเลอร์จำเป็นต้องมีการกำหนดรูปแบบข้อมูล การแบ่งขอบเขตข้อความ และกลไกตรวจสอบความถูกต้องของข้อมูลอย่างชัดเจน

### 2. ประสบการณ์จากการลงมือปฏิบัติ

การทดลองกับบอร์ด WS28P ทำให้ได้เรียนรู้กระบวนการเชื่อมต่อฮาร์ดแวร์จริง การรับข้อมูลจากเซนเซอร์ และการส่งคำสั่งควบคุมอุปกรณ์ โดยพบว่าการพัฒนาโปรแกรมสำหรับ Embedded Devices ต้องพิจารณาความสามารถของฮาร์ดแวร์แต่ละรุ่นร่วมด้วย

ตัวอย่างที่สำคัญคือการตรวจสอบ Runtime Capability ของบอร์ด WS28P ซึ่งมีค่าเท่ากับ 0x3C ทำให้สามารถเลือกใช้ความสามารถของ IMU, RTC, Battery และ Physical Buttons ได้อย่างเหมาะสม รวมถึงปรับกิจกรรมที่เกี่ยวข้องกับ Microphone ให้เป็นการศึกษาข้อมูลความเร่งและการตรวจจับการเขย่าแทน

การพัฒนา Capstone Dashboard ช่วยให้ได้ฝึกนำองค์ความรู้จากหลายส่วนมาประยุกต์ใช้ร่วมกัน ตั้งแต่การจัดการ Connection State การรับข้อมูล การประมวลผลเหตุการณ์ และการส่งคำสั่งผ่าน Serial Session เดียว

### 3. การเรียนรู้จากปัญหาและการแก้ไข

ระหว่างการพัฒนาและทดลองพบปัญหาหลายประการ ทั้งด้านสภาพแวดล้อมของเครื่องมือ การเรียกใช้ Script การเชื่อมต่อฮาร์ดแวร์ และการสร้าง Production Application

| ปัญหาที่พบ | แนวทางแก้ไข | สิ่งที่ได้เรียนรู้ |
|---|---|---|
| Dependency Version Mismatch | ตรวจสอบข้อกำหนดของเครื่องมือและใช้ Vite+ Environment | ความสำคัญของความเข้ากันได้ระหว่างเครื่องมือพัฒนา |
| PowerShell Script ถูกบล็อก | ตรวจสอบ Source Code และแก้ไขเฉพาะไฟล์ที่เกี่ยวข้อง | การแก้ปัญหาโดยไม่เปลี่ยนนโยบายความปลอดภัยเกินความจำเป็น |
| Hardware Capability แตกต่างกัน | ตรวจสอบ Runtime BoardInfo | การออกแบบโปรแกรมให้เหมาะสมกับฮาร์ดแวร์จริง |
| การตรวจจับ Shake ซ้ำ | ใช้ Armed State และ Hysteresis | การประมวลผลเหตุการณ์จากเซนเซอร์อย่างเป็นระบบ |
| ความเสี่ยงจากการส่งคำสั่งซ้อน | ออกแบบ Command Busy Guard | การจัดการสถานะของระบบก่อนส่งคำสั่ง |
| Production Preview เปิดไม่ได้ | ตรวจสอบและสร้าง Production Artifacts | ความแตกต่างระหว่าง Development และ Production |

ประสบการณ์ดังกล่าวทำให้เข้าใจว่าการแก้ปัญหาควรเริ่มจากการตรวจสอบสาเหตุและหลักฐานที่เกิดขึ้นจริง ก่อนตัดสินใจปรับเปลี่ยนโปรแกรมหรือสภาพแวดล้อมของระบบ

### 4. การเรียนรู้ด้าน Software Testing

ก่อนการศึกษาในรายวิชานี้ การตรวจสอบโปรแกรมมักเน้นการทดลองใช้งานและสังเกตผลที่เกิดขึ้นเป็นหลัก การศึกษา Automated Testing ทำให้เห็นแนวทางการตรวจสอบโปรแกรมที่เป็นระบบมากขึ้น โดยสามารถกำหนดข้อมูลนำเข้า ผลที่คาดหวัง และเงื่อนไขสำหรับตัดสินผลการทดสอบได้อย่างชัดเจน

การทดลอง Boundary Value Analysis และ Negative Testing ช่วยให้เข้าใจว่าควรตรวจสอบโปรแกรมทั้งในกรณีปกติ กรณีที่อยู่บริเวณขอบเขต และกรณีที่ได้รับข้อมูลผิดปกติ

นอกจากนี้ ยังได้เรียนรู้ว่าการผ่าน Unit Test หรือ TypeScript Checking ไม่ได้หมายความว่าโปรแกรมจะทำงานถูกต้องในทุกสถานการณ์ การทดลองกับฮาร์ดแวร์จริงจึงยังมีความสำคัญ โดยเฉพาะการตรวจสอบผลตอบสนองทางกายภาพและพฤติกรรมของระบบเมื่อมีการรับส่งข้อมูลจริง

### 5. การสะท้อนคิดเกี่ยวกับการใช้ AI

การใช้ Generative AI ในการพัฒนา Mini-Project ช่วยสนับสนุนการศึกษา Source Code การอธิบายหลักการทำงาน การสร้างตัวอย่างโปรแกรม การวิเคราะห์ Error และการออกแบบกรณีทดสอบเพิ่มเติม

อย่างไรก็ตาม จากการทดลองพบว่าคำตอบของ AI ขึ้นอยู่กับข้อมูลและบริบทที่ได้รับ หากให้ข้อมูลไม่ครบถ้วน AI อาจเสนอแนวทางที่ไม่เหมาะสมกับฮาร์ดแวร์ หรือเสนอให้ทดสอบสิ่งที่ได้ดำเนินการไปแล้ว

ข้าพเจ้าจึงเห็นความสำคัญของการกำหนด Prompt ให้ชัดเจน โดยระบุวัตถุประสงค์ Source Code ที่เกี่ยวข้อง ข้อจำกัดของระบบ และเกณฑ์การตรวจสอบผลลัพธ์ รวมถึงตรวจสอบคำตอบของ AI กับข้อมูลต้นฉบับและผลการทดลองจริงก่อนนำไปใช้

```mermaid
flowchart LR
    A["Define Problem"]
    --> B["Provide Context"]
    B --> C["AI Assistance"]
    C --> D["Review Source Code"]
    D --> E["Execute and Test"]
    E --> F["Verify Actual Results"]
    F --> G["Document Learning"]

    F -->|พบข้อผิดพลาด| B
```

ประเด็นสำคัญที่ได้รับจากการศึกษาคือ AI สามารถช่วยวิเคราะห์และคาดการณ์ผลการทำงานของโปรแกรมได้ แต่ไม่สามารถใช้ผลการคาดการณ์แทนหลักฐานจากการทดลองจริง ผู้พัฒนายังคงต้องรับผิดชอบต่อความถูกต้องของ Source Code และผลการทำงานของระบบ

### 6. การนำความรู้ไปประยุกต์ใช้ในการจัดการเรียนการสอน

ในฐานะผู้สอนด้านอิเล็กทรอนิกส์และเมคคาทรอนิกส์ ข้าพเจ้าเห็นว่าสามารถนำองค์ความรู้จากรายวิชา ND02 ไปประยุกต์ใช้ในการออกแบบกิจกรรมการเรียนรู้ที่เชื่อมโยงการเขียนโปรแกรมกับการปฏิบัติงานด้านวิศวกรรมได้หลายลักษณะ

| แนวทางประยุกต์ใช้ | ลักษณะกิจกรรมการเรียนรู้ |
|---|---|
| Web-based Laboratory | ให้ผู้เรียนใช้ Browser เชื่อมต่อและทดลองกับไมโครคอนโทรลเลอร์ |
| IoT Dashboard | ให้ผู้เรียนพัฒนาโปรแกรมแสดงข้อมูลจากเซนเซอร์แบบ Real-time |
| Sensor-to-Actuator Control | ให้ผู้เรียนกำหนดเงื่อนไขจากข้อมูลเซนเซอร์เพื่อควบคุมอุปกรณ์ |
| Embedded Systems | ให้ผู้เรียนศึกษาการสื่อสารข้อมูลระหว่าง Software และ Hardware |
| Digital Twin | พัฒนาส่วนแสดงสถานะและควบคุมอุปกรณ์จริงผ่านแบบจำลองดิจิทัล |
| AI-assisted Programming | ให้ผู้เรียนใช้ AI ช่วยวิเคราะห์และพัฒนาโปรแกรม พร้อมตรวจสอบผลด้วยตนเอง |
| Software Testing | ฝึกให้ผู้เรียนออกแบบ Test Cases และตรวจสอบความถูกต้องของโปรแกรม |
| Learning Portfolio | ให้ผู้เรียนบันทึกกระบวนการพัฒนาและผลการทดลองผ่าน GitHub |

แนวทางดังกล่าวสามารถนำไปใช้เป็นพื้นฐานในการพัฒนาสื่อการเรียนรู้ ชุดฝึกปฏิบัติ และสิ่งแวดล้อมการเรียนรู้สำหรับรายวิชาที่เกี่ยวข้องกับไมโครคอนโทรลเลอร์ ระบบอัตโนมัติ IoT และ Digital Twin ได้

โดยเฉพาะการออกแบบกิจกรรมที่ให้ผู้เรียนได้สร้างโปรแกรม ทดลองกับฮาร์ดแวร์ วิเคราะห์ข้อผิดพลาด และปรับปรุงผลงานด้วยตนเอง ซึ่งเป็นทักษะสำคัญสำหรับการจัดการศึกษาด้านวิศวกรรมและครุศาสตร์อุตสาหกรรม

ทั้งนี้ แนวทางดังกล่าวเป็นแผนการนำความรู้ไปประยุกต์ใช้ในอนาคต ยังไม่ได้ดำเนินการทดลองกับกลุ่มผู้เรียนหรือประเมินผลทางการศึกษาใน Mini-Project นี้

### 7. แนวทางการพัฒนาตนเองในอนาคต

จากความรู้และประสบการณ์ที่ได้รับ ข้าพเจ้ามีความสนใจที่จะศึกษาและพัฒนาเพิ่มเติมในประเด็นต่อไปนี้

- การพัฒนา Web Application สำหรับควบคุมไมโครคอนโทรลเลอร์หลายรูปแบบ
- การสื่อสารข้อมูลผ่าน Web Serial, BLE, MQTT และ WebSocket
- การพัฒนา Digital Twin ที่เชื่อมโยงอุปกรณ์จริงกับแบบจำลองสามมิติ
- การประยุกต์ใช้ Edge AI ร่วมกับ Embedded Devices
- การพัฒนาสื่อและห้องปฏิบัติการเสมือนสำหรับการศึกษาทางวิศวกรรม
- การออกแบบกิจกรรมการเรียนรู้ที่ใช้ AI สนับสนุนการฝึกปฏิบัติ
- การพัฒนาทักษะด้าน Software Architecture และ Automated Testing
- การจัดเก็บและเผยแพร่ผลงานผ่าน Git และ GitHub อย่างเป็นระบบ

### 8. บทสะท้อนคิดสรุป

การศึกษาในรายวิชา ND02 ช่วยให้ข้าพเจ้ามองเห็นความสัมพันธ์ระหว่างการพัฒนา Software การสื่อสารข้อมูล และการควบคุมฮาร์ดแวร์ได้ชัดเจนขึ้น จากเดิมที่ให้ความสำคัญกับการเขียนโปรแกรมไมโครคอนโทรลเลอร์และการทำงานของวงจรอิเล็กทรอนิกส์ สามารถนำความรู้ด้าน Web Application มาใช้ร่วมกับระบบ Embedded Devices เพื่อสร้างส่วนติดต่อผู้ใช้ที่สามารถเข้าถึงและควบคุมอุปกรณ์ได้สะดวกยิ่งขึ้น

สิ่งที่ได้รับจาก Mini-Project จึงครอบคลุมทั้งความรู้ด้านเทคนิค กระบวนการพัฒนาโปรแกรม การแก้ปัญหา การตรวจสอบความถูกต้อง และการใช้ AI อย่างมีวิจารณญาณ ซึ่งสามารถนำไปต่อยอดในการพัฒนาตนเองและการจัดการเรียนการสอนด้านเทคโนโลยีและวิศวกรรมต่อไป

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
  