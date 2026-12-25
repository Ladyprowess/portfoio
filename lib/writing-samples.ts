// Writing samples, one shareable page per type of writing.
// Every post, page and script here is real work: KivoraPay's week-one social
// content (from the KivoraPay marketing folder), live website copy, published
// articles and written case studies. The Dritchwear campaign is a plan written
// for Dritchwear, using only facts from dritchwear.com.

export type SampleKey = 'social-media-content' | 'social-media-campaign' | 'email-marketing' | 'website-copy' | 'marketing-copy'

export const sampleTypes: { key: SampleKey; label: string; title: string; intro: string; summary: string; brands: string[] }[] = [
  { key: 'social-media-content', label: 'Social media content', title: 'Social calendars, written and shipped.', intro: 'Real weeks of posts I wrote for CustomersChain, a US crypto OTC desk, and KivoraPay, a Nigerian payments app. Every caption here is the one that went out, next to the creative it went out with.', summary: 'Weekly content calendars, every caption and creative.', brands: ['CustomersChain', 'KivoraPay'] },
  { key: 'social-media-campaign', label: 'Social media campaign', title: 'Campaigns with one idea and one clear ask.', intro: 'A Black Friday offer, a partnership launch and a holiday teaser for CustomersChain, and a two-week campaign plan for Dritchwear. Each one has a single message, a timeline and a call to action.', summary: 'Offers, launches and seasonal pushes, from brief to post.', brands: ['CustomersChain', 'Dritchwear'] },
  { key: 'email-marketing', label: 'Email marketing', title: 'Emails that get opened, read and acted on.', intro: 'Email sequences for the three products I run: KivoraPay, Dritchwear and Prowess Digital Solutions. Each one has a trigger, a goal and one clear ask per email, written in that brand’s own voice.', summary: 'Welcome, follow-up and onboarding sequences.', brands: ['KivoraPay', 'Dritchwear', 'Prowess Digital Solutions'] },
  { key: 'website-copy', label: 'Website copy', title: 'Website copy for products people actually use.', intro: 'I wrote every word on these sites. A plumbing supplier, a merch company, a learning platform and a payments app each talk to a different reader, so each one sounds different.', summary: 'Fintech, education, merch and building supplies.', brands: ['Chidexun', 'Dritchwear', 'Prowess Digital Solutions', 'KivoraPay'] },
  { key: 'marketing-copy', label: 'Scripts & product copy', title: 'Scripts and product copy.', intro: 'Ad and video scripts written to be heard, and the short product lines that explain what a feature does and why it matters.', summary: 'Ad scripts, video scripts and product copy.', brands: ['Prospult', 'Giftvant', 'Three Movers', 'UEEx', 'UPay', 'Solevant', 'CustomersChain', 'KivoraPay'] },
]

/* ───────── Social media content: KivoraPay, week one ───────── */

export type SocialPost = {
  day: string; format: string; title: string; goal: string; platforms: string;
  caption: string; extra?: { label: string; text: string }; media: { kind: 'video'; src: string; poster: string } | { kind: 'carousel'; slides: string[] } | { kind: 'image'; src: string }
}

export const kivoraWeek: SocialPost[] = [
  { day: 'Mon', format: 'Founder video · 1:57', title: 'Meet the founder', goal: 'Introduce the problem and the person solving it.', platforms: 'LinkedIn · X · Instagram',
    caption: 'Hi, I’m Peace, founder of KivoraPay.\n\nMillions of Nigerians hold crypto. Freelancers get paid in USDT. But spending it is where it gets hard: P2P delays, rates that move while you wait, fake payment alerts.\n\nSo I built KivoraPay, the spending layer for crypto. Deposit USDT, USDC or Bitcoin, get a naira balance, then pay bills, send money or withdraw to your bank.\n\nKivoraPay is live in Nigeria today. kivorapay.com',
    media: { kind: 'video', src: '/samples/social/founder-intro.mp4', poster: '/samples/social/founder-intro-poster.jpg' } },
  { day: 'Tue', format: 'Carousel · 5 slides', title: 'You have USDT. Now what?', goal: 'Teach what the product does, one use per slide.', platforms: 'Instagram · LinkedIn',
    caption: 'Holding USDT is one thing. Using it is another.\n\nSwipe to see what your USDT can pay for on KivoraPay: bills, bank withdrawals and transfers, and gift cards, all from your naira balance.\n\nWhich one would you use first?',
    media: { kind: 'carousel', slides: [1, 2, 3, 4, 5].map(i => `/samples/social/usdt-slide-${i}.jpg`) } },
  { day: 'Wed', format: 'Short video · 15 seconds', title: 'Send it again', goal: 'Show a small business owner a pain they know, then the fix.', platforms: 'Instagram Reels · TikTok · X',
    caption: '“Please send your account number.”\n“Which one?”\n“Send it again.”\n\nIf you sell online, you know this conversation. With a KivoraPay payment link, your customer sees the product and the price, pays, and you get the confirmation.\n\nSend a link. Get paid.',
    media: { kind: 'video', src: '/samples/social/send-a-link.mp4', poster: '/samples/social/send-a-link-cover.jpg' } },
  { day: 'Thu', format: 'Poll · image + native poll', title: 'Which one are you?', goal: 'Start a conversation and grow reach through votes.', platforms: 'LinkedIn (3 days) · X (1 day) · Stories',
    caption: 'Be honest.\n\nA: I check before I buy\nB: After the damage is done\n\nVote below. We’re reading every answer.',
    media: { kind: 'image', src: '/samples/social/balance-poll.jpg' } },
  { day: 'Fri', format: 'Drama series · Episode 1 · 55 seconds', title: 'Business Wahala: “I haven’t even started selling”', goal: 'Tell a story people share, with the product as the turning point.', platforms: 'Instagram · Facebook · YouTube Shorts',
    caption: 'Business Wahala, Episode 1.\n\nChisom hasn’t sold a single bag, and building a website is already eating her capital. Ada has a better idea.\n\nDon’t spend your startup capital on a website before your first sale. Set up your KivoraPay storefront, upload your products and share your link.',
    media: { kind: 'video', src: '/samples/social/business-wahala-ep01.mp4', poster: '/samples/social/business-wahala-cover.jpg' } },
  { day: 'Sat', format: 'Animation · square', title: 'The little payments count too', goal: 'Make everyday bill payments feel worth managing.', platforms: 'Instagram · X · LinkedIn',
    caption: 'Data. Airtime. Subscriptions. Electricity.\n\nOn their own they look small. Together they add up.\n\nPay them all from one naira balance on KivoraPay. kivorapay.com',
    media: { kind: 'video', src: '/samples/social/little-payments.mp4', poster: '/samples/social/little-payments-cover.jpg' } },
]

/* ───────── Social media campaign: Dritchwear ───────── */

export const campaignBrief = {
  brand: 'Dritchwear',
  name: 'Merch people actually keep',
  objective: 'Get more companies and event organisers to start a custom merch order on WhatsApp.',
  audience: ['HR and people teams planning onboarding kits', 'Event and conference organisers', 'Founders and startup teams', 'Schools, churches and NGOs'],
  insight: 'Most branded merch is used once and ends up in a drawer. When it does, the brand on it disappears with it.',
  idea: 'Dritchwear makes merch people wear and use every week, so your brand keeps showing up long after the event.',
  channels: ['Instagram', 'LinkedIn', 'X', 'WhatsApp Status'],
  proof: ['500+ orders delivered', '100+ brands served', '10 to 10,000 pieces, same quality every time', 'Specs kept on file, so every reorder matches the last'],
  measure: ['WhatsApp quote conversations started', 'Clicks to the shop and the app', 'Saves and shares on carousel posts', 'Replies and comments from companies and event organisers'],
}

export type CampaignPost = { day: string; phase: string; channel: string; format: string; headline: string; caption: string; cta: string; tone: 'ink' | 'cream' | 'gold' }

