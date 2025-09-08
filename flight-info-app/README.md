# Flight Information System

A modern Angular web application for submitting flight information with secure authentication.

## Features

- Google Authentication integration
- Secure flight information form
- Real-time form validation
- API integration for data submission
- Responsive design for all devices

## Live Demo

🌐 **Live Application**: [https://flight-info-system.web.app](https://flight-info-system.web.app)

## Technology Stack

- Angular 20
- Firebase Authentication
- Firebase Hosting
- TypeScript
- SCSS
- Reactive Forms

## Getting Started

### Prerequisites

- Node.js (v18+)
- Angular CLI
- Firebase CLI

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/flight-info-system.git
cd flight-info-system
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
ng serve
```

4. Open `http://localhost:4200`

### Building for Production

```bash
ng build --configuration production
```

### Deployment

```bash
firebase deploy --only hosting
```

## Usage

1. Visit the application URL
2. Sign in with your Google account
3. Fill out the flight information form
4. Submit to send data to the API endpoint
5. Receive confirmation of successful submission

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── login/
│   │   └── flight-form/
│   ├── guards/
│   ├── services/
│   ├── models/
│   └── environments/
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
