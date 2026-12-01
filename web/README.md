# Nirman Sahayak – Web

React + Vite + TypeScript + Tailwind frontend for the Nirman Sahayak Spring Boot API, built from the "Nirman Shayak - Web version" Figma file.

## Run

```bash
cd web
npm install
npm run dev        # http://localhost:5173
```

`/api` is proxied to `http://localhost:8080` (override with `VITE_API_TARGET`). Start the backend with `./mvnw spring-boot:run` from the repo root.

| Env var | Default | Purpose |
| --- | --- | --- |
| `VITE_API_TARGET` | `http://localhost:8080` | Dev-server proxy target |
| `VITE_API_BASE` | `/api/v1` | API base URL used by the browser (set to the full backend URL for production builds) |
| `VITE_DEMO_FALLBACK` | `true` | Show sample data when the API is unreachable. Set to `false` in production |

For production builds served from another origin, set `app.cors.allowed-origins` (comma-separated) in the backend.

## Pages

| Route | Figma frame |
| --- | --- |
| `/` | 1. Home |
| `/work`, `/work/list`, `/work/:id` | 4. All posted work, 5. Work summary, 5.A View details |
| `/materials`, `/materials/:id` | 7. Material summary, 7.A |
| `/machinery`, `/machinery/:id` | 9. Machinery summary, 9.A |
| `/requests`, `/requests/:id` | 10. Request summary, 10.A |
| `/services`, `/material-vendors`, `/machinery-vendors`, `/provider` | 11–13 vendor lists, 11.B vendor profile |
| `/who-are-you` | 2. Who are you? |
| `/offer`, `/offer/work`, `/offer/material`, `/offer/machinery` | 15. What are you offering, 15.A–C |
| `/request` | 14. Request something |
| `/activity` | 16. My activity |
| `/profile` | 17. Profile tabs |
| `/notifications` | 18. Notifications |

Images in `public/assets` were cropped from Figma screenshots because the Figma account's rate limit blocked original asset export; replace them with the original exports when available.
