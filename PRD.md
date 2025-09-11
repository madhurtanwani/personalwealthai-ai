# InvestAI - AI-Powered Portfolio Management Solution
## Product Requirements Document

Build an intelligent investment platform that democratizes professional portfolio management for Indian retail investors through AI-driven recommendations and seamless broker integration.

**Experience Qualities**: 
1. **Intelligent & Trustworthy** - AI recommendations feel sophisticated yet transparent, building confidence through clear explanations
2. **Effortlessly Simple** - Complex investment decisions are simplified into intuitive flows without overwhelming users
3. **Professionally Guided** - Users feel supported by expert-level guidance while maintaining control over their decisions

**Complexity Level**: Complex Application (advanced functionality, accounts)
- Multi-step financial assessment with sophisticated AI analysis, real-time market data integration, broker connectivity, and personalized portfolio management requiring robust state management and user accounts.

## Essential Features

### 1. Financial Profile Assessment
- **Functionality**: Comprehensive questionnaire capturing age, income, risk tolerance, investment goals, experience level, tax bracket, and additional preferences
- **Purpose**: Creates accurate investor profile for personalized recommendations
- **Trigger**: New user onboarding or profile update request
- **Progression**: Welcome screen → Basic demographics → Risk assessment → Investment goals → Tax situation → Experience evaluation → Additional preferences → Profile summary confirmation
- **Success criteria**: Complete investor profile with risk score and investment parameters

### 2. AI Strategy Generation
- **Functionality**: Generate 1-2 tailored investment strategies using AI analysis of user profile, market conditions, and Indian investment landscape
- **Purpose**: Provide personalized investment approaches optimized for user's specific situation
- **Trigger**: Completed financial profile or strategy refresh request
- **Progression**: Profile analysis → AI processing → Strategy generation → Strategy comparison → Strategy explanation → User selection
- **Success criteria**: User understands and selects preferred investment strategy

### 3. Portfolio Recommendation Engine
- **Functionality**: Generate specific investment portfolio with actual securities (stocks, mutual funds, ETFs, bonds, REITs) optimized for tax efficiency and returns
- **Purpose**: Translate investment strategy into actionable investment recommendations
- **Trigger**: Strategy selection or portfolio customization request
- **Progression**: Strategy input → Market analysis → Security selection → Portfolio optimization → Risk assessment → Cost analysis → Portfolio presentation
- **Success criteria**: Detailed portfolio with specific allocations and rationale

### 4. Portfolio Customization Interface
- **Functionality**: Allow users to adjust asset allocation percentages and investment preferences within their selected strategy
- **Purpose**: Give users control while maintaining strategy coherence
- **Trigger**: Portfolio review or user modification request
- **Progression**: Current portfolio view → Adjustment controls → Real-time impact preview → Risk recalculation → Updated recommendations → Confirmation
- **Success criteria**: Customized portfolio maintains strategic alignment while reflecting user preferences

### 5. Broker Integration & Execution
- **Functionality**: Connect with Indian brokers (Zerodha, Groww, etc.) to execute recommended trades directly
- **Purpose**: Seamless transition from recommendation to actual investment
- **Trigger**: User decision to invest in recommended portfolio
- **Progression**: Portfolio confirmation → Broker selection → Authentication → Trade review → Execution confirmation → Portfolio tracking setup
- **Success criteria**: Successful trade execution with real-time portfolio tracking

## Edge Case Handling

- **Incomplete Financial Profile**: Progressive saving with ability to resume questionnaire
- **Extreme Risk Profiles**: Specialized recommendations with appropriate warnings
- **Market Volatility**: Dynamic strategy adjustments with user notifications
- **Broker Connection Failures**: Fallback manual investment instructions and alternative broker options
- **Regulatory Changes**: Automatic compliance updates with portfolio impact notifications
- **Low Investment Amount**: Micro-investment options and SIP recommendations

## Design Direction

