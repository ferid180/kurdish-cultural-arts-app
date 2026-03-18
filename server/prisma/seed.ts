import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.eventTranslation.deleteMany();
  await prisma.articleTranslation.deleteMany();
  await prisma.mediaTranslation.deleteMany();
  await prisma.event.deleteMany();
  await prisma.article.deleteMany();
  await prisma.media.deleteMany();

  // Seed Events
  const event1 = await prisma.event.create({
    data: {
      date: new Date('2026-05-20T19:00:00Z'),
      location: 'Diyarbakır, Kurdîstan',
      category: 'Music',
      translations: {
        create: [
          { language: 'ku-latn', title: 'Konsera Muzîka Kurdî', description: 'Şevek tijî muzîk û huner li paytexta çandê.' },
          { language: 'tr', title: 'Kürt Müziği Konseri', description: 'Kültür başkentinde müzik ve sanat dolu bir gece.' },
          { language: 'en', title: 'Kurdish Music Concert', description: 'A night full of music and art in the capital of culture.' },
          { language: 'ku-arab', title: 'کۆنسێرتی مۆسیقای کوردی', description: 'شەوێکی پڕ لە مۆسیقا و هونەر لە پایتەختی کولتوور.' }
        ]
      }
    }
  });

  // Seed Articles
  const article1 = await prisma.article.create({
    data: {
      category: 'History',
      imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b7a?q=80&w=1000&auto=format&fit=crop',
      translations: {
        create: [
          { language: 'ku-latn', title: 'Dîroka Newrozê', content: 'Newroz simbola nûbûn û azadiyê ye di çanda Kurdî de...' },
          { language: 'tr', title: 'Newroz Tarihi', content: 'Newroz, Kürt kültüründe yenilenme ve özgürlüğün sembolüdür...' },
          { language: 'en', title: 'History of Newroz', content: 'Newroz is the symbol of renewal and freedom in Kurdish culture...' },
          { language: 'ku-arab', title: 'مێژووی نەورۆز', content: 'نەورۆز هێمای نوێبوونەوە و ئازادییە لە کولتووری کوردیدا...' }
        ]
      }
    }
  });

  // Seed Media
  await prisma.media.create({
    data: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1582213776866-33058f1cbd72?q=80&w=1000&auto=format&fit=crop',
      translations: {
        create: [
          { language: 'ku-latn', title: 'Govenda Kurdî', description: 'Govenda gelêrî ya Kurdistanê.' },
          { language: 'tr', title: 'Kürt Halayı', description: 'Kürdistan halk oyunları.' },
          { language: 'en', title: 'Kurdish Dance', description: 'Traditional Kurdish folk dance.' },
          { language: 'ku-arab', title: 'شایی کوردی', description: 'هەڵپەڕکێی فۆلکلۆری کوردی.' }
        ]
      }
    }
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