export const campaignPosts: CampaignPost[] = [
  { day: 'Week 1 · Mon', phase: 'The drawer problem', channel: 'Instagram · LinkedIn', format: 'Single image', tone: 'ink',
    headline: 'Where did your last conference T-shirt go?',
    caption: 'Be honest. It’s in a drawer, or it became a sleeping shirt.\n\nThat’s what happens to most branded merch. It gets handed out, used once and forgotten, and so does the brand on it.\n\nThis week we’re talking about merch people actually keep.',
    cta: 'Tell us in the comments: what’s the one piece of merch you still use?' },
  { day: 'Week 1 · Wed', phase: 'The drawer problem', channel: 'LinkedIn', format: 'Text post', tone: 'cream',
    headline: 'Merch is a media budget.',
    caption: 'Every hoodie, tote bag and flask with your logo on it is advertising. The question is how long it stays on air.\n\nA cheap T-shirt that shrinks after one wash runs for a day. A hoodie someone loves runs for years, in offices, airports and group photos.\n\nWhen you plan merch, plan for the second year, not the first day.',
    cta: 'Planning merch for 2027? Send us a message and we’ll help you choose pieces people keep.' },
  { day: 'Week 1 · Fri', phase: 'The drawer problem', channel: 'Instagram · X', format: 'Carousel · 5 slides', tone: 'gold',
    headline: 'Five signs your merch will end up in a drawer',
    caption: '1. The fabric feels thin when you pick it up.\n2. The logo is bigger than the design.\n3. It only comes in one size.\n4. Nobody would buy it in a shop.\n5. It was chosen the week before the event.\n\nSave this for your next order.',
    cta: 'Save and share with whoever orders merch on your team.' },
  { day: 'Week 1 · Sat', phase: 'The drawer problem', channel: 'WhatsApp Status', format: 'Status · 3 frames', tone: 'ink',
    headline: 'From a 10-person startup to a 5,000-seat conference.',
    caption: 'If you need branded merchandise, we handle it. Custom apparel, corporate gifts, event kits and promotional printing, all under one roof.',
    cta: 'Reply “MERCH” to start your quote.' },
  { day: 'Week 2 · Mon', phase: 'Made to be kept', channel: 'Instagram · LinkedIn', format: 'Short video · 20 seconds', tone: 'cream',
    headline: 'How a Dritchwear order comes together',
    caption: 'Your logo, your colours, your design, on any item.\n\nWe choose the right production method for the piece: embroidery, DTF or DTG printing. Then we keep your specs on file, so your next batch matches this one.',
    cta: 'Start a corporate order on WhatsApp. Link in bio.' },
  { day: 'Week 2 · Wed', phase: 'Made to be kept', channel: 'LinkedIn', format: 'Document post · 6 pages', tone: 'gold',
    headline: 'The onboarding kit checklist',
    caption: 'A new hire’s first week sets the tone. A good onboarding kit says “we were expecting you.”\n\nOur checklist covers what to include, how many to order for the year and how to keep every batch consistent: a notebook and pen, a branded flask, a tote bag and a hoodie they’ll actually wear.',
    cta: 'Download the checklist, then send us your headcount for a quote.' },
  { day: 'Week 2 · Thu', phase: 'Made to be kept', channel: 'Instagram · X', format: 'Single image', tone: 'ink',
    headline: '500+ orders. 100+ brands. Every batch matches the last.',
    caption: 'Companies, conferences, schools, churches, NGOs and creators across Nigeria trust us with their merch.\n\nWe produce from 10 to 10,000 pieces, at the same quality every time.',
    cta: 'See the collection at dritchwear.com/shop.' },
  { day: 'Week 2 · Fri', phase: 'Made to be kept', channel: 'All channels', format: 'Carousel · 3 slides', tone: 'cream',
    headline: 'Which one are you?',
    caption: 'For businesses: bulk uniforms, onboarding kits, office merch and client gifts.\nFor events: welcome packs, staff wear and branded souvenirs, delivered on time.\nFor creators: hoodies, tees, caps and accessories with your brand, with low minimums.\n\nTell us what you need and we’ll handle the rest.',
    cta: 'Get a custom quote on WhatsApp today.' },
]

/* ───────── Email marketing ───────── */

/** A body line is a paragraph, or a [bold lead, rest] pair for steps. */
export type EmailLine = string | [string, string]
export type Email = { when: string; subject: string; preview: string; body: EmailLine[]; cta: string; ps?: string }
export type EmailSequence = {
  key: string; brand: string; name: string; color: string; sender: string; reason: string
  trigger: string; goal: string; audience: string; measure: string; voice: string; emails: Email[]
}

export const emailSequences: EmailSequence[] = [
  { key: 'kivorapay', brand: 'KivoraPay', name: 'Welcome sequence: from sign-up to first payment', color: '#0B1B3A', sender: 'The KivoraPay team',
    reason: 'You’re getting this because you opened a KivoraPay account.',
    trigger: 'A new account is opened', goal: 'A first deposit, then a first bill paid', audience: 'People and small businesses in Nigeria who hold crypto',
    measure: 'First deposits in seven days, first bills paid, invoices created', voice: 'Calm, plain and exact. Money is stressful, so every line says what happens next.',
    emails: [
      { when: 'Right after sign-up', subject: 'Your account is open. Here’s what it can do.', preview: 'Crypto in, naira out, bills paid. Your first payment takes three steps.',
        body: ['Hi {first_name},', 'Your KivoraPay account is ready. It does one job well: it turns the crypto you hold into naira you can spend.', 'Here’s how your first payment works:',
          ['Deposit.', 'Send USDT, USDC or Bitcoin to the wallet address in your app.'],
          ['Check the rate.', 'You see the naira value and the fee before you confirm anything.'],
          ['Spend it.', 'Pay for airtime, data, electricity or cable TV, or withdraw to your bank.']],
        cta: 'Make your first deposit', ps: 'Never share your PIN or one-time code with anyone, including us. We will never ask for it.' },
      { when: 'Day 2, if no deposit yet', subject: 'Know the rate before you send a thing', preview: 'See exactly what your crypto is worth in naira, before anything moves.',
        body: ['Hi {first_name},', 'Most people hold off on their first deposit for one reason: they want to know what they’ll get.', 'So check first. Open the rate calculator, pick USDT, USDC or Bitcoin, and enter an amount. You’ll see the naira value and the full fee breakdown before anything moves.', 'If the number works for you, deposit. If it doesn’t, you’ve lost nothing.'],
        cta: 'Check today’s rate' },
      { when: 'Day 5, for freelancers and businesses', subject: 'Get paid before you deliver', preview: 'Send a payment link or an invoice, and see the moment it’s paid.',
        body: ['Hi {first_name},', 'If clients pay you, KivoraPay can collect that too.', 'Create an invoice or a payment link, send it to your client, and you’ll see the moment it’s paid. No screenshots of transfer receipts. No awkward follow-ups.', 'Running a business? The same account gives you a storefront, orders, inventory, team access and payroll in one workspace.'],
        cta: 'Create your first invoice' },
    ] },
  { key: 'dritchwear', brand: 'Dritchwear', name: 'Quote follow-up: from enquiry to confirmed order', color: '#121212', sender: 'The Dritchwear team',
    reason: 'You’re getting this because you asked Dritchwear for a custom quote.',
    trigger: 'A custom quote is requested on the website', goal: 'A confirmed order with a delivery date', audience: 'HR teams, event organisers and founders ordering branded merch',
    measure: 'Replies, WhatsApp chats started, orders confirmed', voice: 'Confident and practical. Buyers worry about quality and deadlines, so every email answers one of them.',
    emails: [
      { when: 'Right after the quote request', subject: 'We’ve got your request. Here’s what happens next.', preview: 'Your quote, the design check and your delivery date, in that order.',
        body: ['Hi {first_name},', 'Thanks for asking us to quote for {company}. Here’s what happens next:',
          ['Quote.', 'We price your items, quantities and print method, and send it over.'],
          ['Design check.', 'We confirm sizes, colours and logo placement with you before anything is printed.'],
          ['Production.', 'Once you approve, we make it and agree a delivery date that works for your event.'],
          'If your date is fixed, reply with it now. Deadlines shape everything we plan.'],
        cta: 'Chat with us on WhatsApp' },
      { when: 'Day 3, if no reply', subject: 'Where did your last conference T-shirt go?', preview: 'Merch only works if people keep using it.',
        body: ['Hi {first_name},', 'Be honest. It’s in a drawer, or it became a sleeping shirt.', 'That’s what happens to most branded merch. It gets handed out once, and your logo disappears with it.', 'We make merch people actually keep: hoodies they wear on weekends, bottles that stay on the desk, tote bags that go to the market. Every time they use it, your brand shows up again.', 'Your quote is still open. Want to change anything before we finalise it?'],
        cta: 'Review my quote' },
      { when: 'Day 7', subject: 'From 10 pieces to 10,000, the last one matches the first', preview: 'Why teams come back to us for every reorder.',
        body: ['Hi {first_name},', 'Big orders carry one quiet risk: the second batch doesn’t match the first.', 'We keep your specs on file: the colours, sizes, logo placement and print method. So when you reorder for new hires or next year’s event, every piece matches the last.', 'It’s part of how we’ve delivered 500+ orders for 100+ brands.', 'Ready? Reply “go” and we’ll lock in your production date.'],
        cta: 'Confirm my order' },
    ] },
  { key: 'prowess', brand: 'Prowess Digital Solutions', name: 'Careers onboarding: from sign-up to a reviewed CV', color: '#2F5D46', sender: 'The Prowess team',
    reason: 'You’re getting this because you joined PDS Careers.',
    trigger: 'A new member joins PDS Careers', goal: 'A CV uploaded and reviewed by a person', audience: 'Job seekers across Africa who want practical help',
    measure: 'CV uploads, reviews completed, interview practice started', voice: 'Warm and direct, like a mentor who respects your time.',
    emails: [
      { when: 'Right after sign-up', subject: 'Hello there. Let’s get you hired.', preview: 'Start with your CV. A real person will review it.',
        body: ['Hi {first_name},', 'Welcome to Prowess Digital Solutions.', 'You joined for help with your career, so let’s start where most job searches get stuck: the CV.', 'Upload yours and a person on our team will review it. Not a bot. You’ll get clear notes on what works and what to fix next.'],
        cta: 'Upload my CV' },
      { when: 'Day 3', subject: 'The one change that gets CVs read', preview: 'Add results with numbers. Here’s how.',
        body: ['Hi {first_name},', 'Recruiters skim. The lines that stop them have a number in them.',
          ['Instead of:', '“Managed social media accounts.”'],
          ['Try:', '“Grew Instagram followers from 2,000 to 9,500 in six months.”'],
          'Go through your CV and ask of every line: what changed because I did this? Then match your words to the job you want. If the advert says “stakeholder management”, your CV should too.'],
        cta: 'Get my CV reviewed' },
      { when: 'Day 7, if no CV yet', subject: 'Still looking? Pick one place to start.', preview: 'Your CV, your interview or your next skill. One step this week is enough.',
        body: ['Hi {first_name},', 'Job searches stall when there’s too much to fix at once. So pick one.',
          ['Your CV.', 'Upload it and get a person’s review.'],
          ['Your interview.', 'Practise the questions you’re most likely to be asked.'],
          ['Your skills.', 'Take a short course in the skill the jobs you want keep asking for.'],
          'One step this week is enough. We’ll help with the next one.'],
        cta: 'Choose my next step' },
    ] },
]