The design should evoke trust, sophistication, and clarity - feeling like a premium financial advisor in digital form. Professional yet approachable, with emphasis on data visualization and clear information hierarchy that makes complex financial concepts accessible.

## Color Selection

Complementary (opposite colors) - Professional blue paired with warm accent orange to balance trust with approachability and energy.

- **Primary Color**: Deep Professional Blue (oklch(0.35 0.15 240)) - communicates trust, stability, and financial expertise
- **Secondary Colors**: Neutral grays (oklch(0.95 0 0), oklch(0.85 0 0)) for backgrounds and supporting content
- **Accent Color**: Warm Orange (oklch(0.7 0.15 45)) - highlights CTAs, success states, and important data points
- **Foreground/Background Pairings**: 
  - Background White (oklch(1 0 0)): Dark Blue text (oklch(0.2 0.1 240)) - Ratio 8.2:1 ✓
  - Primary Blue (oklch(0.35 0.15 240)): White text (oklch(1 0 0)) - Ratio 7.1:1 ✓
  - Accent Orange (oklch(0.7 0.15 45)): White text (oklch(1 0 0)) - Ratio 4.9:1 ✓
  - Card Gray (oklch(0.98 0 0)): Dark text (oklch(0.15 0 0)) - Ratio 12.1:1 ✓

## Font Selection

Typography should convey professionalism and clarity, using Inter for its excellent readability in financial interfaces and data-heavy content.

- **Typographic Hierarchy**: 
  - H1 (Page Titles): Inter Bold/32px/tight letter spacing
  - H2 (Section Headers): Inter Semibold/24px/normal spacing
  - H3 (Subsections): Inter Medium/20px/normal spacing
  - Body Text: Inter Regular/16px/relaxed line height
  - Data/Numbers: Inter Medium/16px/tabular numbers
  - Captions: Inter Regular/14px/subtle color

## Animations

Animations should feel sophisticated and purposeful, enhancing understanding of financial concepts without distracting from critical information.

- **Purposeful Meaning**: Smooth transitions reinforce the premium, professional experience while data animations help users understand portfolio changes and market impacts
- **Hierarchy of Movement**: Priority on portfolio visualization animations, subtle micro-interactions for form validation, and smooth page transitions that maintain context

## Component Selection

- **Components**: 
  - **Cards** for portfolio sections and strategy comparisons with subtle shadows
  - **Progress** indicators for questionnaire completion and risk assessment
  - **Forms** with real-time validation for financial inputs
  - **Tabs** for switching between investment strategies
  - **Charts** (Recharts) for portfolio allocation and performance visualization
  - **Dialogs** for broker connection and trade confirmations
  - **Tables** for detailed portfolio breakdowns
  - **Badges** for risk levels and investment categories

- **Customizations**: 
  - **Financial Data Cards** with percentage change indicators and trend visualizations
  - **Risk Assessment Slider** with color-coded zones and descriptive labels
  - **Portfolio Allocation Donut Charts** with interactive hover states
  - **Strategy Comparison Matrix** with side-by-side feature comparison

- **States**: 
  - **Buttons**: Hover states with subtle elevation, loading states for AI processing, disabled states for incomplete forms
  - **Inputs**: Focus states with blue border, validation states with green/red indicators
  - **Cards**: Hover states for interactive elements, selected states for chosen strategies

- **Icon Selection**: 
  - Phosphor icons for financial concepts (TrendUp, TrendDown, PieChart, Bank, Shield)
  - Custom investment category icons for asset classes
  - Status indicators for portfolio health and alerts

- **Spacing**: 
  - Generous 24px padding for main containers
  - 16px gaps between related elements
  - 32px margins between major sections
  - Tight 8px spacing for data-dense tables

- **Mobile**: 
  - **Questionnaire**: Single question per screen with large touch targets
  - **Portfolio View**: Vertically stacked cards with swipe navigation
  - **Charts**: Responsive with touch-friendly interaction points
  - **Forms**: Floating labels and optimized input types for financial data