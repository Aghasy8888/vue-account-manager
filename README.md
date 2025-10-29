# Vue Account Manager

A modern, responsive web application for managing user accounts built with Vue 3, TypeScript, and PrimeVue.

## 🚀 Features

- ✨ **Account Management**: Create, edit, and delete user accounts
- 🔐 **Multiple Account Types**: Support for Local and LDAP account types
- 🏷️ **Labeling System**: Organize accounts with custom tags
- ✅ **Form Validation**: Real-time validation using Vee-Validate and Yup
- 💾 **Auto-save**: Automatic saving on field blur with smart save button control
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Built with PrimeVue components and Tailwind CSS
- 🔄 **State Persistence**: Data persists across browser sessions using Pinia

## 🛠️ Tech Stack

- **Framework**: [Vue 3](https://vuejs.org/) with Composition API
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/)
- **UI Framework**: [PrimeVue](https://primevue.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Form Validation**: [Vee-Validate](https://vee-validate.logaretm.com/) + [Yup](https://github.com/jquense/yup)
- **Icons**: [PrimeIcons](https://primevue.org/icons/)

## 📋 Prerequisites

- **Node.js**: `^20.19.0 || >=22.12.0`
- **npm**: (comes with Node.js)

## 🏗️ Project Setup

### Installation

Install dependencies:

```sh
npm install
```

### Development

Start the development server with hot-reload:

```sh
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Build for Production

Type-check, compile, and minify for production:

```sh
npm run build
```

The production build will be generated in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```sh
npm run preview
```

### Type Checking

Run TypeScript type checking:

```sh
npm run type-check
```

### Linting

Lint and fix code issues:

```sh
npm run lint
```

### Code Formatting

Format code using Prettier:

```sh
npm run format
```

## 📁 Project Structure

```
vue-account-manager/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Global styles and images
│   ├── common/            # Reusable UI components
│   ├── components/        # Feature components
│   ├── composables/       # Vue composition functions
│   ├── constants/        # Application constants
│   ├── stores/            # Pinia state management
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   ├── validation-schemas/ # Form validation schemas
│   ├── App.vue            # Root component
│   └── main.ts            # Application entry point
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
└── tailwind.config.js     # Tailwind CSS configuration
```

## 🔧 Key Features Implementation

### Auto-save Functionality

The application automatically saves changes when fields lose focus (blur event). The save button in the header is:

- **Disabled** when no fields have been modified
- **Disabled** after a successful save until new changes are made
- **Enabled** when any field is touched/modified

### Account Type Handling

- When switching from "Локальная" (Local) to "LDAP", the password field is automatically cleared
- A success notification is shown immediately after the change is saved
- The save button state is automatically managed

### Form Validation

- Real-time validation using Vee-Validate
- Validation schemas defined with Yup
- Error messages displayed inline with form fields
- Save button only allows saving when all validations pass

### Customizing Tailwind CSS

Modify `tailwind.config.js` to customize Tailwind CSS settings.

## 📚 Additional Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vite.dev/)
- [PrimeVue Documentation](https://primevue.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vee-Validate Documentation](https://vee-validate.logaretm.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📄 License

This project is private and not licensed for public use.
