const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, 'mektepforma_400_products (1).json');
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

const schools = [
    "Школа-гимназия №159 (Алматы)",
    "НИШ ФМН (Астана)",
    "РШМС (Нур-Султан)"
];

const stores = [
    "Алматы, ТЦ Адем",
    "Астана, ТЦ Артем",
    "Шымкент, ТЦ Мега"
];

data.forEach((item) => {
    // Add KZ translation
    if (!item.name_kz) {
        item.name_kz = item.name + " (KZ)";
    }
    
    // Add description
    if (!item.description) {
        item.description = "Качественный товар для школьников. Сертифицировано в РК.";
        item.description_kz = "Мектеп оқушыларына арналған сапалы тауар. ҚР-да сертификатталған.";
    }

    // Add schools for smart filter (random assignment for demo)
    if (!item.schools) {
        const numSchools = Math.floor(Math.random() * 3) + 1; // 1 to 3 schools
        item.schools = [];
        for (let i = 0; i < numSchools; i++) {
            const randomSchool = schools[Math.floor(Math.random() * schools.length)];
            if (!item.schools.includes(randomSchool)) {
                item.schools.push(randomSchool);
            }
        }
    }

    // Add stocks
    if (!item.stocks) {
        item.stocks = stores.map(store => ({
            store: store,
            count: Math.floor(Math.random() * 15) // Random stock 0-14
        }));
    }

    // Add wholesale price
    if (!item.wholesalePrice) {
        item.wholesalePrice = Math.floor(item.price * 0.7); // 30% discount
    }

    // Add tags
    if (!item.tag) {
        const r = Math.random();
        if (r < 0.1) item.tag = "sale";
        else if (r < 0.2) item.tag = "new";
        else if (r < 0.3) item.tag = "hit";
    }
});

fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
console.log('JSON updated successfully with schools, stocks, name_kz, and wholesale prices.');
