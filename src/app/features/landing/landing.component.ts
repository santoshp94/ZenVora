import { Component } from '@angular/core';

interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

interface Story {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface Faq {
  question: string;
  answer: string;
  open: boolean;
}

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
  standalone: false,
})
export class LandingComponent {
  menuOpen = false;
  features: Feature[] = [
    { icon: '📦', title: 'Inventory Management', description: 'Track stock levels, categories, suppliers and purchase history in real time.' },
    { icon: '🧾', title: 'Order Processing', description: 'Manage customer and supplier orders with payment tracking and reminders.' },
    { icon: '📊', title: 'Smart Reports', description: 'Year-on-year growth, profit/loss, fast & slow moving items — all in one dashboard.' },
    { icon: '💸', title: 'Expenditure Tracking', description: 'Monitor salary, operational costs and expenditure breakdown by category.' },
    { icon: '👥', title: 'Team Management', description: 'Role-based access for Admin, Manager and Employee with organisation support.' },
    { icon: '🔒', title: 'Secure by Design', description: 'DPoP request signing, JWT auth, OTP verification and encrypted communication.' },
  ];

  plans: Plan[] = [
    {
      name: 'Starter',
      price: '₹499',
      period: '/ month',
      description: 'Perfect for individuals and small shops.',
      features: ['Up to 500 products', '2 users', 'Basic reports', 'Order management', 'Email support'],
      highlighted: false,
      cta: 'Get Started',
    },
    {
      name: 'Business',
      price: '₹1,499',
      period: '/ month',
      description: 'For growing businesses with teams.',
      features: ['Unlimited products', '10 users', 'Full dashboard & charts', 'Expenditure tracking', 'Priority support', 'Multi-role access'],
      highlighted: true,
      cta: 'Start Free Trial',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large organisations with custom needs.',
      features: ['Unlimited everything', 'Unlimited users', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee', 'On-premise option'],
      highlighted: false,
      cta: 'Contact Us',
    },
  ];

  stories: Story[] = [
    { name: 'Priya Sharma', role: 'Owner', company: 'Sharma Electronics', quote: 'InventoryMS transformed how we manage stock. We reduced overstock by 40% in the first month.', avatar: 'PS' },
    { name: 'Rahul Mehta', role: 'Operations Manager', company: 'Mehta Traders', quote: 'The reports dashboard gives us insights we never had before. Highly recommend for any growing business.', avatar: 'RM' },
    { name: 'Anita Desai', role: 'Founder', company: 'Desai Wholesale', quote: 'Managing 5 staff with different roles is seamless. The role-based access is exactly what we needed.', avatar: 'AD' },
  ];

  faqs: Faq[] = [
    { question: 'Is there a free trial?', answer: 'Yes, the Business plan comes with a 14-day free trial. No credit card required.', open: false },
    { question: 'Can I switch plans later?', answer: 'Absolutely. You can upgrade or downgrade your plan at any time from your account settings.', open: false },
    { question: 'Is my data secure?', answer: 'Yes. We use DPoP request signing, JWT authentication and OTP verification to keep your data safe.', open: false },
    { question: 'Do you support multiple organisations?', answer: 'Yes. The Business and Enterprise plans support multi-organisation setups with separate role management.', open: false },
    { question: 'What payment methods do you accept?', answer: 'We accept UPI, credit/debit cards and net banking. Enterprise billing is handled via invoice.', open: false },
  ];

  toggleFaq(faq: Faq): void {
    faq.open = !faq.open;
  }
}
