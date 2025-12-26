const express = require("express");
const app = express();
const userRouter = require("./routes/userRoutes");
const sequelize = require("./utils/database");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", userRouter);

sequelize.sync().then(() => {
    app.listen(3000, () => {
        console.log('Server running on port 3000');
    })
})