/* ───────── Website copy ───────── */

export type CopyBlock = { label: string; lines: string[] }
export const websiteCopy: { key: string; name: string; reader: string; url: string; image: string; voice: string; blocks: CopyBlock[] }[] = [
  { key: 'kivorapay', name: 'KivoraPay', reader: 'People and businesses in Nigeria who hold crypto and need to spend it.', url: 'https://kivorapay.com', image: '/samples/web/kivorapay.jpg', voice: 'Calm, plain and exact. Money is stressful, so every line says what happens, and nothing more.',
    blocks: [
      { label: 'Hero', lines: ['The Spending Layer For Crypto', 'Deposit USDT, USDC, or Bitcoin into a naira balance. Pay bills, send money, withdraw to your bank, and get paid by clients, all from one account.', 'Button: Open an account · How it works'] },
      { label: 'What you can do', lines: ['One balance. Everything it pays for.', 'For the bills you pay, the clients you serve, and the business you are building.', 'Turn crypto into naira: Send in USDT, USDC or Bitcoin and get a naira balance for your day-to-day.', 'Pay everyday bills: Airtime, data, electricity, cable TV and more, paid from your naira balance.', 'Get paid by clients: Send a payment link or invoice, and see that it is paid before you deliver.', 'Run your business: Storefront, orders, inventory, team access and payroll in one workspace.'] },
      { label: 'Inside the app', lines: ['Crypto in. Naira you can use.', 'Send in crypto, get naira in your balance, and spend it on your day-to-day.', 'Invoice paid: Good work. Payment received. One less follow-up.'] },
      { label: 'Rate calculator', lines: ['Know the value before you pay.', 'Check the current conversion rate for your supported asset.'] },
      { label: 'FAQ', lines: ['Are there fees or conversion charges?', 'Charges depend on the service and transaction. Check the rate, fee breakdown, and total shown in the app before confirming.'] },
      { label: 'Closing call to action', lines: ['Make your crypto work for your everyday.', 'One account for the payments that move your day forward.'] },
    ] },
  { key: 'prowess', name: 'Prowess Digital Solutions', reader: 'African entrepreneurs and job seekers who want practical help, not theory.', url: 'https://www.prowessdigitalsolutions.com', image: '/service-proof/prowess-digital-solutions.png', voice: 'Warm and direct, like a mentor who respects your time. Short verbs, clear next steps.',
    blocks: [
      { label: 'Hero', lines: ['Hello there.', 'Grow the business. Land the job. Keep moving.', 'Prowess Digital Solutions gives you expert consultants, career coaching, practical courses and funding opportunities, all in one place.'] },
      { label: 'Products', lines: ['One place. Four ways to move forward.', 'Pick the product that matches where you are. Use one, or use them together.', 'PDS Business: Start it. Fix it. Grow it. Work with a consultant on your plan, your numbers and your systems, from idea to expansion.', 'PDS Careers: Get hired faster. Build your CV, have it reviewed by a person, and practise for the interview.', 'PDS Learn: Skills you can show. Courses, videos and guides for business and career skills, with career paths that show what to learn next.', 'PDS Opportunities: Never miss the deadline. Grants, scholarships, fellowships and accelerators, checked and sent to you before they close.'] },
      { label: 'Microcopy', lines: ['Business health check: Good start. Two areas need attention.', 'CV review: Add results with numbers. Match the job’s keywords.'] },
      { label: 'Pricing', lines: ['Try a tool before you buy anything.', 'Start free. Pay when you need more.', 'Want our team to do the work instead?'] },
      { label: 'Closing call to action', lines: ['So, where do you want to start?', 'Your next move starts here.', 'Grow my business · Get a job · Learn a skill · Find funding'] },
    ] },
  { key: 'dritchwear', name: 'Dritchwear', reader: 'Companies, event organisers and creators ordering branded merch in Nigeria.', url: 'https://dritchwear.com', image: '/service-proof/dritchwear.png', voice: 'Confident and practical. Buyers worry about quality and deadlines, so the copy answers both.',
    blocks: [
      { label: 'Hero', lines: ['We build merch people actually keep.', 'Custom apparel, corporate gifts, event kits, and branded merch for businesses, events, and modern brands.', 'Button: Get a Custom Quote · View Collection'] },
      { label: 'Who we work with', lines: ['From a 10-person startup to a 5,000-seat conference, if you need branded merchandise, we handle it.'] },
      { label: 'What we do', lines: ['Four ways to build your brand. One company. Every production method. All under one roof.', 'Custom Apparel: Clothing made to your exact spec. For teams, brands, uniforms, and everyday wear.', 'Corporate Merchandise: Branded items that keep your company top of mind: client gifts, onboarding kits, desk sets.', 'Event Branding: Everything your event needs to look professional, from welcome packs to staff wear.'] },
      { label: 'Find your path', lines: ['Which one are you? Every order is different. Tell us what you need and we’ll handle the rest.', 'For Creators: Launch your own merch line. Hoodies, tees, caps, and accessories with your brand. Low minimums, premium quality.'] },
      { label: 'Why work with us', lines: ['Production you can actually rely on.', 'Bulk-Ready: 10 to 10,000 pieces, same quality, every time.', 'Consistent Reorders: We keep your specs on file. Every batch matches the last.', 'On-Time Delivery: Events have deadlines. We take that seriously.'] },
    ] },
  { key: 'chidexun', name: 'Chidexun', reader: 'Homeowners, builders and shop owners buying plumbing materials in Nigeria, one piece or a full project.', url: 'https://www.chidexun.com', image: '/projects/chidexun.jpg', voice: 'Grounded and helpful, like a good supplier at the counter. Short lines that sound like the trade.',
    blocks: [
      { label: 'Hero', lines: ['Good buildings start with good plumbing.', 'From a single tap to a whole building’s supply. Find the right plumbing materials, in the quantities you need.', 'Button: Explore our products · Buying in bulk?'] },
      { label: 'Why buy here', lines: ['Built to work. Chosen to last.', 'One piece or a full project: Buy the quantity you actually need.', 'All the essentials, together: From pipework to finishing touches.', 'Let’s get the details right: Ask about sizes, finishes and options.'] },
      { label: 'Categories', lines: ['Every connection, covered.', 'Pipes & fittings: The foundation of every installation.', 'Bathroom & sanitary: Everyday essentials. Beautiful finishes.', 'Valves & controls: Keep every connection under control.', 'Tanks & pumps: Reliable water, wherever it’s needed.'] },
      { label: 'Wholesale', lines: ['Big plans deserve a proper supply partner.', 'Building a home, fitting out a property, or stocking your shop? Put your materials list together and let’s work through the quantities and specifications.'] },
      { label: 'How it works', lines: ['Less back and forth. More progress.', 'Find your materials. Tell us the quantities. Confirm the details.'] },
      { label: 'Closing call to action', lines: ['A little repair. A whole new beginning.', 'Whatever you’re building, start with the right materials.', 'Button: Find what you need'] },
    ] },
]

/* ───────── Product & marketing copy ───────── */

