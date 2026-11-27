# Enterprise Cloud Service Catalog

This Node.js and Express project presents a small cloud service catalog and exposes JSON endpoints for its services and runtime status. Run `npm install` to install dependencies, then use `npm start` to launch the application.

## Local and Vercel ports

Locally, the server uses port 8080 by default, which provides a predictable address such as `http://localhost:8080` for development and testing. The application also reads `process.env.PORT`, so a different local port can be selected without changing the source. In Vercel production, the platform manages the runtime and assigns routing dynamically rather than expecting the application to bind to a fixed public port. Exporting the Express app lets Vercel connect requests to the application through its deployment routing. This keeps local startup simple while allowing production traffic to use Vercel's managed infrastructure and URL routing.
