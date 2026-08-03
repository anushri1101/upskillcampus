const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../client")));
// =========================
// HOME ROUTE
// =========================

app.get("/", (req, res) => {
    res.send("📚 Welcome to Online Book Store API");
});


// =========================
// GET ALL BOOKS
// =========================

app.get("/books", (req, res) => {

    const filePath =
        path.join(__dirname, "data", "books.json");

    try {

        const books =
            JSON.parse(
                fs.readFileSync(
                    filePath,
                    "utf8"
                )
            );

        res.json(books);

    } catch (error) {

        res.status(500).json({
            message: "Unable to read books",
            error: error.message
        });

    }

});


// =========================
// GET SINGLE BOOK
// =========================

app.get("/books/:id", (req, res) => {

    const filePath =
        path.join(__dirname, "data", "books.json");

    try {

        const books =
            JSON.parse(
                fs.readFileSync(
                    filePath,
                    "utf8"
                )
            );


        const book =
            books.find(
                book =>
                    book.id ===
                    parseInt(req.params.id)
            );


        if (!book) {

            return res.status(404).json({
                message: "Book not found"
            });

        }


        res.json(book);

    } catch (error) {

        res.status(500).json({
            message: "Unable to read books",
            error: error.message
        });

    }

});


// =========================
// REGISTER USER
// =========================

app.post("/register", (req, res) => {

    const {
        name,
        email,
        password
    } = req.body;


    if (!name || !email || !password) {

        return res.status(400).json({
            message: "Please fill in all fields"
        });

    }


    const filePath =
        path.join(
            __dirname,
            "data",
            "users.json"
        );


    try {

        const users =
            JSON.parse(
                fs.readFileSync(
                    filePath,
                    "utf8"
                )
            );


        const existingUser =
            users.find(
                user =>
                    user.email.toLowerCase() ===
                    email.toLowerCase()
            );


        if (existingUser) {

            return res.status(409).json({
                message: "Email already registered"
            });

        }


        const newUser = {

            id: users.length + 1,

            name: name,

            email: email,

            password: password

        };


        users.push(newUser);


        fs.writeFileSync(
            filePath,
            JSON.stringify(
                users,
                null,
                2
            )
        );


        res.status(201).json({

            message:
                "Account created successfully",

            user: {

                id: newUser.id,

                name: newUser.name,

                email: newUser.email

            }

        });


    } catch (error) {

        res.status(500).json({

            message:
                "Unable to register user",

            error:
                error.message

        });

    }

});


// =========================
// LOGIN USER
// =========================

app.post("/login", (req, res) => {

    const {
        email,
        password
    } = req.body;


    if (!email || !password) {

        return res.status(400).json({

            message:
                "Please enter email and password"

        });

    }


    const filePath =
        path.join(
            __dirname,
            "data",
            "users.json"
        );


    try {

        const users =
            JSON.parse(
                fs.readFileSync(
                    filePath,
                    "utf8"
                )
            );


        const user =
            users.find(
                user =>
                    user.email.toLowerCase() ===
                    email.toLowerCase() &&
                    user.password === password
            );


        if (!user) {

            return res.status(401).json({

                message:
                    "Invalid email or password"

            });

        }


        res.json({

            message:
                "Login successful",

            user: {

                id: user.id,

                name: user.name,

                email: user.email

            }

        });


    } catch (error) {

        res.status(500).json({

            message:
                "Unable to login",

            error:
                error.message

        });

    }

});

// =========================
// GET ALL USERS
// =========================

app.get("/users", (req, res) => {

    const filePath = path.join(
        __dirname,
        "data",
        "users.json"
    );

    try {

        const users = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        // Don't send passwords to the frontend
        const safeUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            email: user.email
        }));

        res.json(safeUsers);

    } catch (error) {

        res.status(500).json({
            message: "Unable to read users",
            error: error.message
        });

    }

});


// =========================
// GET ALL ORDERS
// =========================

app.get("/orders", (req, res) => {

    const filePath = path.join(
        __dirname,
        "data",
        "orders.json"
    );

    try {

        const orders = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        res.json(orders);

    } catch (error) {

        res.status(500).json({
            message: "Unable to read orders",
            error: error.message
        });

    }

});
// =========================
// PLACE ORDER
// =========================