export const scripts: { name: string; brand: string; length: string; brief: string; lines: [string, string][] }[] = [
  { name: 'It’s here', brand: 'CustomersChain · Black Friday', length: '20-second video voiceover', brief: 'Launch a one-day offer with energy, then land three benefits and a clear URL.', lines: [
    ['0:00', 'It’s here!'],
    ['0:03', 'This Black Friday, get 50% off OTC trading fees on one Bitcoin trade with CustomersChain.'],
    ['0:09', 'Whether you’re buying or selling, you’ll have a dedicated specialist, an upfront quote, and direct-to-wallet delivery.'],
    ['0:15', 'The offer is live today only. Get your quote at CustomersChain.com.'],
    ['Direction', 'Confident, warm, conversational. Upbeat, not shouty. Spell out O-T-C; say “Customers Chain dot com” clearly.'] ] },
  { name: 'Send it again', brand: 'KivoraPay · payment links', length: '15-second ad', brief: 'Show a home business owner the moment payments go wrong, then fix it in one tap.', lines: [
    ['Customer', '“Please send your account number.”'], ['Tolu', '“Which one?”'], ['Customer', '“Send it again.”'],
    ['Tolu (voiceover)', 'Every time a customer is ready to pay, it’s the same conversation. Now I just send a link. They pay. I get paid.'], ['End card', 'Send a link. Get paid. · kivorapay.com'] ] },
  { name: 'I haven’t even started selling', brand: 'KivoraPay · storefront', length: '55-second drama episode', brief: 'Business Wahala, Episode 1. A founder about to overspend on a website before her first sale.', lines: [
    ['Chisom', '“Website design… developer’s fee… hosting… maintenance? So what’s left to actually buy the bags?”'],
    ['Chisom', '“I haven’t even started selling, and building a website is already eating my capital.”'],
    ['Ada', '“Why build a whole website first? With a KivoraPay merchant plan, you get a storefront. Upload your bags, add prices, and share your store link.”'],
    ['Ada', '“And they can pay in naira, or with supported crypto like USDT.”'],
    ['Chisom', '“I think I’ve found a better way to start.”'],
    ['End card', 'Don’t spend your startup capital on a website before your first sale. Set up your KivoraPay storefront. Upload your products. Share your link.'] ] },
  { name: 'Founder introduction', brand: 'KivoraPay · brand', length: '2-minute video', brief: 'Introduce the founder, the problem and the product in one honest story.', lines: [
    ['Problem', 'Millions of Nigerians hold crypto. Freelancers get paid in USDT, and businesses have customers abroad. But spending that crypto is where it gets hard.'],
    ['Tension', 'You go through P2P. You wait. The rate moves. There are fake payment alerts.'],
    ['Turn', 'That’s why I built KivoraPay.'],
    ['Product', 'KivoraPay is the spending layer for crypto. You deposit USDT, USDC, or Bitcoin, and you get a naira balance. From there, you can pay your bills, send money, or withdraw to your bank.'],
    ['Close', 'KivoraPay is live in Nigeria today. KivoraPay: the spending layer for crypto.'] ] },
]

export const productCopy: { product: string; items: { title: string; body: string }[] }[] = [
  { product: 'Chidexun · product categories', items: [
    { title: 'Pipes & fittings', body: 'The foundation of every installation.' },
    { title: 'Valves & controls', body: 'Keep every connection under control.' },
    { title: 'Kitchen plumbing', body: 'Hardworking fittings for busy kitchens.' },
  ] },
  { product: 'KivoraPay · product cards', items: [
    { title: 'Turn crypto into naira', body: 'Send in USDT, USDC or Bitcoin and get a naira balance for your day-to-day.' },
    { title: 'Get paid by clients', body: 'Send a payment link or invoice, and see that it is paid before you deliver.' },
    { title: 'Run your business', body: 'Storefront, orders, inventory, team access and payroll in one workspace.' },
  ] },
  { product: 'Dritchwear · why work with us', items: [
    { title: 'Bulk-Ready', body: '10 to 10,000 pieces, same quality, every time.' },
    { title: 'Consistent Reorders', body: 'We keep your specs on file. Every batch matches the last.' },
    { title: 'On-Time Delivery', body: 'Events have deadlines. We take that seriously.' },
  ] },
]

/* ───────── Social media content, by brand ───────── */

export type SocialWeek = { label: string; theme: string; posts: SocialPost[] }
export type SocialBrand = { key: string; name: string; logo: string; about: string; role: string; url: string; weeks: SocialWeek[] }

