# Laboration 2.2 REST-API 
Ett REST-API byggt med Fastify och Mongo DB för att lagra spel. Genom CRUD (Create, Read, Update, Delete) kan spel hämtas, läggas till, uppdateras och raderas via API:et. Laborationen är en del av kursen DT193G Fullstacksutveckling med ramverk.

## URL till REST-API
https://dt193-lab2-gamelog.onrender.com/games

## Teknik
* Databas: Mongo DB
* Databasserver: Mongo DB Atlas
* NPM-paket: mongoose, fastify, nodemon, dotenv

## Kom igång
* Klona ner repot.
* Kör npm install för att installera beroenden.
* Skapa en .env-fil (se example.env)
* Starta med npm run start.

## API
### Hämta alla spel:
`GET /games`

### Hämta spel efter id:
`GET /games/:id`

Exempel  `GET /games/6b328025fabdb286a4c3ae75`

Statuskod vid svar:

* **200 OK:** Om spel finns.
* **400 Bad request:** Om felaktigt id anges.
* **404 No found:** Om id inte hittas.
* **500 Internal Server Error**

## Lägga till objekt
`POST /games`

```
{
    "title":"The legend of Zelda: Ocarina of Time",
    "platform": "Nintendo Switch 2",
    "relaseYear": 2026,
    "hasPlayed": true
}
```

Statuskod vid svar:

* **201 Created:** Om spel läggs till.
* **400 Bad Request:** Om obligatoriska data saknas eller om felaktigt id anges.
* **409 Conflict:** Om titeln redan finns tillagd.
* **500 Internal Server Error**

### Uppdatera objekt
`PUT /games/:id`

Exempel  `PUT /games/6b328025fabdb286a4c3ae75`

Statuskod vid svar:

* **200 OK:** Om spel uppdateras.
* **400 Bad Request:** Om obligatoriska data saknas eller om felaktigt id anges.
* **404 Not found:** Om id inte hittas.
* **409 Conflict:** Om titeln redan finns sparad till en annat spel.
* **500 Internal Server Error**

### Radera objekt
`PUT /games/:id`

Exempel  `DELETE /games/6b328025fabdb286a4c3ae75`

Statuskod vid svar:

* **200 OK:** Om spel raderas.
* **400 Bad request:** Om felaktigt id anges.
* **404 No found:** Om ingen data hittas.
* **500 Internal Server Error**
