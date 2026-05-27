# Conference Management App - Salesforce

## Project Overview
A custom Salesforce application built using Apex and Lightning Web Components (LWC) to manage conference speakers, sessions, and scheduling.

This application allows users to:
- Search speakers
- Manage sessions
- Check speaker availability
- Prevent overlapping session assignments
- Create assignments using a custom Lightning interface

---

## Features

### Speaker Management
- Store speaker details
- Search speakers by name and speciality

### Session Management
- Create conference sessions
- Manage session timings and levels

### Conflict Detection
Implemented bulk-safe Apex trigger logic to prevent speakers from being assigned to overlapping sessions.

### Availability Validation
Checks speaker availability before assignment creation.

### Lightning Web Components (LWC)
Custom UI built using:
- Parent-child communication
- Lightning Message Service (LMS)
- Data tables
- Toast notifications

---

## Technologies Used

- Salesforce Apex
- Lightning Web Components (LWC)
- SOQL
- Lightning Message Service (LMS)
- Salesforce DX
- JavaScript
- HTML/CSS

---

## Custom Objects

### Speaker__c
- Name
- Email
- Bio
- Speciality__c

### Session__c
- Title
- Session_Date__c
- Start_Time__c
- End_Time__c
- Level__c

### Speaker_Assignment__c
Junction object between:
- Speaker__c
- Session__c

---

## Apex Features

- Bulk-safe trigger
- Collections (Map, Set)
- Conflict validation
- Efficient SOQL queries

---

## LWC Components

### speakerSearch
Search speakers using filters.

### speakerList
Displays speakers using lightning-datatable.

### bookSession
Displays speaker details and handles assignment creation.

---

## Advanced Concepts Used

- Apex Collections
- Bulkification
- LMS Communication
- Parent-Child Communication
- Toast Notifications
- Dynamic UI Updates

---

## Deployment

This project was developed using Salesforce DX and deployed into a Salesforce Developer Edition Org.

---

## Author

Manjusha Damacharla
