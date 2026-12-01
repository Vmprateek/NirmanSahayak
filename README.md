# Nirman Sahayak

Spring Boot backend for a construction marketplace: users find and post machinery, materials, service providers, work and open requests by location / PIN code.

## Stack

- Java 17, Spring Boot 3.3, Maven
- PostgreSQL (JPA), Redis
- JWT auth with phone OTP (Twilio)
- AWS S3 for image uploads

## Configuration

Secrets are read from environment variables (see `src/main/resources/application.yml`):

| Variable | Default |
| --- | --- |
| `DB_URL` | `jdbc:postgresql://localhost:5432/nirmansahayak` |
| `DB_USERNAME` | `postgres` |
| `DB_PASSWORD` | _(empty)_ |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | _(empty)_ |
| `AWS_REGION` | `eu-north-1` |
| `AWS_BUCKET_NAME` | `nirmansahayak` |
| `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` / `TWILIO_PHONE_NUMBER` | _(empty)_ |

## Run

```bash
./mvnw spring-boot:run
```

The API is served under `/api/v1`.
