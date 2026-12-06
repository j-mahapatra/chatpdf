# ChatPDF

This is a web application that allows user to talk to PDFs with the power of AI.

## Getting Started

- Copy the content of `.env.example` into `.env` file.

- Run the development server:

```
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Screenshots

### Homepage

![ChatPDF homepage with an interactive sample PDF conversation](docs/screenshots/homepage.webp)

### PDF upload

![Signed-in homepage with a PDF upload panel and a link to saved documents](docs/screenshots/pdf-upload.webp)

### Chat workspace

![PDF viewer beside a conversation about the GPT-4 Technical Report](docs/screenshots/chat-workspace.webp)

### Sign in and sign up

| Sign in                                                | Sign up                                                |
| ------------------------------------------------------ | ------------------------------------------------------ |
| ![ChatPDF sign-in form](docs/screenshots/sign-in.webp) | ![ChatPDF sign-up form](docs/screenshots/sign-up.webp) |

# Tech Stack

- Next.js
- TailwindCSS
- Vercel AI SDK
- Langchain
- PineconeDB
- DrizzleORM
- Postgres
- AWS S3
- Stripe
