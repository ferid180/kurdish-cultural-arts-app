"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function testConnection() {
    try {
        console.log('Testing Prisma connection...');
        const events = await prisma.event.findMany();
        console.log('Connection successful, events count:', events.length);
    }
    catch (error) {
        console.error('Connection failed:');
        console.error(error);
    }
    finally {
        await prisma.$disconnect();
    }
}
testConnection();
