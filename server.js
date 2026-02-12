const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const ejs = require('ejs');
const pug = require('pug');

const pagesRouter = require('./routes/pages');
const themeRouter = require('./routes/theme');
const authRouter = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;

app.engine('ejs', ejs.renderFile);
app.engine('pug', pug.__express);

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', pagesRouter);
app.use('/theme', themeRouter);
app.use('/auth', authRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
