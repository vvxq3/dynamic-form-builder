# Dynamic Form Builder - MERN Stack

A full-stack web application that allows users to create custom forms without writing code, share them through unique public URLs, and collect and manage responses. Built with MongoDB, Express.js, React.js, and Node.js.

## Features

### 1. Form Management
- Create, view, edit, and delete multiple forms
- Each form has a title and description
- Forms can be published or kept as drafts

### 2. Dynamic Form Builder
- Add, remove, and reorder fields with drag-and-drop
- Support for multiple field types:
  - Text input
  - Number input
  - Dropdown select
  - Radio buttons
  - Checkboxes
  - Date picker
- Configure field properties:
  - Label
  - Placeholder
  - Required/Optional
  - Options (for dropdown, radio, checkbox)
- Live preview of the form

### 3. Public Form Submission
- Each form generates a unique shareable URL
- Public forms render fields dynamically
- Input validation on both frontend and backend
- Beautiful, responsive form interface
- Success confirmation after submission

### 4. Response Management
- View all responses for each form in a table
- Display submission timestamp
- Export responses to CSV format
- Delete individual responses

### 5. User Interface
- Modern, professional design with Tailwind CSS
- Responsive layout (works on mobile, tablet, desktop)
- Smooth animations and transitions
- Toast notifications for user feedback
- Clean, intuitive navigation

## Tech Stack

### Frontend
- **React.js** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **DnD Kit** - Drag and drop functionality
- **Axios** - HTTP client
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **nanoid** - Unique ID generation
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Project Structure

```
dynamic-form-builder/
├── client/                  # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   │   ├── Layout.jsx
│   │   │   ├── FieldPalette.jsx
│   │   │   ├── SortableField.jsx
│   │   │   ├── FieldPropertiesPanel.jsx
│   │   │   ├── FormPreview.jsx
│   │   │   └── FormField.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── FormBuilder.jsx
│   │   │   ├── PublicForm.jsx
│   │   │   ├── Responses.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/       # API services
│   │   │   └── api.js
│   │   ├── lib/            # Utility functions
│   │   │   └── utils.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── server/                  # Backend Node.js application
    ├── src/
    │   ├── controllers/    # Request handlers
    │   │   ├── formController.js
    │   │   └── responseController.js
    │   ├── models/         # Mongoose schemas
    │   │   ├── Form.js
    │   │   └── Response.js
    │   ├── routes/         # API routes
    │   │   ├── formRoutes.js
    │   │   └── responseRoutes.js
    │   ├── middleware/     # Custom middleware
    │   │   └── errorHandler.js
    │   ├── config/         # Configuration files
    │   │   └── database.js
    │   └── index.js        # Server entry point
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/form-builder
CLIENT_URL=http://localhost:5173
```

5. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start on http://localhost:5000

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the client directory (optional):
```bash
cp .env.example .env
```

