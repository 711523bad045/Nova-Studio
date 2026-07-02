# Nova Studio

Nova Studio is a modern digital agency portfolio website built using Next.js and Tailwind CSS. The project was created to showcase web development, UI/UX design, and branding services through a clean and responsive interface.

It also includes an AI chatbot for answering visitor questions and a contact form that sends enquiries directly to email.

## Live Website

https://nova-studio-rho.vercel.app/

## Technologies Used

- Next.js 16
- React
- TypeScript
- Tailwind CSS v4
- Groq API
- Resend Email API
- next-themes
- Lucide React

## Features

- Responsive design
- Light and dark mode
- AI-powered chatbot
- Contact form with email notifications
- Portfolio section
- Services section
- Mobile-friendly layout
- Smooth scrolling navigation

## Getting Started

Clone the repository

```bash
git clone https://github.com/711523bad045/nova-studio.git
```

Go to the project folder

```bash
cd nova-studio
```

Install dependencies

```bash
npm install
```

Create a `.env.local` file

```env
GROQ_API_KEY=your_groq_api_key
RESEND_API_KEY=your_resend_api_key
```

Start the development server

```bash
npm run dev
```

Open your browser and visit

```
http://localhost:3000
```

## Project Structure

```
src
├── app
├── components
│   ├── layout
│   ├── providers
│   ├── sections
│   └── ui
├── data
└── public
```

## AI Chatbot

The chatbot is powered by the Groq API and answers questions related to Nova Studio's services, projects, pricing, and web development.

## Contact Form

The contact form is integrated with Resend. Every enquiry submitted through the website is delivered directly to the configured email address.

## Future Improvements

- CMS integration
- Admin dashboard
- Blog section
- Appointment booking
- More portfolio projects

## Author

Rajesh N

GitHub: https://github.com/711523bad045

Portfolio: https://nova-studio-rho.vercel.app/

## License

This project is available for learning and personal portfolio use.
