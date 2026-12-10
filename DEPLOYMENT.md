# Free demo deployment on Render

The repository includes a Render Blueprint at `render.yaml` with two services:

- `privagraph-frontend`: the Vite/React static site.
- `privagraph-api`: the FastAPI service, configured to use Neo4j Aura and Neon PostgreSQL.

The API service pins Python to 3.13.5 and spaCy to the compatible 3.8 line so Render's resolver does not try unsupported Python versions.

## Deploy

1. Push this repository to a Git provider that Render can access.
2. In Render, choose **New → Blueprint**, select the repository, and apply `render.yaml`.
3. During setup, provide `DATABASE_URL` from Neon, `NEO4J_URI`, `NEO4J_USER`, and `NEO4J_PASSWORD` from Aura.
4. Set `VAULT_MASTER_KEY` to a fresh 64-character hexadecimal key. Generate one with:

   ```sh
   python -c "import os; print(os.urandom(32).hex())"
   ```

5. Wait for both services to deploy. The frontend gets the API service URL from Render. If Render assigns a different frontend subdomain than `privagraph-frontend.onrender.com`, update `FRONTEND_URL` and `CORS_ORIGINS` on the API service to that exact origin, then redeploy it.
6. If using Google login, add the deployed callback URL to the Google OAuth client: `https://privagraph-api.onrender.com/api/v1/auth/google/callback`. If Render assigns a different API hostname, use that hostname instead.

The Aura database name defaults to `neo4j`, as used by AuraDB. If the instance reports a different database name, set `NEO4J_DATABASE` on the API service.

## Move the current local graph to Aura

The deploy does not automatically upload `data/graph.json`. To migrate that graph, run `python migrate_to_neo4j.py` from a trusted local checkout after setting `NEO4J_URI`, `NEO4J_USER`, and `NEO4J_PASSWORD` to the Aura credentials. The migration script is idempotent and keeps the local JSON file. Do this before deploying if the hosted app should start with the existing graph.

## Free-tier data limits

Render's free web service has an ephemeral filesystem and can spin down after inactivity. This app still keeps the encrypted vault, passage index, document registry, and audit log in local files; uploads and those records can disappear after a restart or redeploy. The graph itself is stored in Aura, while users and conversations are stored in Neon. Use this deployment for a demo with disposable data. For durable document data, move the local stores to persistent storage before relying on the hosted service.

The API service can take about a minute to wake after idling. Free plans and resource limits can change; check the providers' current plan pages before deployment.
