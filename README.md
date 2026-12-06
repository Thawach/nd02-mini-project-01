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
| Week 01 | Introduction | Pending |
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

### Introduction

เนื้อหาจะเพิ่มเติมภายหลังจากศึกษาเอกสาร Week 01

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
  