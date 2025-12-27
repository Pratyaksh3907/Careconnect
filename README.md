# 🏥 CareConnect

**CareConnect** is a modern healthcare management platform that connects patients with healthcare providers through an intelligent appointment booking system powered by AI. The application features separate portals for patients, doctors, and administrators to streamline healthcare services.

## ✨ Features

### Patient Features
- 🔐 **User Authentication** - Secure signup and login system
- 📅 **Appointment Booking** - Book appointments with doctors across various departments
- 🤖 **AI-Powered Recommendations** - Get intelligent doctor recommendations based on your symptoms
- 📋 **Appointment Management** - View and manage your appointments
- 🏥 **Department Browse** - Explore different medical departments and specialties
- 💬 **AI Chat Assistant** - Interactive AI assistant to guide you through the healthcare journey

### Doctor Features
- 👨‍⚕️ **Doctor Dashboard** - Comprehensive dashboard to manage appointments
- 📊 **Appointment View** - View all scheduled appointments with patient details
- 👤 **Profile Management** - Manage doctor profile and specializations
- 🔔 **Real-time Updates** - Stay updated with new appointment bookings

### Admin Features
- 🛠️ **Admin Dashboard** - Centralized control panel for system management
- 📈 **Analytics** - View system statistics and appointment trends
- 👥 **User Management** - Manage patients and doctors
- 🔍 **Appointment Oversight** - Monitor and manage all appointments across the platform

## 🏗️ Tech Stack

### Frontend
- **Framework:** React 18.2.0
- **Routing:** React Router DOM v6
- **Styling:** Bootstrap 5.3.8 + Custom CSS
- **Icons:** FontAwesome, Bootstrap Icons
- **Animations:** AOS (Animate on Scroll)
- **UI Components:** React Bootstrap
- **Build Tool:** React Scripts / Vite

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js 4.21.2
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Environment Variables:** dotenv
- **CORS:** Enabled for frontend communication

### AI Integration
- **Google Gemini AI** - Powers intelligent doctor recommendations and chat assistant features

## 📁 Project Structure

```
CareConnect/
├── frontend/               # React frontend application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── About.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── Appointments.js
│   │   │   ├── CheckAppointments.js
│   │   │   ├── Departments.js
│   │   │   ├── EditAppointment.js
│   │   │   ├── Footer.js
│   │   │   ├── Header.js
│   │   │   ├── Hero.js
│   │   │   ├── Login.js
│   │   │   ├── MakeAppointment.js
│   │   │   ├── Services.js
│   │   │   ├── Signup.js
│   │   │   └── Testimonials.js
│   │   ├── doctor/        # Doctor portal components
│   │   │   ├── DoctorAppointments.js
│   │   │   ├── DoctorDashboard.js
│   │   │   ├── DoctorLogin.js
│   │   │   ├── DoctorNavbar.js
│   │   │   ├── DoctorProfile.js
│   │   │   └── DoctorSidebar.js
│   │   ├── css/           # Stylesheets
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   ├── package.json
│   └── vite.config.js
│
├── backend/               # Express backend server
│   ├── controllers/       # Route controllers
│   ├── data/             # Data files (doctors.csv, etc.)
│   ├── middleware/       # Authentication & validation middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   │   ├── adminRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── authRoutes.js
│   │   ├── doctorRoutes.js
│   │   └── userRoutes.js
│   ├── scripts/          # Utility scripts
│   ├── utils/            # Helper functions
│   ├── server.js         # Server entry point
│   ├── package.json
│   └── .env             # Environment variables (not in git)
│
└── README.md            # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas cloud instance)
- Google Gemini API key (for AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/careconnect.git
   cd careconnect
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   # or
   npm start
   ```
   Backend will run on `http://localhost:5000`

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on `http://localhost:3000`

3. **Access the Application**
   - Patient Portal: `http://localhost:3000`
   - Doctor Portal: `http://localhost:3000/doctor-login`
   - Admin Portal: `http://localhost:3000/admin` (requires admin credentials)

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/doctor-login` - Doctor login

### Appointments
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Create new appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

### Doctors
- `GET /api/doctors` - Get all doctors (CSV format)
- `GET /api/doctors/:id` - Get doctor by ID

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID

### Admin
- `GET /api/admin/stats` - Get system statistics
- Various other admin management endpoints

## 🤖 AI Features

CareConnect leverages **Google Gemini AI** to provide:
- **Intelligent Doctor Recommendations** - Analyzes patient symptoms and medical history
- **Chat Assistant** - Conversational AI to guide patients through the booking process
- **RAG Implementation** - Retrieval Augmented Generation for contextual responses

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes and middleware
- CORS configuration
- Environment variable security

## 📦 Build & Deployment

### Frontend Build
```bash
cd frontend
npm run build
```

### Backend Deployment
The backend is ready for deployment to services like:
- Heroku
- DigitalOcean
- AWS EC2
- Railway
- Render

### Frontend Deployment
Configured for GitHub Pages deployment:
```bash
cd frontend
npm run deploy
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👥 Authors

- Initial development and design
- AI integration and RAG implementation

## 🙏 Acknowledgments

- Google Gemini AI for intelligent healthcare recommendations
- Bootstrap for responsive UI components
- MongoDB for flexible data storage
- React community for excellent documentation

## 📧 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Made with ❤️ for better healthcare accessibility**
