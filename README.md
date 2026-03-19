## 💸 Refund API

[🇧🇷 Leia esta documentação em Português](./README.pt-BR.md)

Refund API is a REST API designed to manage reimbursement requests within corporate environments.

The system allows employees to submit reimbursement requests, while managers can review, search, and track these requests, utilizing authentication and Role-Based Access Control (RBAC).

## 👩‍💻 What I Learned

During the development of the Refund API, I practiced fundamental concepts for building modern, secure, and scalable APIs. The key takeaways include:

--> 1. Role-Based Access Control (RBAC): Implementation of distinct user roles (Employee and Manager), each with specific permissions to ensure secure resource access and clear separation of responsibilities.

--> 2. Data Validation with Zod: Creation of validation schemas to ensure data consistency and prevent invalid inputs.

--> 3. Data Modeling with Prisma ORM: Design of relational data models using Prisma, defining relationships between users, refund requests, and related entities.

--> 4. Reimbursement Workflow and Status Management: Implementation of a controlled lifecycle for refunds, allowing for the creation, review, and tracking of requests through state transitions.

--> 5. Authentication and Authorization: Building a secure authentication flow combined with authorization middlewares to protect sensitive application endpoints.

--> 6. File Upload Management: Handling reimbursement receipts with local disk storage, ensuring proper organization and processing of uploaded files.

## 💻 Project Structure

├── node_modules  #Dependencies (ignored by Git)

├── prisma  #Prisma schema, migrations, and client

├── src  #Backend source code

├── tmp   #Temporary files (local uploads)

├── .gitignore

├── package-lock.json

├── package.json

├── README.md

├── README-pt-BR.md

├── requests_insomnia.yaml  #API request collection for testing

└── tsconfig.json   #TypeScript configurations

## 💾 Prerequisites

--> Node.js

--> npm or yarn

--> Insomnia or Postman (to test endpoints)

## 🚀 How to Run the Project

--> Clone the repository

--> Install dependencies

--> Run Prisma migrations

--> Start the server in development mode

The API will be available at the configured project port.

## 🛠️ API Testing with Insomnia

--> Locate the requests_insomnia.yaml file

--> Import the file into Insomnia

--> All requests are pre-configured for the local API URL

This allows for easy testing of the following flows:

- User creation

- Authentication

- Reimbursement requests

- Listing reimbursements

- Filtering reimbursements by ID

- File upload

- Viewing uploaded files

## ⚙️ Technologies Used

--> Node.js

--> TypeScript

--> SQLite

--> Prisma ORM

--> Zod

--> Git & GitHub

## 📖 Detailed Documentation

--> [Access Full Documentation on Notion](https://marked-plier-cb8.notion.site/Refund-API-2ff46e0e5f808075adecf3c2cbf28b16)
