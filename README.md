# ByteNGadgets – Backend

## Project Description

**ByteNGadgets Server** is a **REST API** built with **Express.js** and **MongoDB Atlas**.
It manages gadgets data for the ByteNGadgets client-side application.

## Setup & Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/mahnafdev/byte-n-gadgets-server.git
    ```

2. Go to the project directory:

    ```bash
    cd byte-n-gadgets-server
    ```

3. Create a `.env.local` file at the root directory and paste:

    ```env
    DB_USERNAME=your_db_username
    DB_PASSWORD=your_db_password
    ```

4. Run the development server:
    ```bash
    npm run dev
    ```

🎉 Congrats! The server will be running at [localhost:5100](http://localhost:5100).

## Route Summary

### Gadgets Routes (`/gadgets/`)

-   GET `/gadgets` – Get all gadgets
-   GET `/gadgets/:id` – Get a single gadget by ID
-   POST `/gadgets` – Insert a new gadget
