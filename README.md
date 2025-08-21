# Sphere: AI-Powered Business Acquisition Platform

<p align="center">
  <strong>A modern B2B marketplace connecting business buyers and sellers using AI-driven insights and a streamlined, seller-initiated matching system.</strong>
</p>


### 🏢 **Business Context**

Sphere addresses critical inefficiencies in the traditional business acquisition market. The process is often opaque, reliant on brokers, and burdened with information asymmetry. Sphere creates a transparent, data-driven ecosystem that empowers both sellers and buyers, reducing friction and costs associated with M&A.

### ✨ **Key Features**

| For Sellers  Sellers | For Buyers Buyers |
| :--- | :--- |
| 🔍 **Smart Buyer Discovery**: Browse qualified buyer profiles. | 🎯 **Curated Opportunities**: Receive matches based on your thesis. |
| 📊 **Comprehensive Profiling**: Showcase detailed business metrics. | 🔬 **Due Diligence Tools**: Streamlined document review. |
| 📈 **Deal Pipeline Management**: Track acquisition progress visually. | 💬 **Secure Communication**: Integrated messaging and scheduling. |
| 🤖 **AI-Powered Valuation**: Get automated business valuation insights. | 💡 **Deal Analytics**: AI-powered financial and risk assessment. |

---

### 🛠️ **Technology Stack**

| Category | Technology |
| :--- | :--- |
| **Framework** | Next.js 14 (with App Router) |
| **Language** | TypeScript |
| **UI Components** | shadcn/ui |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React |
| **State Management**| React Hooks (useState, useContext) |
| **Deployment** | Vercel |

---

### 🚀 **Getting Started**

**Prerequisites:**
- Node.js v18.17 or later
- `pnpm` (recommended)

**Installation & Setup:**

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/rifkiandriyanto/sphere-platform
    cd sphere-platform
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Run the development server:**
    ```bash
    pnpm dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) to view the application.

---

### 📁 **Project Structure**

The project follows a feature-driven architecture using the Next.js App Router. This structure promotes scalability and maintainability by co-locating routes, components, and logic.

```
src/
├── app/                        # Next.js App Router: Routes & Pages
│   ├── (auth)/                 # Route group for authentication pages
│   ├── dashboard/              # Main user dashboard (protected route)
│   ├── deals/[id]/             # Individual deal management pages
│   ├── onboarding/             # Multi-step onboarding flows
│   │   ├── buyer/              # Buyer-specific onboarding
│   │   └── seller/             # Seller-specific onboarding
│   ├── profile/                # User profile view/edit page
│   └── settings/               # User account settings
│
├── components/                 # Reusable React components
│   ├── auth/                   # Authentication-related components
│   ├── dashboard/              # Components for the dashboard page
│   ├── layout/                 # Global layout components (e.g., headers)
│   ├── onboarding/             # Step components for onboarding flows
│   ├── profile/                # Modular components for the profile page
│   ├── settings/               # Tab components for the settings page
│   └── ui/                     # Base UI elements from shadcn/ui
│
├── hooks/                      # Custom React Hooks (e.g., use-mobile)
│
├── lib/                        # Core logic, utilities, and data
│   ├── data/                   # Static data, mock data, options
│   └── utils.ts                # Utility functions (e.g., cn)
│
└── styles/                     # Global styles
```

### 🎯 **Architectural Highlights**

-   **App Router**: Leverages Next.js 14 for clear, file-based routing and improved server-side rendering capabilities.
-   **Component-Driven UI**: Uses `shadcn/ui` for a composable and accessible design system. All pages are built from modular, reusable components found in `src/components`.
-   **Role-Based Logic**: The onboarding and dashboard experiences are tailored to `Buyer` and `Seller` roles, with distinct UI and logic paths.
-   **State Management**: Local state is managed with React Hooks (`useState`, `useReducer`), keeping components self-contained and predictable.

---

### 🔮 **Future Roadmap**

-   [ ] **Real-time Notifications**: Implement WebSockets for instant updates on matches and messages.
-   [ ] **Advanced AI Insights**: Integrate ML models for predictive deal success scoring.
-   [ ] **Secure Document Vault**: Enhance the document management system with advanced encryption and watermarking.
-   [ ] **Admin Dashboard**: Build a separate interface for platform administration and analytics.
-   [ ] **Third-Party Integrations**: Connect with financial institutions for lending and escrow services.

---

### 🤝 **Contributing**

Contributions are welcome! Please feel free to open an issue or submit a pull request.

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

### 📄 **License**

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.