export interface Metric {
  label: string
  value: string
  context?: string
}

export interface ProjectSection {
  problem: string
  approach: string
  execution: string
  impact: string
  judgment: string
}

export interface Project {
  id: string
  title: string
  company: string
  role: string
  period: string
  hook: string
  category: string[]
  metrics: Metric[]
  status: 'live' | 'experiment' | 'pilot' | 'past'
  summary: string
  sections: ProjectSection
}

export const projects: Project[] = [
  {
    id: 'virtual-try-on',
    title: 'Virtual Try-On',
    company: 'Nykaa Fashion',
    role: 'Senior Product Manager',
    period: 'Nov 2025 – Present',
    hook: 'Turning fashion consideration into an interactive try-before-you-buy experience powered by generative AI.',
    category: ['GenAI', 'Consumer AI'],
    metrics: [
      { label: 'Conversion on tried-on users', value: '+30%' },
      { label: 'Platform product page conversion', value: '+8%' },
    ],
    status: 'live',
    summary: 'Built a GenAI virtual try-on experience on Google Gemini / VTO image generation, with production-grade model selection, eval pipelines, and real-time latency handling — live for all users.',
    sections: {
      problem: 'Users struggle to visualize fit and look from static catalog images on fashion product pages. The gap between seeing a product on a model and imagining it on yourself creates hesitation, especially in categories like dresses, tops, and ethnic wear where fit and drape matter. This translates directly to lower conversion on high-consideration pages.',
      approach: 'Built a GenAI virtual try-on using Google Gemini / VTO image generation. Ran pre-production model selection benchmarking across multiple image-generation models to find the right balance of quality, latency, and cost. Designed production-grade evals covering three dimensions: upload-image eligibility checks (is the user photo suitable?), avatar quality scoring (does the generation look realistic?), and prompt-tuned face similarity validation (does it still look like the user?).',
      execution: 'Solved real-time latency handling to keep the experience responsive — users expect near-instant results, not a loading spinner. Built multi-device synchronization so users could start on mobile and continue on desktop. Led a cross-functional launch spanning 5 engineering teams and 2 design teams. The feature shipped live for all users across the platform, not behind a flag or limited rollout.',
      impact: '+30% conversion uplift on users who tried on products. +8% platform product page conversion. These are production metrics on full traffic, not experiment projections.',
      judgment: 'The core tradeoff was between the novelty of a GenAI experience and the constraints of production: latency budgets, user trust in generated images, and the risk of low-quality outputs eroding confidence. The eval gates — eligibility, quality, similarity — were the key design decision. They act as a quality floor: users only see generations that meet a threshold, which means the feature builds trust rather than undermining it. Shipping to all users, not a gated cohort, was a deliberate bet on the eval pipeline being production-ready.',
    },
  },
  {
    id: 'look-generation',
    title: 'AI Look Generation Engine',
    company: 'Nykaa Fashion',
    role: 'Senior Product Manager',
    period: 'Nov 2025 – Present',
    hook: 'From static browsing to AI-generated styling journeys across a 500K-SKU catalogue.',
    category: ['GenAI', 'Consumer AI', 'Ranking'],
    metrics: [
      { label: 'SKU catalogue coverage', value: '500K' },
      { label: 'Looks generated', value: '2M' },
      { label: 'App CVR lift', value: '+6 bps', context: 'pilot; results being verified' },
      { label: 'Platform CVR lift', value: '+12 bps', context: 'pilot; results being verified' },
    ],
    status: 'pilot',
    summary: 'Conceptualised an AI look-generation engine using a hybrid retrieval-augmented generation pipeline: Gemini embeddings, deterministic filters, grounded style notes, VTO rendering, and a 5-stage eval pipeline — across 500K SKUs.',
    sections: {
      problem: 'Users need styling inspiration and product pairing, but catalog scale — over 500,000 SKUs across fashion, beauty, and accessories — makes manual curation impossible at any meaningful coverage. Static browsing surfaces products individually but doesn\'t answer the question users actually have: "What would this look like as a complete outfit?" The result is shallow discovery and missed cross-sell opportunities.',
      approach: 'Built a hybrid retrieval-augmented generation pipeline. The system works in stages: embedding-based product retrieval over catalogue metadata using Gemini embeddings finds relevant pairing candidates. Deterministic brand and category filters enforce business rules (e.g., don\'t pair competing brands). Gemini 2.5 Flash generates grounded style notes that explain why products work together — grounded in actual catalog attributes, not hallucinated fashion advice. MMR (Maximal Marginal Relevance) diversity ensures look variety across styles and price points. Finally, the VTO API renders complete looks on user avatars.',
      execution: 'Designed a 5-stage deterministic eval pipeline: user pose validation, image quality checks, full-body verification, pairing quality assessment, and overall look coherence. A critical architecture decision: kept image generation non-LLM to bound hallucination. The LLM generates style notes and selects products, but the visual output comes from deterministic rendering, not generative imagination. Built monetisation controls into the system from day one — brand/category filters enable sponsored pairing and category placement, making the feature a revenue channel, not just a discovery tool. Generated 2M looks across the 500K-SKU catalogue.',
      impact: 'Early read: app CVR +6 bps, platform CVR +12 bps. These are pilot numbers and are being verified before broader claims. The 2M looks across 500K SKUs demonstrate the system works at catalogue scale.',
      judgment: 'The key design choice was grounding generation in real catalog data rather than letting the model hallucinate products. Every product in a generated look exists in inventory and can be purchased — this sounds obvious, but most GenAI styling tools fail exactly here. The deterministic eval pipeline catches quality issues before users see them: a look where the pants don\'t match the top in style or the shoes are wrong for the occasion gets filtered, not shown. Building monetisation into the architecture from day one — not bolting it on later — means the feature can justify its compute costs through sponsored placement revenue.',
    },
  },
  {
    id: 'pdp-feed',
    title: 'Infinite Product Page Feed',
    company: 'Nykaa Fashion',
    role: 'Senior Product Manager',
    period: 'Nov 2025 – Present',
    hook: 'Replacing static widgets with a personalised, learning-to-rank product discovery feed.',
    category: ['Ranking', 'Consumer AI'],
    metrics: [
      { label: 'Product views per user', value: '+15%' },
      { label: 'Product page to add-to-cart', value: '+5%' },
    ],
    status: 'live',
    summary: 'Replaced 8 legacy horizontal PDP widgets with an infinite vertical feed powered by a DLRM + DHEN learning-to-rank model optimised for revenue-per-impression, with strategy layers and in-session signals.',
    sections: {
      problem: 'Product pages on Nykaa Fashion had 8 static horizontal recommendation widgets — "Similar Products," "You May Also Like," "Trending," and so on. Each widget was independently curated with its own logic, creating a fragmented experience. Users would scroll through repetitive suggestions with no coherent ranking. Browsing depth was shallow, and the layout didn\'t adapt to individual user intent or session context.',
      approach: 'Built a DLRM + DHEN (Deep Learning Recommendation Model + Deep Hierarchical Ensemble Network) learning-to-rank model optimised for revenue-per-impression — not just click-through rate. The model uses dense and sparse features spanning user history, product attributes, and session-level signals. In-session signal consumption means the feed adapts in real-time: if a user starts browsing luxury items, the feed shifts accordingly within the same session.',
      execution: 'Replaced all 8 legacy horizontal widgets with a single infinite vertical feed. Added deals, luxury, and trending strategy layers that let business teams influence ranking without overriding model signals. Built candidate-generation and reranking pipelines serving 300+ products with pagination. Defined the offline evaluation framework (NDCG, Recall@K, Precision@K) and online metrics (CTR, CVR, RPI, add-to-cart) feeding the experimentation platform. Live for all products, running as a 50% A/B experiment.',
      impact: '+15% product views per user — users browse deeper. +5% product page to add-to-cart conversion — users find more relevant products and act on them. Live for all products across the platform, with the 50% experiment providing clean measurement.',
      judgment: 'The revenue-per-impression objective was a deliberate choice over pure CTR. Optimising for clicks alone would surface clickbait — visually striking but low-intent products. RPI aligns the model with actual business value: surfaces products users are likely to buy, at price points that matter. The strategy layers were the key stakeholder compromise: business teams get control over promotional slots and category boosting without being able to override the model entirely. It\'s a negotiated boundary between algorithmic relevance and commercial intent.',
    },
  },
  {
    id: 'homepage-bandit',
    title: 'Homepage Contextual Bandit',
    company: 'Nykaa Fashion',
    role: 'Senior Product Manager',
    period: 'Nov 2025 – Present',
    hook: 'Personalising homepage modules in real time with a Thompson-sampling contextual bandit.',
    category: ['Ranking', 'Consumer AI'],
    metrics: [
      { label: 'Homepage CTR', value: '+12%', context: 'in experimentation' },
      { label: 'P99 latency', value: '<100ms' },
    ],
    status: 'experiment',
    summary: 'Conceptualised an N=1 Thompson-sampling contextual multi-armed bandit for homepage widget ranking with MMR diversity, real-time Kafka pipeline, and cold-start handling — showing +12% CTR in experimentation.',
    sections: {
      problem: 'Nykaa Fashion\'s homepage serves 2M visits per day, but widget ordering was static — the same arrangement of banners, product carousels, and category modules regardless of who was visiting. A first-time user exploring ethnic wear saw the same homepage as a repeat buyer browsing luxury skincare. Paid merchandising widgets had fixed positions regardless of performance. The result: suboptimal CTR, wasted premium real estate, and no mechanism to learn what works for different user segments.',
      approach: 'Built an N=1 Thompson-sampling contextual multi-armed bandit for homepage widget ranking. Thompson sampling provides a principled exploration-exploitation balance: it naturally explores underperforming widgets that might work for specific user segments, while exploiting known high-performers. Added MMR diversity to prevent the bandit from collapsing to a single dominant ordering. Context features span user attributes, product affinity, widget characteristics, and user-widget interaction history. Reward signals: CTR and revenue per user.',
      execution: 'Built on a Kafka real-time signal pipeline for sub-second context feature delivery. Held P99 latency under 100ms — fast enough that users never notice the ranking is personalised. Designed pre-warming strategies and N=1 fallbacks for cold-start handling: new users get a sensible default ranking while the bandit accumulates signal. Engineered adtech constraints: GMV normalisation across organic and ad widgets, guaranteed impressions for paid assets, and awareness-asset rules for business campaigns. Rebuilt the legacy homepage system to support real-time ranking at this scale.',
      impact: '+12% homepage CTR in experimentation. P99 latency held under 100ms. The system handles 2M daily visits with real-time personalisation.',
      judgment: 'The hardest constraint wasn\'t algorithmic — it was commercial. A pure bandit would optimise CTR and ignore ad commitments. The system had to respect guaranteed impressions for paid widgets, maintain diversity across categories, and still learn user preferences — all within a 100ms latency budget. GMV normalisation prevents the bandit from systematically deprioritizing lower-GMV widgets that users actually want to see. The result is a system that\'s measurably better than static ranking but respects the business constraints a marketplace homepage has to operate within.',
    },
  },
  {
    id: 'cars24-thailand',
    title: 'CARS24 Thailand 0→1 Launch',
    company: 'CARS24',
    role: 'PM → Senior GM Product & Growth',
    period: 'Aug 2021 – Oct 2025',
    hook: 'Building a consumer auto marketplace in a new international market from zero.',
    category: ['Marketplace', 'International'],
    metrics: [
      { label: 'Booking drop-offs', value: '-30%' },
      { label: 'Finance conversion', value: '+30%' },
      { label: 'Delivery costs', value: '-25%' },
    ],
    status: 'past',
    summary: 'Led the 0→1 launch of CARS24 in Thailand — standing up discovery, CRM, fulfilment, checkout, and finance journeys, including an industry-first online finance product.',
    sections: {
      problem: 'CARS24 was expanding into Thailand — a market with different consumer behavior, financing norms, logistics infrastructure, and regulatory requirements compared to India. Everything needed to be built or adapted: discovery, fulfilment, CRM, checkout, and financing. The challenge wasn\'t just translation — it was understanding what Thai car buyers actually needed and building for that, fast.',
      approach: 'Started with user research and market analysis to understand Thai consumer behavior around car buying, financing expectations, and trust signals. Designed an MVP covering core marketplace flows. Ran funnel testing to identify and fix drop-off points. Bet on an online finance journey — at the time, no competitor in the Thai used-car market offered fully online financing.',
      execution: 'Built discovery, CRM, fulfilment, checkout, and finance journeys from scratch. The online finance journey was the differentiated bet: after market and user research showed that offline financing was a major friction point, built an end-to-end digital flow that let users get financing approval before visiting a hub. Improved demand-to-inventory matching for delivery logistics, reducing deadhead trips and improving delivery speed. Ran A/B tests on test-drive mix and one-page checkout to systematically reduce booking drop-offs.',
      impact: 'Booking drop-offs reduced by 30%. Finance conversion improved by 30%. Vehicle delivery costs reduced by 25% through better demand-to-inventory matching. Grew from PM to Senior GM with 5+ direct reports across product, design, and strategy.',
      judgment: 'The tension in any 0→1 international launch is speed vs. localisation. You can\'t just copy the India playbook — Thai consumers have different trust expectations, different financing norms, different logistics constraints. But you also can\'t spend a year doing market research. The online finance journey was the right bet: it addressed the biggest friction point (offline financing hassle), differentiated from local competitors, and was measurable from day one.',
    },
  },
  {
    id: 'cars24-fintech',
    title: 'Fintech, Risk & Affordability',
    company: 'CARS24',
    role: 'PM → Senior GM Product & Growth',
    period: 'Aug 2021 – Oct 2025',
    hook: 'Turning affordability and risk into marketplace growth levers.',
    category: ['Fintech', 'Marketplace'],
    metrics: [
      { label: 'Funnel conversions', value: '2X' },
      { label: 'Margin improvement', value: '+30%' },
      { label: 'Partner activation', value: '3X' },
    ],
    status: 'past',
    summary: 'Built ML price-forecasting, probabilistic risk-scoring, affordability products (BNPL, EMI, subscription), and bank/NBFC/insurer partnerships — a full-stack commercial system spanning product, pricing, risk, and P&L.',
    sections: {
      problem: 'Marketplace conversion was constrained by affordability barriers: used cars are high-ticket purchases, and many potential buyers couldn\'t access financing or didn\'t trust the pricing. Risk exposure across pricing guarantees and buyback products limited how aggressively the marketplace could grow. Without solving affordability and risk simultaneously, growth would plateau.',
      approach: 'Built ML price-forecasting models with data-science and actuarial teams to predict vehicle depreciation and set competitive but sustainable prices. Designed probabilistic risk-scoring and reserve models with dynamic loss provisioning and real-time portfolio monitoring. The pricing model fed into risk scoring, which fed into partnership terms — a connected system, not isolated features.',
      execution: 'Introduced affordability solutions that directly addressed purchase barriers: subscription models for commitment-averse buyers, no-cost EMI for price-sensitive buyers, and BNPL for impulse-adjacent purchases. Built partnerships with banks, NBFCs, and insurers — not just integration, but commercial partnerships with negotiated terms, revenue sharing, and activation targets. Owned P&L and GTM for the fintech vertical. Designed loss-provisioning frameworks enabling sustainable scaling of B2B and B2C buyback products.',
      impact: 'Funnel conversions increased 2X. Margin improved by 30%. Partner activation grew 3X. These compounded: more partners meant more financing options, which meant higher conversion, which attracted more partners.',
      judgment: 'This was a full-stack commercial problem, not just a feature build. The pricing model, risk framework, partnership terms, and consumer-facing affordability products all had to work together. A subscription product with bad risk models loses money. Great risk models without affordability products leave conversion on the table. The flywheel only works when all pieces are connected: better data improves pricing, better pricing reduces risk, lower risk enables more aggressive affordability products, which drive more volume, which generates more data.',
    },
  },
  {
    id: 'cars24-crm',
    title: 'CRM & Conversational AI',
    company: 'CARS24',
    role: 'PM → Senior GM Product & Growth',
    period: 'Aug 2021 – Oct 2025',
    hook: 'Scaling marketplace communication through intelligent automation.',
    category: ['CRM', 'Consumer AI'],
    metrics: [
      { label: 'Repeat share', value: '+25%' },
      { label: 'Conversions', value: '+15%' },
      { label: 'Ops cost', value: '-20%' },
      { label: 'Support tickets', value: '-20%' },
      { label: 'Calling efficiency', value: '+30%' },
    ],
    status: 'past',
    summary: 'Built an omni-channel CRM stack, conversational AI chatbot, and AI-powered calling system — improving repeat engagement, conversion, and operational efficiency across the marketplace.',
    sections: {
      problem: 'Manual outreach was the default: agents calling leads one by one, fragmented communication across channels, and a support team overwhelmed by repetitive queries. This created operational drag — high cost per interaction, inconsistent customer experience, and limited ability to scale engagement as the marketplace grew. Repeat engagement was low because there was no systematic way to re-engage past buyers or nurture leads across their decision timeline.',
      approach: 'Built an omni-channel CRM stack spanning CleverTap (push and in-app), MessageBird (messaging), LINE (Thailand\'s dominant messaging platform), and Salesforce (operational CRM). Designed a conversational AI chatbot on LINE with intent classification and automated flows for common queries. Built an AI-powered calling system to replace manual agent outreach for routine touchpoints.',
      execution: 'The CRM stack connected lifecycle stages to channels: awareness through push notifications, consideration through LINE conversations, purchase support through the chatbot, and post-purchase engagement through email and push. The AI calling system handled routine outreach — appointment confirmations, follow-ups, satisfaction checks — freeing agents for complex conversations. Overhauled Salesforce CRM for operational efficiency. At Zunroof (earlier role), built a tree-based regional-language chatbot that reduced tickets per agent by 50%.',
      impact: 'Repeat share increased by 25%. Conversions improved by 15%. Operational costs reduced by 20%. Support tickets decreased by 20%. Calling efficiency improved by 30%. The Salesforce overhaul alone cut operational costs by 40%.',
      judgment: 'The insight was that automation should improve both sides of the equation: better for the customer (faster responses, consistent experience, proactive communication) and better for the business (lower cost, higher conversion, more repeat engagement). A chatbot that just deflects tickets is cost-cutting. A chatbot that resolves queries faster than a human and then cross-sells relevant services is a growth channel. The same logic applied to the calling system: not just cheaper calls, but smarter calls at better times with better context.',
    },
  },
]

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}

export const categories = [
  'All',
  'GenAI',
  'Ranking',
  'Consumer AI',
  'Marketplace',
  'Fintech',
  'CRM',
  'International',
] as const
