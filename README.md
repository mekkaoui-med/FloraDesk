# 🌿 FloraDesk – Nursery Inventory Management System

FloraDesk is a responsive web application designed to digitalize and simplify the daily inventory management of a plant nursery.

The application allows nursery staff to manage plant inventory, monitor stock levels, calculate financial indicators, and access real-time weather information based on a selected city.

Built entirely with **Vanilla JavaScript**, HTML5, and CSS3, FloraDesk provides a dynamic and user-friendly experience without relying on any JavaScript framework.

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Technologies](#-technologies)
- [APIs](#-apis)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [How to Use](#-how-to-use)
- [Learning Objectives](#-learning-objectives)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

## 🎯 Project Overview

Traditional inventory management in plant nurseries often relies on paper records, which can lead to inaccurate stock tracking, unexpected shortages, and difficulties in managing plant care.

FloraDesk addresses these challenges by providing a centralized digital solution that enables users to:

- Manage plant inventory through complete CRUD operations.
- Monitor stock levels and identify critical quantities.
- Track inventory performance through dynamic KPIs.
- Search, filter, and sort plants efficiently.
- Retrieve real-time weather information using a public weather API.
- Receive simple plant-care recommendations based on weather conditions.

## ✨ Features

### 1. Dashboard & Dynamic KPIs

A dashboard displaying real-time inventory statistics:

- **Total References:** Number of plant references.
- **Total Stock:** Overall quantity of plants available.
- **Total Inventory Value:** Financial value of the inventory, calculated in Moroccan Dirhams (DH).

All indicators are dynamically calculated from the inventory data.

### 2. Plant Inventory Management (CRUD)

Complete inventory management without page reloads.

- **Create:** Add new plants using a validated form.
- **Read:** Display plants dynamically using responsive cards.
- **Update:** Edit existing plant information.
- **Delete:** Remove plants after confirmation.

Each plant contains relevant information such as:

- Common name and scientific name.
- Category.
- Sunlight exposure.
- Available quantity.
- Unit price.
- Optional image URL.

**Critical Stock Alert**

A visual warning is automatically displayed when a plant's quantity is less than or equal to 5 units.

### 3. Search, Filtering & Sorting

Tools to quickly find and organize plants:

- Search by common or scientific name.
- Filter plants by category.
- Sort alphabetically (A–Z / Z–A).
- Sort by price (ascending / descending).
- Sort by available stock quantity.
- Display appropriate empty states when no results are found.

### 4. Real-Time Weather Information

FloraDesk integrates public APIs to retrieve weather information for a selected city.

Users can search for or select cities such as Rabat, Nador, Casablanca, Agadir, Marrakech, and Meknes.

The weather widget displays:

- Current temperature.
- Wind speed.
- Precipitation.
- Simple plant-care recommendations based on weather conditions.

**Weather API states:**

- Loading indicator while fetching data.
- Clear error messages if the request fails.
- Handling of invalid or unrecognized cities.

### 5. Data Persistence

The application can use `localStorage` to preserve:

- Plant inventory modifications.
- Newly added plants.
- Updated and deleted records.
- Last selected weather city.

This allows users to retain their changes after refreshing the page.

## 🛠️ Technologies


| Technology        | Purpose                                          |
| ----------------- | ------------------------------------------------ |
| HTML5             | Semantic structure and accessible forms          |
| CSS3              | Responsive design and styling                    |
| JavaScript (ES6+) | Application logic and DOM manipulation           |
| Fetch API         | Asynchronous HTTP requests                       |
| Open-Meteo        | Weather information                              |
| Geocoding API     | Convert city names into geographical coordinates |
| JSON              | Initial plant inventory data                     |
| localStorage      | Client-side data persistence                     |
| Git & GitHub      | Version control and project management           |

## 🌦️ APIs

FloraDesk uses the Open-Meteo public API to retrieve weather information without requiring an API key.

**1. Geocoding API**

Used to search for cities and retrieve their geographical coordinates (latitude and longitude).

Documentation: [https://open-meteo.com/en/docs/geocoding-api](https://open-meteo.com/en/docs/geocoding-api)

**2. Weather Forecast API**

Used to retrieve current weather conditions based on geographical coordinates.

Documentation: [https://open-meteo.com/en/docs](https://open-meteo.com/en/docs)

## 📁 Project Structure

```text
FloraDesk/
│
├── index.html
│
├── style.css 
│
|
│──── app.js
│──── api.js
├── validation.js
├── plants.json
|
│   
│
|
│  
│
└── README.md
```

*The structure may evolve as the application develops.*

## 🚀 Installation

Follow these steps to run FloraDesk locally.

**1. Clone the repository**

```bash
https://github.com/mekkaoui-med/FloraDesk/blob/main/app.js
```

**2. Navigate to the project directory**

```bash
cd FloraDesk
```

**3. Open the project**

Since the application loads local JSON data using `fetch()`, run it through a local development server rather than opening `index.html` directly.

You can use the VS Code Live Server extension.

**4. Access the application**

Open the local URL provided by your development server, usually:

```text
http://127.0.0.1:5500
```

## 💻 How to Use

1. Open the FloraDesk dashboard.
2. View the inventory statistics.
3. Browse the available plants.
4. Add, edit, or delete plant records.
5. Search for plants or filter them by category.
6. Sort the inventory according to your needs.
7. Select or search for a city to retrieve weather information.
8. Monitor critical stock alerts and weather-based care recommendations.

## 🎓 Learning Objectives

This project is designed to strengthen practical Front-End development skills through four main development areas:

**Sprint 1 – UI Integration & Responsive Design**

- Build semantic HTML structures.
- Create accessible interfaces and forms.
- Implement responsive layouts for mobile, tablet, and desktop.

**Sprint 2 – JavaScript, DOM & CRUD**

- Manipulate the DOM dynamically.
- Work with arrays of objects.
- Implement CRUD operations.
- Validate user input using Regular Expressions.
- Calculate business KPIs using `reduce()` and `filter()`.

**Sprint 3 – Asynchronous JavaScript & APIs**

- Load JSON data using `fetch()`.
- Consume external APIs using `async/await`.
- Handle loading, success, empty, and error states.
- Implement client-side data persistence.

**Version Control & Project Management**

- Use Git and GitHub.
- Follow a structured branching workflow.
- Write conventional commits.
- Organize development tasks using Agile methodology.

##

## Screenshots
![Home page](screenshots/home.png)


## 👨‍💻 Author

**Mekkaoui Mohamed**

Junior Full-Stack Developer | YouCode Student

- GitHub: [@mekkaoui-med](https://github.com/mekkaoui-med)

---

*FloraDesk – Simplifying plant inventory management through technology.*