4. Configure environment variables in `.env` (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm run dev
```

The application will open at http://localhost:5173

### Database Setup

#### Local MongoDB
```bash
# Start MongoDB service
mongod
```

#### MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in server `.env` file

## API Endpoints

### Forms
- `POST /api/forms` - Create a new form
- `GET /api/forms` - Get all forms
- `GET /api/forms/:id` - Get a form by ID
- `GET /api/forms/url/:uniqueUrl` - Get a form by unique URL
- `PUT /api/forms/:id` - Update a form
- `DELETE /api/forms/:id` - Delete a form

### Responses
- `POST /api/responses` - Submit a form response
- `GET /api/responses/form/:formId` - Get all responses for a form
- `DELETE /api/responses/:id` - Delete a response

## Database Schema

### Form Schema
```javascript
{
  title: String (required),
  description: String,
  fields: [
    {
      id: String,
      type: String (text|number|dropdown|radio|checkbox|date),
      label: String,
      placeholder: String,
      required: Boolean,
      options: [String],
      order: Number
    }
  ],
  uniqueUrl: String (unique),
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Response Schema
```javascript
{
  formId: ObjectId (ref: Form),
  answers: Map<String, Mixed>,
  submittedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Usage Guide

### Creating a Form
1. Click "Create Form" on the dashboard
2. Enter form title and description
3. Add fields from the left palette by clicking on field types
4. Configure each field's properties in the right panel:
   - Change label and placeholder
   - Mark as required/optional
   - Add options for dropdown/radio/checkbox fields
5. Drag and drop fields to reorder them
6. Click "Preview" to see how the form looks
7. Click "Save" to save your changes
8. Click "Publish" to make the form available publicly

### Sharing a Form
1. Publish the form
2. Click "Copy Link" button
3. Share the URL with respondents

### Viewing Responses
1. Click "Responses" button on a form card
2. View all submissions in a table
3. Export data to CSV for analysis
4. Delete individual responses if needed

## Application Flow

1. **Dashboard** - Landing page showing all created forms
2. **Form Builder** - Interactive editor for creating/editing forms
3. **Public Form** - Standalone page where users can fill and submit forms
4. **Responses** - Data table showing all form submissions

## Code Quality Features

- **Error Handling** - Comprehensive error handling on both client and server
- **Input Validation** - Frontend and backend validation for data integrity
- **Responsive Design** - Works seamlessly across all device sizes
- **Clean Code** - Modular, maintainable code structure
- **REST API** - Standard RESTful API design
- **Environment Variables** - Secure configuration management

## Sample Data

The application includes automatic form creation with sample fields to demonstrate functionality. You can:
- Create a contact form
- Create a survey form
- Create a registration form

## Demonstration Points

### Application Flow
1. Forms are created in the Form Builder
2. Fields are dynamically added and configured
3. Forms are published and given unique URLs
4. Users submit responses through public forms
5. Responses are stored in MongoDB
6. Admins can view and export responses

### Database Design
- **Forms Collection**: Stores form definitions with embedded field schemas
- **Responses Collection**: Stores submissions with field-value mappings
- **Relationships**: Responses reference Forms via ObjectId

### API Implementation
- RESTful API architecture
- Proper HTTP methods (GET, POST, PUT, DELETE)
- Error handling middleware
- Input validation
- CORS configuration for cross-origin requests

### Code Modification Example
To add a new field type (e.g., email):

1. Update Form model (server/src/models/Form.js):
```javascript
type: {
  type: String,
  enum: ['text', 'number', 'dropdown', 'radio', 'checkbox', 'date', 'email'],
  required: true,
}
```

2. Add to field palette (client/src/components/FieldPalette.jsx):
```javascript
{ type: 'email', label: 'Email', icon: Mail }
```

3. Add render case in FormField component (client/src/components/FormField.jsx):
```javascript
case 'email':
  return (
    <input
      type="email"
      value={value || ''}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={field.placeholder}
      className="input-field"
    />
  )
```

## Security Considerations

- Input sanitization on backend
- Environment variables for sensitive data
- CORS configuration
- No authentication required for MVP (can be added)

## Future Enhancements

- User authentication and authorization
- Form templates
- File upload fields
- Conditional logic (show/hide fields based on answers)
- Form response analytics and charts
- Email notifications
- Multi-language support
- Form themes and customization
- Duplicate form feature
- Form archiving

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access (for MongoDB Atlas)

### Port Already in Use
```bash
# Change PORT in server/.env
PORT=5001
```

### CORS Errors
- Verify CLIENT_URL in server/.env matches frontend URL
- Check CORS configuration in server/src/index.js

## License

This project is created for educational purposes.

## Author

Developed as part of MERN Stack Dynamic Form Builder task.

---

**Note**: This is a demonstration project. For production use, consider adding:
- User authentication
- Rate limiting
- Input sanitization libraries
- Database indexing
- Logging system
- Automated tests
- CI/CD pipeline