app.post("/orders", (req, res) => {

    const orderData =
        req.body;


    if (
        !orderData.userId ||
        !orderData.items
    ) {

        return res.status(400).json({

            message:
                "Invalid order data"

        });

    }


    const filePath =
        path.join(
            __dirname,
            "data",
            "orders.json"
        );


    try {

        const orders =
            JSON.parse(
                fs.readFileSync(
                    filePath,
                    "utf8"
                )
            );


        const newOrder = {

            id:
                orders.length + 1,

            userId:
                orderData.userId,

            customerName:
                orderData.customerName,

            email:
                orderData.email,

            phone:
                orderData.phone,

            address:
                orderData.address,

            city:
                orderData.city,

            pincode:
                orderData.pincode,

            paymentMethod:
                orderData.paymentMethod,

            items:
                orderData.items,

            orderDate:
                new Date().toISOString(),

            status:
                "Order Placed"

        };


        orders.push(newOrder);


        fs.writeFileSync(
            filePath,
            JSON.stringify(
                orders,
                null,
                2
            )
        );


        res.status(201).json({

            message:
                "Order placed successfully",

            order:
                newOrder

        });


    } catch (error) {

        res.status(500).json({

            message:
                "Unable to place order",

            error:
                error.message

        });

    }

});


// =========================
// GET ORDERS FOR USER
// =========================

app.get("/orders/:userId", (req, res) => {

    const userId =
        Number(req.params.userId);


    const filePath =
        path.join(
            __dirname,
            "data",
            "orders.json"
        );


    try {

        const orders =
            JSON.parse(
                fs.readFileSync(
                    filePath,
                    "utf8"
                )
            );


        const userOrders =
            orders.filter(
                order =>
                    Number(order.userId) ===
                    userId
            );


        res.json(userOrders);


    } catch (error) {

        res.status(500).json({

            message:
                "Unable to read orders",

            error:
                error.message

        });

    }

});

// =========================
// ADMIN - GET ALL USERS
// =========================

app.get("/admin/users", (req, res) => {

    const filePath = path.join(
        __dirname,
        "data",
        "users.json"
    );

    try {

        const users = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        const safeUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            email: user.email
        }));

        res.json(safeUsers);

    } catch (error) {

        res.status(500).json({
            message: "Unable to read users",
            error: error.message
        });

    }

});


// =========================
// ADMIN - GET ALL ORDERS
// =========================

app.get("/admin/orders", (req, res) => {

    const filePath = path.join(
        __dirname,
        "data",
        "orders.json"
    );

    try {

        const orders = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        res.json(orders);

    } catch (error) {

        res.status(500).json({
            message: "Unable to read orders",
            error: error.message
        });

    }

});
// =========================
// ADMIN - UPDATE ORDER STATUS
// =========================

app.put("/admin/orders/:id/status", (req, res) => {

    const orderId = Number(req.params.id);
    const { status } = req.body;

    const allowedStatuses = [
        "Order Placed",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled"
    ];

    // Check status
    if (!allowedStatuses.includes(status)) {

        return res.status(400).json({
            message: "Invalid order status"
        });

    }

    const filePath = path.join(
        __dirname,
        "data",
        "orders.json"
    );

    try {

        const orders = JSON.parse(
            fs.readFileSync(
                filePath,
                "utf8"
            )
        );

        // Find order
        const order = orders.find(
            order =>
                Number(order.id) === orderId
        );

        if (!order) {

            return res.status(404).json({
                message: "Order not found"
            });

        }

        // Update status
        order.status = status;

        // Save orders
        fs.writeFileSync(
            filePath,
            JSON.stringify(
                orders,
                null,
                2
            )
        );

        res.json({

            message:
                "Order status updated successfully",

            order: order

        });

    } catch (error) {

        res.status(500).json({

            message:
                "Unable to update order status",

            error:
                error.message

        });

    }

});
// =========================
// ADMIN - ADD BOOK
// =========================

app.post("/admin/books", (req, res) => {

    const {
        title,
        author,
        price,
        category,
        description,
        image
    } = req.body;

    if (
        !title ||
        !author ||
        !price ||
        !category ||
        !description
    ) {

        return res.status(400).json({
            message: "Please fill in all required fields"
        });

    }

    const filePath = path.join(
        __dirname,
        "data",
        "books.json"
    );

    try {

        const books = JSON.parse(
            fs.readFileSync(
                filePath,
                "utf8"
            )
        );

        const newId =
            books.length > 0
                ? Math.max(
                    ...books.map(book =>
                        Number(book.id)
                    )
                  ) + 1
                : 1;

        const newBook = {

            id: newId,

            title: title,

            author: author,

            price: Number(price),

            category: category,

            description: description,

            image: image || ""

        };

        books.push(newBook);

        fs.writeFileSync(
            filePath,
            JSON.stringify(
                books,
                null,
                2
            )
        );

        res.status(201).json({

            message:
                "Book added successfully",

            book: newBook

        });

    } catch (error) {

        res.status(500).json({

            message:
                "Unable to add book",

            error:
                error.message

        });

    }

});


