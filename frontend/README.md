# Kiln & Crema

React and Vite frontend for the Kiln & Crema café demo. Run `npm install` and `npm run dev` from this directory. Open [the local site](http://localhost:5173/).

The menu, collection checkout, order history and reservations use the [Fastify backend](../cafe-backend/README.md) at `http://localhost:4000/api/v1` by default. Apply the PostgreSQL migrations and run `npm run db:seed` from `cafe-backend` to load the 20-item GBP catalogue. The frontend imports that same catalogue for offline browsing. Deployments should build from a checkout containing both project directories. Checkout requires a customer account and records a demonstration order without payment.

The Visit page reads optional location and opening details from [the environment example](.env.example).

## Photography

The photos are available under the [Pexels License](https://www.pexels.com/license/).

| Local image | Source |
| --- | --- |
| Hero and espresso | [Top View of a Coffee in a Cup by Meryemce](https://www.pexels.com/photo/top-view-of-a-coffee-in-a-cup-22866230/) |
| Cold brew | [Cold Brew Coffee in a Cozy Café Setting](https://www.pexels.com/photo/cold-brew-coffee-in-a-cozy-cafe-setting-30471549/) |
| Iced latte | [A Person Pouring Coffee in the Glass by Adenrele Owoyemi](https://www.pexels.com/photo/a-person-pouring-coffee-in-the-glass-8619614/) |
| Flat white | [Person Performing Coffee Art by Chevanon Photography](https://www.pexels.com/photo/person-performing-coffee-art-302899/) |
| Bakery | [A Croissant and an Iced Coffee Served in a Cafe by Amar Preciado](https://www.pexels.com/photo/a-croissant-and-an-iced-coffee-served-in-a-cafe-16550821/) |
| Workshop | [Barista Holding a Portafilter at a Coffee Shop by Mike C](https://www.pexels.com/photo/barista-holding-a-portafilter-at-a-coffee-shop-38895687/) |
| Counter | [Cozy Coffee Shop Counter with Espresso Machine](https://www.pexels.com/photo/cozy-coffee-shop-counter-with-espresso-machine-35411022/) |