const customersChainWeeks: SocialWeek[] = [
  { label: "16–22 Nov", theme: "Trust and the basics", posts: [
    { day: "Mon 16 Nov", format: "Single image", title: "Know the price before you pay", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Buying Bitcoin isn't just about the amount you want to spend.\n\nYou also need to understand the price you're getting and the costs involved in the transaction.\n\nThis is why we provide an all-in quote before you confirm your trade.\n\nYou get to review the numbers first and decide whether you want to proceed.\n\nKnow what you're paying for before committing.\n\nVisit customerschain.com.", media: {"kind": "image", "src": "/samples/customerschain/w1d1.jpg"} },
    { day: "Tue 17 Nov", format: "Short video", title: "Another way to buy Bitcoin", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Most people are familiar with buying Bitcoin through cryptocurrency exchanges.\n\nBut that's not the only way to do it.\n\nAn OTC desk gives you another option, particularly when you're handling larger transactions.\n\nAt CustomersChain, you work with a dedicated specialist, receive a quote before confirming and have your Bitcoin delivered to your designated wallet.\n\nDifferent transactions can benefit from different approaches.\n\nExplore CustomersChain at customerschain.com.", media: {"kind": "video", "src": "/samples/customerschain/w1d2.mp4", "poster": "/samples/customerschain/w1d2.jpg"} },
    { day: "Wed 18 Nov", format: "Short video", title: "Your wallet, your address", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Before completing a Bitcoin purchase, think about where you want to receive your Bitcoin.\n\nWith CustomersChain, you provide your designated wallet address, and your purchased Bitcoin is delivered directly to your wallet after settlement.\n\nYour receiving address matters. Always check it carefully before completing a transaction.\n\ncustomerschain.com.", media: {"kind": "video", "src": "/samples/customerschain/w1d3.mp4", "poster": "/samples/customerschain/w1d3.jpg"} },
    { day: "Thu 19 Nov", format: "Single image", title: "A person, not a ticket number", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "You have a question.\nYou need an update.\nYou want to understand what's happening with your transaction.\nAnd you're waiting for someone to respond.\n\nWe think having an actual person to speak with makes a difference.\n\nThat's why every CustomersChain client gets a dedicated trading specialist.\n\nSomeone to guide you through your transaction, not just another ticket number.", media: {"kind": "image", "src": "/samples/customerschain/w1d4.jpg"} },
    { day: "Fri 20 Nov", format: "Single image", title: "OTC, explained", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "You've probably seen the term OTC when reading about Bitcoin or institutional cryptocurrency trading.\n\nOTC stands for over-the-counter.\n\nInstead of placing an order directly on a public exchange order book, you arrange a transaction through an OTC desk.\n\nAt CustomersChain, that means speaking with a dedicated specialist and receiving a quote for your requested Bitcoin transaction before confirming.\n\nNow you know what OTC means.", media: {"kind": "image", "src": "/samples/customerschain/w1d5.jpg"} },
    { day: "Sat 21 Nov", format: "Short video", title: "The free $500 test trade", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "You don't have to start with a million-dollar transaction to understand how an OTC desk works.\n\nCustomersChain offers first-time customers a free $500 test trade.\n\nYou get to meet your specialist, receive your quote and experience the process yourself.\n\nYour first trade is a way to see how everything works before deciding what comes next.\n\nVisit customerschain.com.", media: {"kind": "video", "src": "/samples/customerschain/w1d6.mp4", "poster": "/samples/customerschain/w1d6.jpg"} },
    { day: "Sun 22 Nov", format: "Checklist", title: "Before you buy Bitcoin", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "A Bitcoin transaction shouldn't be something you rush through.\n\nBefore committing your money, make sure you understand the price, the costs and where your Bitcoin will be delivered.\n\nA few minutes of checking can save you unnecessary problems later.\n\nSave this checklist for your next transaction.", media: {"kind": "image", "src": "/samples/customerschain/w1d7.jpg"} },
  ] },
  { label: "23–29 Nov", theme: "Black Friday week", posts: [
    { day: "Tue 24 Nov", format: "Short video", title: "Your first trade, on us", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "You don't have to start with a million-dollar transaction to understand how an OTC desk works.\n\nCustomersChain offers first-time customers a free $500 test trade.\n\nYou get to meet your specialist, receive your quote and experience the process yourself.\n\nYour first trade is a way to see how everything works before deciding what comes next.\n\nVisit customerschain.com.", media: {"kind": "video", "src": "/samples/customerschain/w2d2.mp4", "poster": "/samples/customerschain/w2d2.jpg"} },
    { day: "Wed 25 Nov", format: "Single image", title: "Black Friday: half the fees", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Black Friday is almost here, and we've got something for your next Bitcoin transaction.\n\nEnjoy 50% off OTC trading fees on one trade with CustomersChain.\n\nIf you've been planning to buy or sell Bitcoin, this is a good opportunity to save on your next transaction.\n\nOne day. One trade. Half the fees.\n\nMark your calendar. The offer is available on Friday, November 27 only.\n\nVisit customerschain.com.", media: {"kind": "image", "src": "/samples/customerschain/w2d3.jpg"} },
    { day: "Thu 26 Nov", format: "Single image", title: "One more day", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "One more day.\n\nTomorrow, we're giving you 50% off OTC trading fees on one trade.\n\nWhether you're planning to buy or sell Bitcoin, this is an opportunity worth looking forward to.\n\nYou'll still get the CustomersChain experience:\n\nA dedicated trading specialist.\nAn upfront quote before you trade.\nDirect-to-wallet Bitcoin delivery.\n\nThe offer goes live tomorrow, Friday, November 27.\n\nGet ready.\n\ncustomerschain.com", media: {"kind": "image", "src": "/samples/customerschain/w2d4.jpg"} },
    { day: "Fri 27 Nov", format: "Video with voiceover", title: "It’s here", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "It's here.\n\nThis Black Friday, get 50% off OTC trading fees on one Bitcoin trade with CustomersChain.\n\nWhether you're buying or selling, you get:\n• A dedicated trading specialist\n• An upfront quote before you trade\n• Direct-to-wallet Bitcoin delivery\n\nThe offer is live today only, Friday, November 27.\n\nGet your quote at customerschain.com", extra: { label: 'Voiceover script', text: "CUSTOMERSCHAIN — BLACK FRIDAY · 20s VOICEOVER\nVoice: confident, warm, conversational. American or neutral international English. Upbeat, not shouty.\nTotal read time: about 15 seconds. Generate each line as its own clip so it can be placed on the timing below.\n\nLINE 1 · place at 0:00.8 · max 1.0s\nIt's here!\n(Punchy, excited. Lands on the \"IT'S HERE!\" slam.)\n\nLINE 2 · place at 0:03.3 · max 5.5s\nThis Black Friday, get 50% off OTC trading fees on one Bitcoin trade with CustomersChain.\n(Lean on \"50% off\". Keep moving after it.)\n\nLINE 3 · place at 0:09.0 · max 6.0s\nWhether you're buying or selling, you'll have a dedicated specialist, an upfront quote, and direct-to-wallet delivery.\n(A small beat before each benefit. They appear on screen at about 10.5s, 12.4s and 13.6s.)\n\nLINE 4 · place at 0:15.4 · max 4.3s\nThe offer is live today only. Get your quote at CustomersChain.com.\n(Stress \"today only\". Say the URL clearly: \"Customers Chain dot com\".)\n\nPRONUNCIATION\n- OTC = \"O-T-C\" (spell out the letters)\n- 50% = \"fifty percent\"\n- CustomersChain = \"Customers Chain\"\n- CustomersChain.com = \"Customers Chain dot com\"\n\nFULL SCRIPT (single take)\nIt's here! This Black Friday, get 50% off OTC trading fees on one Bitcoin trade with CustomersChain. Whether you're buying or selling, you'll have a dedicated specialist, an upfront quote, and direct-to-wallet delivery. The offer is live today only. Get your quote at CustomersChain.com." }, media: {"kind": "video", "src": "/samples/customerschain/w2d5.mp4", "poster": "/samples/customerschain/w2d5.jpg"} },
    { day: "Sat 28 Nov", format: "Short video", title: "Let’s talk about slippage", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Let's talk about slippage.\n\nWhen you place an order on an exchange, the price you see isn't always the final average execution price.\n\nThis can happen when an order consumes available liquidity across different price levels.\n\nIt's particularly worth understanding when you're placing larger orders.\n\nWith CustomersChain, you receive an all-in quote before confirming your transaction.\n\nKnowing your quoted price beforehand gives you a clearer basis for deciding whether to proceed.", media: {"kind": "video", "src": "/samples/customerschain/w2d6.mp4", "poster": "/samples/customerschain/w2d6.jpg"} },
    { day: "Sun 29 Nov", format: "Animation", title: "Not just another ticket", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Imagine having to explain your Bitcoin transaction to a different person every time you need an update.\n\nNot ideal, right?\n\nAt CustomersChain, every client gets a dedicated specialist who guides them through the transaction.\n\nFrom discussing your requirements to completing your trade, you have a point of contact throughout the process.\n\nSometimes, the human part of a financial service matters just as much as the technology.", media: {"kind": "video", "src": "/samples/customerschain/w2d7.mp4", "poster": "/samples/customerschain/w2d7.jpg"} },
  ] },
  { label: "30 Nov – 5 Dec", theme: "Education and market talk", posts: [
    { day: "Mon 30 Nov", format: "Checklist", title: "Ask before you commit", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Not all OTC desks operate in exactly the same way.\n\nBefore committing to one, ask questions.\n\nUnderstand how pricing works, who you'll be communicating with and how the transaction will be settled.\n\nYou should never have to guess how your money or Bitcoin is moving.\n\nIt's your transaction. Ask questions.", media: {"kind": "image", "src": "/samples/customerschain/w3d1.jpg"} },
    { day: "Tue 1 Dec", format: "Short video", title: "Who holds the keys?", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "A Bitcoin wallet is more than just an app displaying your balance.\n\nIt's important to understand who controls the wallet and who has access to the private keys.\n\nWith a self-custody wallet, you control the keys.\n\nThat also means you're responsible for keeping them safe.\n\nUnderstanding wallet custody is an important part of managing Bitcoin.", media: {"kind": "video", "src": "/samples/customerschain/w3d2.mp4", "poster": "/samples/customerschain/w3d2.jpg"} },
    { day: "Wed 2 Dec", format: "Poll", title: "What matters most to you?", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Everyone approaches a Bitcoin transaction differently.\n\nSome people focus on price. Others want a straightforward process and someone available to answer their questions.\n\nWhat matters most to you when choosing an OTC desk?\n\nWe're interested in your answer.", extra: { label: 'Poll', text: "POLL QUESTION\nWhat's the most important thing when choosing an OTC desk?\n\nOPTIONS (LinkedIn / Facebook / Instagram story)\nA. Best available price\nB. Clear transaction costs\nC. Personal assistance\nD. Straightforward settlement\n\nOPTIONS FOR X (25-character limit per option)\nA. Best available price\nB. Clear transaction costs\nC. Personal assistance\nD. Simple settlement" }, media: {"kind": "image", "src": "/samples/customerschain/w3d3.jpg"} },
    { day: "Thu 3 Dec", format: "Short video", title: "How large orders fill", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Here's something worth understanding about large Bitcoin orders.\n\nAn exchange order book contains different buy and sell orders at different prices.\n\nWhen an order is larger than the available quantity at the best price, it may execute across several price levels.\n\nThat's one reason large transactions require careful attention to execution.\n\nUnderstanding how your trade is priced is important.", media: {"kind": "video", "src": "/samples/customerschain/w3d4.mp4", "poster": "/samples/customerschain/w3d4.jpg"} },
    { day: "Fri 4 Dec", format: "Single image", title: "Security is several decisions", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "When it comes to Bitcoin, security involves several decisions.\n\nYou need to understand who you're dealing with, how your transaction works, where your Bitcoin is going and how your wallet is protected.\n\nDon't make the mistake of thinking that using a familiar platform removes every risk.\n\nTake responsibility for every part of your transaction.", media: {"kind": "image", "src": "/samples/customerschain/w3d5.jpg"} },
    { day: "Sat 5 Dec", format: "Market news", title: "The Fed is buying again", goal: '', platforms: 'Instagram · Facebook · LinkedIn · X', caption: "Nearly $10 billion in new reserve management purchases.\nAnother $12.4 billion in reinvestment purchases.\nThat's approximately $22.4 billion in scheduled Treasury purchases between December 14 and January 14.\nAnd yes, Bitcoin traders are paying attention.\nWhy?\nBecause liquidity matters in financial markets. When conditions ease, risk assets like Bitcoin can benefit.\nBut here's the interesting part: this isn't another round of quantitative easing, and more liquidity doesn't automatically mean higher BTC prices.\nStill, it's a development worth watching.\nAre we looking at a potential liquidity tailwind for Bitcoin in 2027?", extra: { label: 'X version', text: "THE FED IS BUYING AGAIN. 👀\n\nThe New York Fed plans $10B in new Treasury bill purchases, alongside $12.4B in reinvestments.\n\nThat's $22.4B in scheduled purchases through January 14.\n\nNot QE. Not an automatic BTC rally. But liquidity is worth watching.\n\nCould this be a tailwind for Bitcoin?" }, media: {"kind": "image", "src": "/samples/customerschain/w3d6.jpg"} },
  ] },
]

export const socialBrands: SocialBrand[] = [
  { key: 'customerschain', name: 'CustomersChain', logo: '/brands/customerschain.png', url: 'https://customerschain.com', role: 'Written through Point22',
    about: 'An OTC crypto desk in the US. The content teaches people how large Bitcoin trades work and why a real specialist matters, without hype.',
    weeks: customersChainWeeks },
  { key: 'kivorapay', name: 'KivoraPay', logo: '/brands/kivorapay.png', url: 'https://kivorapay.com', role: 'Written and produced as product lead',
    about: 'A Nigerian app that turns crypto into a naira balance people can spend. Launch week mixed a founder video, a carousel, a skit, a poll and a drama series.',
    weeks: [{ label: 'Launch week', theme: 'Meet the product', posts: kivoraWeek }] },
]

/* ───────── Campaigns for CustomersChain ───────── */

export type Campaign = { key: string; brand: string; logo: string; name: string; when: string; idea: string; ask: string;
  pieces: { label: string; note: string; media: { kind: 'video' | 'image'; src: string; poster?: string }; caption?: string }[]; script?: string }

export const ccCampaigns: Campaign[] = [
  { key: 'black-friday', brand: 'CustomersChain', logo: '/brands/customerschain.png', name: 'Black Friday: one day, one trade, half the fees', when: '25–27 November',
    idea: 'Most Black Friday deals are noise. This one is a single, simple offer: 50% off OTC trading fees on one trade, for one day, with the same specialist, quote and wallet delivery as always.',
    ask: 'Get your quote at customerschain.com',
    pieces: [
      { label: 'Announce', note: 'Two days out', media: { kind: 'image', src: '/samples/customerschain/w2d3.jpg' }, caption: "Black Friday is almost here, and we've got something for your next Bitcoin transaction.\n\nEnjoy 50% off OTC trading fees on one trade with CustomersChain.\n\nIf you've been planning to buy or sell Bitcoin, this is a good opportunity to save on your next transaction.\n\nOne day. One trade. Half the fees.\n\nMark your calendar. The offer is available on Friday, November 27 only.\n\nVisit customerschain.com." },
      { label: 'Remind', note: 'The day before', media: { kind: 'image', src: '/samples/customerschain/w2d4.jpg' }, caption: "One more day.\n\nTomorrow, we're giving you 50% off OTC trading fees on one trade.\n\nWhether you're planning to buy or sell Bitcoin, this is an opportunity worth looking forward to.\n\nYou'll still get the CustomersChain experience:\n\nA dedicated trading specialist.\nAn upfront quote before you trade.\nDirect-to-wallet Bitcoin delivery.\n\nThe offer goes live tomorrow, Friday, November 27.\n\nGet ready.\n\ncustomerschain.com" },
      { label: 'Go live', note: 'Friday, with voiceover', media: { kind: 'video', src: '/samples/customerschain/w2d5.mp4', poster: '/samples/customerschain/w2d5.jpg' }, caption: "It's here.\n\nThis Black Friday, get 50% off OTC trading fees on one Bitcoin trade with CustomersChain.\n\nWhether you're buying or selling, you get:\n• A dedicated trading specialist\n• An upfront quote before you trade\n• Direct-to-wallet Bitcoin delivery\n\nThe offer is live today only, Friday, November 27.\n\nGet your quote at customerschain.com" },
    ], script: "CUSTOMERSCHAIN — BLACK FRIDAY · 20s VOICEOVER\nVoice: confident, warm, conversational. American or neutral international English. Upbeat, not shouty.\nTotal read time: about 15 seconds. Generate each line as its own clip so it can be placed on the timing below.\n\nLINE 1 · place at 0:00.8 · max 1.0s\nIt's here!\n(Punchy, excited. Lands on the \"IT'S HERE!\" slam.)\n\nLINE 2 · place at 0:03.3 · max 5.5s\nThis Black Friday, get 50% off OTC trading fees on one Bitcoin trade with CustomersChain.\n(Lean on \"50% off\". Keep moving after it.)\n\nLINE 3 · place at 0:09.0 · max 6.0s\nWhether you're buying or selling, you'll have a dedicated specialist, an upfront quote, and direct-to-wallet delivery.\n(A small beat before each benefit. They appear on screen at about 10.5s, 12.4s and 13.6s.)\n\nLINE 4 · place at 0:15.4 · max 4.3s\nThe offer is live today only. Get your quote at CustomersChain.com.\n(Stress \"today only\". Say the URL clearly: \"Customers Chain dot com\".)\n\nPRONUNCIATION\n- OTC = \"O-T-C\" (spell out the letters)\n- 50% = \"fifty percent\"\n- CustomersChain = \"Customers Chain\"\n- CustomersChain.com = \"Customers Chain dot com\"\n\nFULL SCRIPT (single take)\nIt's here! This Black Friday, get 50% off OTC trading fees on one Bitcoin trade with CustomersChain. Whether you're buying or selling, you'll have a dedicated specialist, an upfront quote, and direct-to-wallet delivery. The offer is live today only. Get your quote at CustomersChain.com." },
  { key: 'bitgo', brand: 'CustomersChain', logo: '/brands/customerschain.png', name: 'Powered by BitGo: a partnership launch', when: 'Profile refresh and launch',
    idea: 'Tell people who CustomersChain is, how OTC works and why BitGo custody matters, then make sure every profile says the same thing the day the news lands.',
    ask: 'Pinned posts on Instagram, new covers on Facebook, LinkedIn and X, and a blog feature',
    pieces: [
      { label: 'Pinned post', note: 'Meet CustomersChain', media: { kind: 'image', src: '/samples/customerschain/pinned-1.jpg' } },
      { label: 'Pinned post', note: 'How OTC works', media: { kind: 'image', src: '/samples/customerschain/pinned-2.jpg' } },
      { label: 'Pinned post', note: 'The BitGo partnership', media: { kind: 'image', src: '/samples/customerschain/pinned-3.jpg' } },
      { label: 'Profile cover', note: 'X header', media: { kind: 'image', src: '/samples/customerschain/x-cover.jpg' } },
      { label: 'Blog feature', note: 'Powered by BitGo', media: { kind: 'image', src: '/samples/customerschain/blog-bitgo.jpg' } },
    ] },
  { key: 'holiday', brand: 'CustomersChain', logo: '/brands/customerschain.png', name: 'Holiday teaser', when: 'Before the holiday offer',
    idea: 'A short teaser to build interest before the holiday offer: 30% off OTC fees from 21 December to 1 January, across Christmas, Kwanzaa and New Year.',
    ask: 'Watch for the offer on customerschain.com',
    pieces: [
      { label: 'Teaser', note: 'Eight-second video', media: { kind: 'video', src: '/samples/customerschain/teaser.mp4', poster: '/samples/customerschain/teaser-poster.jpg' } },
    ] },
]


/* ───────── The samples page ───────── */

export type FormatKey = 'technical' | 'website' | 'copywriting' | 'email' | 'social' | 'articles' | 'product'
export const formats: { key: FormatKey; name: string; line: string; includes: string }[] = [
  { key: 'technical', name: 'Technical writing', line: 'Docs developers can follow the first time.', includes: 'API documentation, developer guides, tutorials and knowledge bases' },
  { key: 'website', name: 'Website copy', line: 'Pages that tell the right reader what to do next.', includes: 'Homepages, landing pages, product pages and site messaging' },
  { key: 'copywriting', name: 'Copywriting & campaigns', line: 'One idea, carried from brief to the last post.', includes: 'Campaigns, offers, launch messaging, case studies and ad scripts' },
  { key: 'email', name: 'Email marketing', line: 'Emails people open, read and act on.', includes: 'Welcome sequences, follow-ups, onboarding and launch emails' },
  { key: 'social', name: 'Social media', line: 'Content calendars people actually stop for.', includes: 'Weekly calendars, captions, carousels, polls and video series' },
  { key: 'articles', name: 'Articles & SEO', line: 'Guides written to rank and to be read to the end.', includes: 'Blog posts, SEO guides, explainers and industry analysis' },
  { key: 'product', name: 'Product & UX writing', line: 'Small words that help people finish the task.', includes: 'Interface copy, onboarding, feature explanations and user guides' },
]

export type Thumb =
  | { kind: 'phone'; src: string; back?: string; video?: boolean; square?: boolean }
  | { kind: 'browser'; src: string; url: string }
  | { kind: 'doc'; mark: string; logo?: string; heading: string; tint?: string }
  | { kind: 'type'; heading: string; tone: 'ink' | 'cream' | 'gold' }
  | { kind: 'email'; brand: string; subject: string; preview: string; color: string; tint: string }

export type Sample = {
  format: FormatKey; client: string; logo?: string; industry: string; title: string; brief: string; role: string;
  result?: string; href: string; cta: string; thumb: Thumb
}

const sheet = (k: SampleKey, hash: string) => `/writing-samples/${k}#${hash}`

export const samples: Sample[] = [
  // Technical writing
  { format: 'technical', client: 'ZKsync, at txFusion', logo: '/brands/zksync.png', industry: 'Web3 infrastructure', title: 'Developer documentation for ZKsync',
    brief: 'API references and developer resources for teams building on ZKsync.', role: 'Technical writer: API docs, guides and automated docs deployment',
    result: '+25% developer satisfaction, −15% support queries', href: 'https://docs.zksync.io', cta: 'View the live docs',
    thumb: { kind: 'doc', mark: 'ZKsync Docs', logo: '/brands/zksync.png', heading: 'Build on ZKsync: API reference and developer guides' , tint: '#EEF0FF' } },
  { format: 'technical', client: 'Rootstock, with WriteTech Hub', industry: 'Bitcoin & Web3', title: 'Developer guides for Rootstock',
    brief: 'Technical documentation and developer resources for the Rootstock ecosystem.', role: 'Senior technical writer',
    href: 'https://dev.rootstock.io', cta: 'View the live docs',
    thumb: { kind: 'doc', mark: 'Rootstock Dev Portal', heading: 'Developer guides and API documentation', tint: '#FFF4E8' } },
  { format: 'technical', client: 'Relay, a sample product', industry: 'Fintech API', title: 'A complete payments API docs site',
    brief: 'Quickstart, authentication, API reference, errors, changelog and a user guide, with examples you can run.', role: 'Wrote, designed and built it',
    href: '/docs', cta: 'Open the docs',
    thumb: { kind: 'browser', src: '/samples/web/relay-docs.jpg', url: 'ladyprowess.com/docs' } },
  { format: 'technical', client: 'DEV Community, for Hackmamba', industry: 'Developer tools', title: 'Developer tutorials',
    brief: 'Step-by-step tutorials on authentication, databases, accessibility and building storefronts.', role: 'Technical writer',
    href: 'https://dev.to/ladyprowess', cta: 'Read on DEV',
    thumb: { kind: 'doc', mark: 'DEV Community', heading: 'Tutorials for developers, tested step by step', tint: '#EEF0F4' } },

  // Website copy
  { format: 'website', client: 'Chidexun', industry: 'Building supplies', title: 'Good buildings start with good plumbing',
    brief: 'A supplier site for homeowners, builders and shops buying one piece or a full project.', role: 'All copy, plus the build',
    href: sheet('website-copy', 'chidexun'), cta: 'Read the full copy',
    thumb: { kind: 'browser', src: '/projects/chidexun.jpg', url: 'chidexun.com' } },
  { format: 'website', client: 'Dritchwear', logo: '/brands/dritchwear.png', industry: 'Custom merchandise', title: 'We build merch people actually keep',
    brief: 'A merch company site that answers the two things buyers worry about: quality and deadlines.', role: 'All copy, design and build',
    href: sheet('website-copy', 'dritchwear'), cta: 'Read the full copy',
    thumb: { kind: 'browser', src: '/service-proof/dritchwear.png', url: 'dritchwear.com' } },
  { format: 'website', client: 'Prowess Digital Solutions', logo: '/brands/pds.png', industry: 'Education & business services', title: 'Grow the business. Land the job. Keep moving.',
    brief: 'One platform, four products: consulting, careers, courses and funding, each with its own clear next step.', role: 'All website copy',
    href: sheet('website-copy', 'prowess'), cta: 'Read the full copy',
    thumb: { kind: 'browser', src: '/service-proof/prowess-digital-solutions.png', url: 'prowessdigitalsolutions.com' } },
  { format: 'website', client: 'KivoraPay', logo: '/brands/kivorapay.png', industry: 'Fintech', title: 'The spending layer for crypto',
    brief: 'A payments app explained in calm, exact language, because money is stressful.', role: 'All website and product copy',
    href: sheet('website-copy', 'kivorapay'), cta: 'Read the full copy',
    thumb: { kind: 'browser', src: '/samples/web/kivorapay.jpg', url: 'kivorapay.com' } },

  // Copywriting & campaigns
  { format: 'copywriting', client: 'CustomersChain', logo: '/brands/customerschain.png', industry: 'Crypto OTC trading', title: 'Black Friday: one day, one trade, half the fees',
    brief: 'A three-post countdown and a voiced launch video for a single, simple offer.', role: 'Concept, copy and voiceover script',
    href: sheet('social-media-campaign', 'black-friday'), cta: 'See the campaign',
    thumb: { kind: 'phone', src: '/samples/customerschain/w2d3.jpg', back: '/samples/customerschain/w2d4.jpg' } },
  { format: 'copywriting', client: 'CustomersChain', logo: '/brands/customerschain.png', industry: 'Crypto OTC trading', title: 'Powered by BitGo: a partnership launch',
    brief: 'Launch messaging carried across pinned posts, profile covers and a blog feature.', role: 'Launch messaging and copy',
    href: sheet('social-media-campaign', 'bitgo'), cta: 'See the launch',
    thumb: { kind: 'phone', src: '/samples/customerschain/pinned-3.jpg', back: '/samples/customerschain/pinned-1.jpg' } },
  { format: 'copywriting', client: 'Dritchwear', logo: '/brands/dritchwear.png', industry: 'Custom merchandise', title: 'Merch people actually keep',
    brief: 'A two-week campaign plan: brief, insight, audience, measures and every post written.', role: 'Strategy and copy',
    href: sheet('social-media-campaign', 'dritchwear'), cta: 'Read the plan',
    thumb: { kind: 'type', heading: 'Where did your last conference T-shirt go?', tone: 'ink' } },
  { format: 'copywriting', client: 'Prospult Realty, with Contentika', industry: 'Real estate', title: 'How Prospult Realty grew organic traffic by 150%',
    brief: 'A results-led case study: the challenge, the SEO and content strategy, and the numbers.', role: 'Case study writer',
    href: 'https://docs.google.com/document/d/1sV_J_iikUSUtBztg6H3dezYifhoyEXZaX8YDkxAPTPg/edit?usp=sharing', cta: 'Read the case study (Google Doc)',
    thumb: { kind: 'doc', mark: 'Case study', heading: 'How Prospult Realty boosted organic traffic by 150% and lead generation by 60%', tint: '#EEF4FF' } },
  { format: 'copywriting', client: 'Three Movers, with Contentika', industry: 'Moving services', title: 'How Three Movers built its online presence',
    brief: 'A case study on search growth for a moving company, written for clarity and trust.', role: 'Case study writer',
    href: 'https://docs.google.com/document/d/1oZSJHBPZ8JBrAYQ5kfU5XOZucHAbV1ORX1S27ZZVdkc/edit?usp=sharing', cta: 'Read the case study (Google Doc)',
    thumb: { kind: 'doc', mark: 'Case study', heading: 'How Three Movers boosted their online presence with SEO', tint: '#F1F6EE' } },
  { format: 'copywriting', client: 'CustomersChain', logo: '/brands/customerschain.png', industry: 'Crypto OTC trading', title: 'It’s here: a 20-second voiceover',
    brief: 'A timed script with delivery notes, written to land three benefits and a clear URL.', role: 'Scriptwriter',
    href: '/writing-samples/marketing-copy', cta: 'Read the scripts',
    thumb: { kind: 'phone', src: '/samples/customerschain/w2d5.jpg', video: true, square: true } },

  // Social media
  { format: 'social', client: 'CustomersChain', logo: '/brands/customerschain.png', industry: 'Crypto OTC trading', title: 'A content calendar for an OTC desk',
    brief: 'Weeks of posts that teach how large Bitcoin trades work, why a real specialist matters, and what the market is doing.', role: 'Calendar, captions and post concepts',
    result: 'Part of 30%+ client SEO growth at Point22', href: sheet('social-media-content', 'customerschain'), cta: 'Open the calendar',
    thumb: { kind: 'phone', src: '/samples/customerschain/w1d1.jpg', back: '/samples/customerschain/w1d4.jpg' } },
  { format: 'social', client: 'KivoraPay', logo: '/brands/kivorapay.png', industry: 'Fintech', title: 'Launch week for a payments app',
    brief: 'A founder video, a carousel, a skit, a poll, a drama episode and an animation, each with one clear next step.', role: 'Calendar, captions, scripts and production',
    href: sheet('social-media-content', 'kivorapay'), cta: 'Open the calendar',
    thumb: { kind: 'phone', src: '/samples/social/usdt-slide-1.jpg', back: '/samples/social/balance-poll.jpg', square: true } },
  { format: 'social', client: 'KivoraPay', logo: '/brands/kivorapay.png', industry: 'Fintech', title: 'Business Wahala, a drama series',
    brief: 'A short series about small business problems, with the product as the turning point, not the hero.', role: 'Writer and producer',
    href: sheet('social-media-content', 'kivorapay'), cta: 'Watch episode one',
    thumb: { kind: 'phone', src: '/samples/social/business-wahala-cover.jpg', video: true } },

  // Articles & SEO, linked to author pages
  { format: 'articles', client: 'UEEx', logo: '/brands/ueex.png', industry: 'Crypto exchange', title: 'Trading guides for a global exchange',
    brief: 'Technical analysis, liquidity, portfolio strategy and market signals.', role: 'Content writer', href: 'https://blog.ueex.com/author/ngozi/', cta: 'All my UEEx articles',
    thumb: { kind: 'doc', mark: 'UEEx Blog', logo: '/brands/ueex.png', heading: 'Crypto trading guides' , tint: '#FFF1E6' } },
  { format: 'articles', client: 'UPay', logo: '/brands/upay.jpeg', industry: 'Crypto payments', title: 'Payment and card guides',
    brief: 'Crypto payments for stores, card issuing, savings and passive income.', role: 'Content writer', href: 'https://blog.upay.best/author/ngozi/', cta: 'All my UPay articles',
    thumb: { kind: 'doc', mark: 'UPay Blog', logo: '/brands/upay.jpeg', heading: 'Crypto payments, explained' , tint: '#E6F7F0' } },
  { format: 'articles', client: 'LBank', industry: 'Crypto exchange', title: 'Market education for traders',
    brief: 'Transaction tracking, e-commerce payments, tokens and scam safety.', role: 'Creator', href: 'https://www.lbank.com/creator/profile/ladyprowess', cta: 'All my LBank articles',
    thumb: { kind: 'doc', mark: 'LBank Creator', heading: 'Crypto market education' , tint: '#FFF8DD' } },
  { format: 'articles', client: 'Bullring Finance', logo: '/brands/BF.svg', industry: 'DeFi', title: 'DeFi education and explainers',
    brief: 'Research-led explainers, infographics and protocol guides.', role: 'Content strategist', result: '+200% user engagement',
    href: 'https://blog.bullring.finance/en/author/ngozipeaceokafor/', cta: 'All my Bullring articles',
    thumb: { kind: 'doc', mark: 'Bullring Blog', logo: '/brands/BF.svg', heading: 'DeFi, explained' , tint: '#EEF0F4' } },
  { format: 'articles', client: 'Cwallet', logo: '/brands/cwallet.png', industry: 'Crypto wallet', title: 'Wallet guides and product content',
    brief: 'Wallet guides, product content and campaign education.', role: 'Crypto content writer', result: '+50% user engagement',
    href: 'https://www.cwallet.com/blog', cta: 'Visit the Cwallet blog',
    thumb: { kind: 'doc', mark: 'Cwallet Blog', logo: '/brands/cwallet.png', heading: 'Crypto wallet guides' , tint: '#F2FBD9' } },
  { format: 'articles', client: 'WriteTech Hub', logo: '/brands/writechtechhub.webp', industry: 'B2B content', title: 'B2B content on technical writing',
    brief: 'Technical content marketing, brand value and UX writing, for companies and writers.', role: 'Senior technical writer',
    href: 'https://writetechhub.org/author/ladyprowess/', cta: 'All my WriteTech Hub articles',
    thumb: { kind: 'doc', mark: 'WriteTech Hub', logo: '/brands/writechtechhub.webp', heading: 'Technical content marketing' , tint: '#EAF1FF' } },
  { format: 'articles', client: 'CustomersChain, through Point22', logo: '/brands/customerschain.png', industry: 'Crypto OTC trading', title: 'Bitcoin buying guides for US readers',
    brief: 'Educational and SEO articles for a US OTC desk, from first purchases to large trades.', role: 'Technical content writer', result: '30%+ client SEO growth',
    href: 'https://customerschain.com/author/peace/', cta: 'All my CustomersChain articles',
    thumb: { kind: 'doc', mark: 'CustomersChain Blog', heading: 'How to buy Bitcoin in the USA', tint: '#FFF4DC' } },
  { format: 'articles', client: 'CoinTime ATM, through Point22', logo: '/brands/cointime.png', industry: 'Bitcoin ATMs', title: 'Bitcoin ATM guides',
    brief: 'Guides and explainers for a Bitcoin ATM network and its customers.', role: 'Technical content writer',
    href: 'https://cointimeatm.com/blog', cta: 'Visit the CoinTime blog',
    thumb: { kind: 'doc', mark: 'CoinTime Blog', heading: 'Bitcoin ATM guides and explainers', tint: '#F3EEFF' } },
  { format: 'articles', client: 'CCPayment', logo: '/samples/marks/ccpayment.png', industry: 'Crypto payments', title: 'Payment guides for businesses',
    brief: 'Crypto payment guides and business education for merchants.', role: 'Crypto content writer',
    href: 'https://ccpayment.com/blog/author/okafor/', cta: 'All my CCPayment articles',
    thumb: { kind: 'doc', mark: 'CCPayment Blog', heading: 'Crypto payments for business', tint: '#E9F0FF' } },

  // Email marketing
  { format: 'email', client: 'KivoraPay', industry: 'Fintech', title: 'Welcome sequence: sign-up to first payment',
    brief: 'Takes a new user from an empty account to a first deposit and a first bill paid, one small step per email.', role: 'Product lead: strategy, sequence and copy',
    href: sheet('email-marketing', 'kivorapay'), cta: 'Read the emails',
    thumb: { kind: 'email', brand: 'KivoraPay', subject: 'Your account is open. Here’s what it can do.', preview: 'Crypto in, naira out, bills paid.', color: '#0B1B3A', tint: '#E8EDF7' } },
  { format: 'email', client: 'Dritchwear', industry: 'Custom merchandise', title: 'Quote follow-up: enquiry to order',
    brief: 'Answers the two worries every merch buyer has, quality and deadlines, until the quote becomes an order.', role: 'All copy and the follow-up plan',
    href: sheet('email-marketing', 'dritchwear'), cta: 'Read the emails',
    thumb: { kind: 'email', brand: 'Dritchwear', subject: 'Where did your last conference T-shirt go?', preview: 'Merch only works if people keep using it.', color: '#121212', tint: '#EFEBE3' } },
  { format: 'email', client: 'Prowess Digital Solutions', industry: 'Education & careers', title: 'Careers onboarding: sign-up to reviewed CV',
    brief: 'Coaches new members to upload a CV, then shows them exactly how to make it stronger.', role: 'Strategy, sequence and copy',
    href: sheet('email-marketing', 'prowess'), cta: 'Read the emails',
    thumb: { kind: 'email', brand: 'Prowess', subject: 'The one change that gets CVs read', preview: 'Add results with numbers. Here’s how.', color: '#2F5D46', tint: '#E9F1EC' } },

  { format: 'articles', client: 'Giveaway.com', industry: 'Marketing', title: 'Campaign education for brands',
    brief: 'Campaign education and practical content for brands building engaged communities.', role: 'Content writer',
    href: 'https://giveaway.com/blog/author/okafor/', cta: 'All my Giveaway.com articles',
    thumb: { kind: 'doc', mark: 'Giveaway.com Blog', heading: 'Running campaigns that build community', tint: '#FFEFF1' } },
  { format: 'articles', client: 'Medium', industry: 'My own writing', title: 'Essays and analysis',
    brief: 'Longer pieces on technology, AI, business and the work of writing.', role: 'Author',
    href: 'https://ladyprowess.medium.com/', cta: 'Read on Medium',
    thumb: { kind: 'doc', mark: 'Medium', heading: 'Essays and analysis by Lady Prowess', tint: '#F1F1EF' } },
  { format: 'articles', client: 'Hashnode', industry: 'My own writing', title: 'Web3 and tech writing',
    brief: 'Technical posts on Web3, developer tools and building products.', role: 'Author',
    href: 'https://ladyprowess.hashnode.dev/', cta: 'Read on Hashnode',
    thumb: { kind: 'doc', mark: 'Hashnode', heading: 'Notes on Web3 and technology', tint: '#E9EEFF' } },

  // Product & UX writing
  { format: 'product', client: 'KivoraPay', logo: '/brands/kivorapay.png', industry: 'Fintech', title: 'Interface and feature copy',
    brief: 'Product cards, rate checks, fee messages and “Invoice paid” moments, written so people trust every step.', role: 'Product lead and writer',
    href: '/writing-samples/marketing-copy', cta: 'Read the product copy',
    thumb: { kind: 'phone', src: '/samples/social/usdt-slide-3.jpg', square: true } },
  { format: 'product', client: 'Relay, a sample product', industry: 'Fintech', title: 'Pay a bill: a step-by-step user guide',
    brief: 'A task guide that tells people exactly what to check before they pay, and what to do when it fails.', role: 'Writer',
    href: '/docs', cta: 'Read the guide',
    thumb: { kind: 'doc', mark: 'User guide', heading: 'Pay a bill in the Relay app', tint: '#EEF4FF' } },
  { format: 'product', client: 'Prowess Digital Solutions', logo: '/brands/pds.png', industry: 'Education & careers', title: 'Microcopy that coaches',
    brief: 'Health-check and CV-review messages that say what is good and what to fix next.', role: 'All product copy',
    href: sheet('website-copy', 'prowess'), cta: 'Read the copy',
    thumb: { kind: 'doc', mark: 'CV review', heading: 'Add results with numbers. Match the job’s keywords.', tint: '#F1F6EE' } },
]

export const proof = [
  { value: '+200%', label: 'engagement', where: 'Bullring Finance' },
  { value: '30%+', label: 'client SEO growth', where: 'Point22' },
  { value: '+50%', label: 'engagement', where: 'Cwallet' },
  { value: '−15%', label: 'support queries', where: 'txFusion' },
]

export const approach = [
  { name: 'Research', body: 'I learn the product hands-on, read what the audience reads and check what already ranks.' },
  { name: 'Audience', body: 'Every piece starts with one reader: what they know, what worries them, and what they need to do next.' },
  { name: 'Structure', body: 'The answer comes first. Headings, steps and examples are placed where a skimming reader will find them.' },
  { name: 'Clarity', body: 'Short sentences, real numbers and plain words. If a line does not help the reader, it goes.' },
  { name: 'Conversion', body: 'One clear next step, written in the reader’s words, at the moment they are ready for it.' },
]