// =========================
// ADMIN - EDIT BOOK
// =========================

app.put("/admin/books/:id", (req, res) => {

    const bookId =
        Number(req.params.id);

    const {
        title,
        author,
        price,
        category,
        description,
        image
    } = req.body;

    const filePath = path.join(
        __dirname,
        "data",
        "books.json"
    );

    try {

        const books = JSON.parse(
            fs.readFileSync(
                filePath,
                "utf8"
            )
        );

        const book =
            books.find(
                book =>
                    Number(book.id) ===
                    bookId
            );

        if (!book) {

            return res.status(404).json({

                message:
                    "Book not found"

            });

        }

        book.title =
            title;

        book.author =
            author;

        book.price =
            Number(price);

        book.category =
            category;

        book.description =
            description;

        book.image =
            image || "";

        fs.writeFileSync(
            filePath,
            JSON.stringify(
                books,
                null,
                2
            )
        );

        res.json({

            message:
                "Book updated successfully",

            book: book

        });

    } catch (error) {

        res.status(500).json({

            message:
                "Unable to update book",

            error:
                error.message

        });

    }

});


// =========================
// ADMIN - DELETE BOOK
// =========================

app.delete("/admin/books/:id", (req, res) => {

    const bookId =
        Number(req.params.id);

    const filePath = path.join(
        __dirname,
        "data",
        "books.json"
    );

    try {

        const books = JSON.parse(
            fs.readFileSync(
                filePath,
                "utf8"
            )
        );

        const bookIndex =
            books.findIndex(
                book =>
                    Number(book.id) ===
                    bookId
            );

        if (bookIndex === -1) {

            return res.status(404).json({

                message:
                    "Book not found"

            });

        }

        const deletedBook =
            books.splice(
                bookIndex,
                1
            )[0];

        fs.writeFileSync(
            filePath,
            JSON.stringify(
                books,
                null,
                2
            )
        );

        res.json({

            message:
                "Book deleted successfully",

            book:
                deletedBook

        });

    } catch (error) {

        res.status(500).json({

            message:
                "Unable to delete book",

            error:
                error.message

        });

    }

});
// =========================
// FORGOT PASSWORD
// =========================

app.post("/forgot-password", (req, res) => {

    const { email } = req.body;

    if (!email) {

        return res.status(400).json({
            message: "Please enter your email"
        });

    }

    const filePath = path.join(
        __dirname,
        "data",
        "users.json"
    );

    try {

        const users = JSON.parse(
            fs.readFileSync(
                filePath,
                "utf8"
            )
        );

        const user = users.find(
            user =>
                user.email.toLowerCase() ===
                email.toLowerCase()
        );

        if (!user) {

            return res.status(404).json({
                message:
                    "No account found with this email"
            });

        }

        res.json({

            message:
                "Email verified! You can now reset your password."

        });

    } catch (error) {

        res.status(500).json({

            message:
                "Unable to process password reset",

            error:
                error.message

        });

    }

});
// =========================
// RESET PASSWORD
// =========================

app.put("/reset-password", (req, res) => {

    const {
        email,
        newPassword
    } = req.body;


    if (!email || !newPassword) {

        return res.status(400).json({

            message:
                "Email and new password are required"

        });

    }


    if (newPassword.length < 6) {

        return res.status(400).json({

            message:
                "Password must be at least 6 characters"

        });

    }


    const filePath =
        path.join(
            __dirname,
            "data",
            "users.json"
        );


    try {

        const users =
            JSON.parse(
                fs.readFileSync(
                    filePath,
                    "utf8"
                )
            );


        const user =
            users.find(
                user =>
                    user.email.toLowerCase() ===
                    email.toLowerCase()
            );


        if (!user) {

            return res.status(404).json({

                message:
                    "User not found"

            });

        }


        // Update password
        user.password =
            newPassword;


        // Save updated users
        fs.writeFileSync(
            filePath,
            JSON.stringify(
                users,
                null,
                2
            )
        );


        res.json({

            message:
                "Password reset successfully"

        });


    } catch (error) {

        res.status(500).json({

            message:
                "Unable to reset password",

            error:
                error.message

        });

    }

});
// =========================
// START SERVER
// =========================

const PORT = 5000;

app.listen(PORT, () => {

    console.log(
        `🚀 Server running at http://localhost:${PORT}`
    );

});