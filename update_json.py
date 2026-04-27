import json
import os
import random

json_path = 'mektepforma_400_products (1).json'

with open(json_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

schools = [
    "Школа-гимназия №159 (Алматы)",
    "НИШ ФМН (Астана)",
    "РШМС (Нур-Султан)"
]

stores = [
    "Алматы, ТЦ Адем",
    "Астана, ТЦ Артем",
    "Шымкент, ТЦ Мега"
]

for item in data:
    if 'name_kz' not in item:
        item['name_kz'] = item.get('name', '') + " (KZ)"
        
    if 'description' not in item:
        item['description'] = "Качественный товар для школьников. Сертифицировано в РК."
        item['description_kz'] = "Мектеп оқушыларына арналған сапалы тауар. ҚР-да сертификатталған."

    if 'schools' not in item:
        num_schools = random.randint(1, 3)
        item['schools'] = random.sample(schools, num_schools)

    if 'stocks' not in item:
        item['stocks'] = []
        for store in stores:
            item['stocks'].append({
                "store": store,
                "count": random.randint(0, 15)
            })

    if 'wholesalePrice' not in item:
        item['wholesalePrice'] = int(item.get('price', 0) * 0.7)

    if 'tag' not in item:
        r = random.random()
        if r < 0.1:
            item['tag'] = "sale"
        elif r < 0.2:
            item['tag'] = "new"
        elif r < 0.3:
            item['tag'] = "hit"

with open(json_path, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("JSON successfully updated.")
