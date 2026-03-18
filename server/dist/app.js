"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const prisma = new client_1.PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'kurdish-arts-secret-key-123';
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Auth Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token)
        return res.status(401).json({ error: 'Access denied' });
    jsonwebtoken_1.default.verify(token, JWT_SECRET, (err, user) => {
        if (err)
            return res.status(403).json({ error: 'Invalid token' });
        req.user = user;
        next();
    });
};
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'ADMIN')
        return res.status(403).json({ error: 'Admin access required' });
    next();
};
// Routes will be added here
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Kurdish Cultural Arts API is running' });
});
// AUTH ROUTES
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !(await bcryptjs_1.default.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
    }
    catch (error) {
        res.status(500).json({ error: 'Login failed' });
    }
});
// GET /api/events
app.get('/api/events', async (req, res) => {
    const { lang = 'en' } = req.query;
    try {
        const events = await prisma.event.findMany({
            include: {
                translations: {
                    where: { language: lang }
                }
            },
            orderBy: { date: 'desc' }
        });
        res.json(events.map(e => ({
            ...e,
            title: e.translations[0]?.title || 'No title',
            description: e.translations[0]?.description || ''
        })));
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch events' });
    }
});
// GET /api/articles
app.get('/api/articles', async (req, res) => {
    const { lang = 'en' } = req.query;
    try {
        const articles = await prisma.article.findMany({
            include: {
                translations: {
                    where: { language: lang }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(articles.map(a => ({
            ...a,
            title: a.translations[0]?.title || 'No title',
            content: a.translations[0]?.content || ''
        })));
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch articles' });
    }
});
// GET /api/media
app.get('/api/media', async (req, res) => {
    const { lang = 'en' } = req.query;
    try {
        const media = await prisma.media.findMany({
            include: {
                translations: {
                    where: { language: lang }
                }
            }
        });
        res.json(media.map(m => ({
            ...m,
            title: m.translations[0]?.title || 'No title',
            description: m.translations[0]?.description || ''
        })));
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch media' });
    }
});
// ADMIN CRUD - EVENTS
app.post('/api/admin/events', authenticateToken, async (req, res) => {
    const { date, location, category, mediaUrl, translations } = req.body; // translations: [{language, title, description}]
    try {
        const event = await prisma.event.create({
            data: {
                date: new Date(date),
                location,
                category,
                mediaUrl,
                translations: { create: translations }
            },
            include: { translations: true }
        });
        res.status(201).json(event);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create event' });
    }
});
app.put('/api/admin/events/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const { date, location, category, mediaUrl, translations } = req.body;
    try {
        await prisma.eventTranslation.deleteMany({ where: { eventId: id } });
        const event = await prisma.event.update({
            where: { id },
            data: {
                date: new Date(date),
                location,
                category,
                mediaUrl,
                translations: { create: translations }
            },
            include: { translations: true }
        });
        res.json(event);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update event' });
    }
});
app.delete('/api/admin/events/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.eventTranslation.deleteMany({ where: { eventId: id } });
        await prisma.event.delete({ where: { id } });
        res.json({ message: 'Event deleted' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete event' });
    }
});
// ADMIN CRUD - ARTICLES
app.post('/api/admin/articles', authenticateToken, async (req, res) => {
    const { mediaUrl, translations } = req.body;
    try {
        const article = await prisma.article.create({
            data: {
                mediaUrl,
                translations: { create: translations }
            },
            include: { translations: true }
        });
        res.status(201).json(article);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create article' });
    }
});
app.put('/api/admin/articles/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const { mediaUrl, translations } = req.body;
    try {
        await prisma.articleTranslation.deleteMany({ where: { articleId: id } });
        const article = await prisma.article.update({
            where: { id },
            data: {
                mediaUrl,
                translations: { create: translations }
            },
            include: { translations: true }
        });
        res.json(article);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update article' });
    }
});
app.delete('/api/admin/articles/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.articleTranslation.deleteMany({ where: { articleId: id } });
        await prisma.article.delete({ where: { id } });
        res.json({ message: 'Article deleted' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete article' });
    }
});
exports.default = app;
