# Resource Exchange – Location-Based Rental Platform

## Overview

Resource Exchange is a web-based platform that allows users to rent and share underutilized resources within their nearby locations.

Instead of purchasing items that are needed only occasionally, users can find nearby owners who are willing to rent their unused resources. The platform connects resource owners and renters through location-based searching and provides an affordable and convenient resource-sharing experience.

## Key Features

- **User Authentication:** Secure user registration and login.
- **JWT Authentication:** Token-based authentication for securing APIs.
- **Resource Listing:** Users can list their unused resources for rent.
- **Location-Based Search:** Find available resources near the user's current location.
- **Distance Calculation:** Uses latitude, longitude, and the Haversine formula to calculate distances.
- **Nearby Resource Discovery:** Displays resources within a specified search radius.
- **Availability Management:** Users can manage the availability of their listed resources.
- **Rental Management:** Supports renting resources for a specified duration.
- **Damage Deposit:** Collects an advance refundable security deposit to protect resource owners.

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- REST APIs
- Microservices Architecture

### Frontend
- HTML
- CSS
- JavaScript / React

### Database
- MySQL

### Tools
- Eclipse IDE
- Visual Studio Code
- MySQL Workbench
- Postman
- Git & GitHub

## System Architecture

The application follows a client-server architecture.

1. The frontend allows users to register, log in, list resources, and search for nearby items.
2. REST APIs receive requests from the frontend.
3. Spring Boot services handle the business logic.
4. Spring Data JPA communicates with the MySQL database.
5. The backend returns responses in JSON format.
6. The frontend displays the retrieved information to users.

## Location-Based Search

One of the major features of Resource Exchange is location-based resource discovery.

1. The frontend obtains the user's latitude and longitude.
2. The coordinates are sent to the backend through an API request.
3. The backend searches for available resources matching the requested keyword.
4. The Haversine formula calculates the geographical distance between the user and resource owners.
5. Resources within the configured search radius are displayed to the user.

## Project Structure

```text
resource-exchange/
│
├── auth-service/
│   ├── src/
│   ├── pom.xml
│   └── frontend/
│       ├── src/
│       ├── public/
│       └── package.json
│
└── README.md
```

*The structure may vary depending on the actual service organization.*

## Future Enhancements

- Online payment gateway integration.
- Automated security deposit refunds.
- Real-time chat between owners and renters.
- Booking and rental history.
- Notifications for rental requests and approvals.
- Admin dashboard for platform management.

## Project Objective

The main objective of Resource Exchange is to encourage resource sharing, reduce unnecessary purchases, and make occasionally used resources accessible to people within nearby communities.

## Author

**Karthik**

B.Tech – Data Science

GitHub: https://github.com/karthikdev-dot
