// Service pages: wording copied from wadotax.ca/our-services/* (checked
// 2026-12-10). Only the presentation is new. Three obvious spelling slips were
// corrected (see CLAUDE.md); everything else is as published, so do not edit
// the copy without the client's approval.
//
// `icon` values are lucide icon keys (see components/service-page/icons.js)
// replacing the old site's emoji. `motion` names the page's animated graphic
// and `motionIn` the section that shows it; each page uses a different one.

const BOOK =
  "https://outlook.office365.com/book/WadoTaxServices3@wadotravel.com/?ismsaljsauthenabled=true";
const BOOK_LABEL = "book a 30-minute call now";
const START_LABEL = "Get Started Now";

const form = (id, extra = "&embed=true%22") =>
  `https://forms.office.com/Pages/ResponsePage.aspx?id=${id}${extra}`;

export const SERVICE_PAGES = [
  {
    slug: "personal-tax-returns",
    nav: "Personal tax",
    meta: {
      title:
        "Personal Tax Filing Services in Canada Toronto | Expert Tax Consultants | Wado Tax Services",
      description:
        "Professional personal tax filing services in Canada Toronto. We help individuals with income tax returns, tax compliance, and fast, accurate filing. Contact our expert tax consultants today.",
    },
    hero: {
      title: "Personal Tax Services",
      lead: "Accurate, affordable, and stress-free tax filing services designed for individuals across Canada.",
    },
    start: form("QRE6dq3HJkqLz4B_5VcjKHQsljECJcBLq8gJ9dap1g9UMEZKQVFVNjlSSjEwTEU3UDFNVkRLVFJaVi4u"),
    intro: {
      title: "File Your Personal Taxes, In Person or Online",
      tagline: "Simple. Affordable. Done Right.",
      bullets: [
        "No sign-up • No fluff",
        "Secure filing with WhatsApp & email updates",
        "Carefully prepared — nothing missed",
      ],
    },
    // `layout: "scroll"` shows the cards as the pinned torn-photo story
    // (FitScroll.jsx). Each card's `body` and `points` are NEW DRAFT COPY
    // (2026-12-10), written from canada.ca pages, and need the client's
    // approval; titles and `text` are the old site's wording. `image` is a
    // 4:5 portrait under public/service-pages/ (null shows the icon panel).
    fit: {
      title: "Is Personal Tax Right for You?",
      lead: "This Service Is for You If You Are:",
      layout: "scroll",
      cards: [
        {
          icon: "briefcase",
          title: "Employee",
          text: "T4, multiple jobs, part-year work",
          body: "Whether you hold one job or several, we report your employment income from your T4 slips and check the deductions already taken from your pay. If more CPP or EI was deducted than required for the year, the difference can be claimed on your return. Some employees can also deduct certain work expenses when their employer completes Form T2200.",
          points: [
            "Every T4 slip reported",
            "CPP and EI overpayments checked",
            "Employment expenses reviewed with a T2200",
          ],
          image: "/service-pages/personal/employee.jpg",
          imageAlt:
            "A smiling worker in a navy work jacket with reflective safety stripes, arms crossed",
        },
        {
          icon: "student",
          title: "Student",
          text: "Tuition credits, part-time work, grants",
          body: "Your school issues a T2202 showing the tuition you can claim. We apply it to your return and explain your options for any amount you don’t need this year: transfer up to $5,000 of the current-year federal amount to a spouse, parent or grandparent, or carry it forward to future years. Filing every year, even with little income, keeps your benefit and credit payments coming.",
          points: [
            "T2202 tuition amount claimed",
            "Transfer or carry-forward explained",
            "Part-time job income reported",
          ],
          image: "/service-pages/personal/student.jpg",
          imageAlt:
            "A smiling student in a denim jacket holding books, with a backpack on her shoulder",
        },
        {
          icon: "globe",
          title: "Newcomer to Canada",
          text: "First-time filing, part-year residency, world income",
          body: "Your first Canadian return covers the part of the year after you became a resident. Income you earned outside Canada before that date isn’t taxed in Canada, but the CRA still asks about it to work out your benefits. We help you set your residency date, report your income correctly and understand applications such as Form RC151 and Form RC66 for the Canada Child Benefit.",
          points: [
            "Residency date set correctly",
            "World income reported where required",
            "Benefit applications explained",
          ],
          image: "/service-pages/personal/newcomer.jpg",
          imageAlt:
            "A smiling man in a winter jacket with a Canadian flag patch, holding a Canadian passport",
        },
        {
          icon: "handshake",
          title: "Ontario Works / Social Assistance Recipient",
          text: "OW, ODSP, benefits & credits",
          body: "Social assistance payments are reported on your return and then deducted, so they aren’t taxed, but they are still part of the income the CRA uses to calculate your benefits. Filing every year, even with little or no income, is how you keep receiving benefit and credit payments. We make sure your slips are reported correctly and your return is filed on time.",
          points: [
            "Assistance slips reported correctly",
            "Filed every year to keep benefits active",
            "Your OW and ODSP questions answered",
          ],
          image: "/service-pages/personal/social-assistance.jpg",
          imageAlt: "A smiling woman in a headwrap and cardigan, seated in a wheelchair",
        },
        {
          icon: "family",
          title: "Individual or Family",
          text: "Single, married, spouse, dependents",
          body: "We prepare returns for single filers, couples and whole families, so nothing is missed or claimed twice. Couples may qualify for the spouse or common-law partner amount, and single parents for the amount for an eligible dependant. If you receive the Canada Child Benefit, you and your spouse or common-law partner must both file on time every year to keep it.",
          points: [
            "Spouse and dependant amounts reviewed",
            "Household returns prepared together",
            "Canada Child Benefit filing covered",
          ],
          image: "/service-pages/personal/family.jpg",
          imageAlt: "A smiling family of four: two parents and their son and daughter",
        },
        {
          icon: "mail",
          title: "CRA Follow-Up",
          text: "CRA letters, adjustments, missed filings",
          body: "After you file, the CRA sends a notice of assessment, and it may later review your return and send a reassessment. If you receive a letter or a request for documents, we explain what it means and help you prepare your response. Behind on past years? We help you catch up on missed returns, which can restart benefit payments that were paused.",
          points: [
            "CRA letters explained in plain language",
            "Supporting documents organized",
            "Missed past-year returns prepared",
          ],
          image: "/service-pages/personal/cra-follow-up.jpg",
          imageAlt: "A smiling man at a desk holding a Canada Revenue Agency notice of assessment",
        },
      ],
    },
    needs: {
      title: "What You’ll Usually Need (We Guide You)",
      lead: "Most clients provide:",
      ordered: true,
      items: [
        "Government ID & SIN",
        "Tax slips (T4,T4A,T5007, T2201 — if any)",
        "Tuition, rent, donation or medical receipts",
      ],
      noteTitle: "Missing documents?",
      noteText: "That’s okay — we’ll tell you what’s needed and help you move forward.",
    },
    heroArt: "city",
    motion: "personal",
    motionIn: "needs",
  },
  {
    slug: "business-tax-returns",
    nav: "Business tax",
    meta: {
      title: "Business Tax Services in Canada Toronto | Expert Tax Consultants | Wado Tax Services",
      description:
        "Business Tax Services in Canada Toronto. We help individuals with income tax returns, tax compliance, and fast, accurate filing. Contact our expert tax consultants today.",
    },
    hero: {
      title: "Business Tax Services",
      lead: "Accurate, affordable, and stress-free tax filing services designed for individuals across Canada.",
    },
    start: form("QRE6dq3HJkqLz4B_5VcjKHQsljECJcBLq8gJ9dap1g9UQVJTOTdYVTJBRFBISDJRN1A5UTA0TzZIRC4u"),
    intro: {
      title: "Business Tax Filing, In Person or Online",
      tagline: "For Small Businesses, Self-Employed & Contractors",
      bullets: [
        "File in person or remotely",
        "No sign-up, no fluff",
        "WhatsApp & email updates",
        "Carefully prepared — nothing missed",
      ],
    },
    // Scroll story like the Personal page. Titles are the old site's wording;
    // each card's `text`, `body` and `points` are NEW DRAFT COPY (2026-12-10)
    // written from canada.ca (T4002 guide, GST/HST registration pages) and
    // need the client's approval.
    fit: {
      title: "Is Business Tax Right for You?",
      lead: "This Service Is for You If You Are:",
      layout: "scroll",
      cards: [
        {
          icon: "briefcase",
          title: "Self-Employed / Sole Proprietor",
          text: "Business income, expenses, Form T2125",
          body: "As a sole proprietor, your business income is reported on your personal return using Form T2125, Statement of Business or Professional Activities. We organize your income and expenses, claim the business costs you’re entitled to and include the CPP contributions on your self-employment earnings. Your return is due by June 15, but any balance owing is due by April 30.",
          points: [
            "Form T2125 prepared for you",
            "Business expenses organized and claimed",
            "CPP on self-employment included",
          ],
          image: "/service-pages/business/self-employed.jpg",
          imageAlt:
            "A smiling tradesperson in navy coveralls with tools in his pocket, holding a clipboard beside an electrical panel",
        },
        {
          icon: "wrench",
          title: "Contractor or Freelancer",
          text: "Contracts, invoices, several clients",
          body: "Contract income usually arrives without tax taken off, so it’s up to you to report it. We bring together your invoices, payments and any slips, match them to your records and claim eligible costs such as supplies, software and professional fees. Bigger purchases like a computer or equipment are claimed over several years through capital cost allowance.",
          points: [
            "Invoices and payments matched",
            "Eligible business costs claimed",
            "Equipment handled the right way",
          ],
          image: "/service-pages/business/freelancer.jpg",
          imageAlt:
            "A smiling freelancer at a desk with a laptop, notebook and design sketches pinned on a board behind him",
        },
        {
          icon: "home",
          title: "Home-Based Business Owner",
          text: "Home office, utilities, phone & internet",
          body: "If your home is your principal place of business, or you use a space only for your business and regularly meet clients there, you may be able to claim part of your home costs, such as rent, utilities and internet. We work out the business-use portion fairly, alongside your other expenses, and keep the calculation clear in case the CRA asks.",
          points: [
            "Business-use-of-home portion calculated",
            "Rent, utilities and internet reviewed",
            "Clear records if the CRA asks",
          ],
          image: "/service-pages/business/home-based.jpg",
          imageAlt:
            "A smiling seamstress at her desk in a home studio, a tape measure around her neck and fabrics on the shelves behind",
        },
        {
          icon: "laptop",
          title: "Online or Service Business",
          text: "Online sales, bookings & service income",
          body: "Whether you sell online, take bookings or offer a service, every sale counts as business income, including payments through apps and online platforms. We reconcile your sales reports and payouts, include platform fees and costs, and check whether you need to register for GST/HST, which generally applies once your taxable sales pass $30,000 in a calendar quarter or over four consecutive quarters.",
          points: [
            "Sales and payouts reconciled",
            "Platform fees and costs included",
            "GST/HST registration checked",
          ],
          image: "/service-pages/business/online.jpg",
          imageAlt:
            "A smiling online seller in an apron taping a shipping box at his desk, with a laptop and phone stand",
        },
        {
          icon: "car",
          title: "Gig Worker with Business Income",
          text: "Delivery, rideshare & app-based work",
          body: "Driving, delivering or doing tasks through apps is self-employment income, even when it’s a side job. We report your earnings from every platform, claim eligible costs such as the business share of your vehicle and phone, and include the CPP on your self-employment earnings. Self-employed rideshare drivers must also register for GST/HST, even with low income, and we cover that too.",
          points: [
            "Income from every app reported",
            "Vehicle and phone costs reviewed",
            "Rideshare GST/HST covered",
          ],
          image: "/service-pages/business/gig.jpg",
          imageAlt:
            "A cheerful delivery courier with a yellow insulated backpack giving a thumbs-up and holding his phone",
        },
        {
          icon: "trendDown",
          title: "Behind on Business Tax Filings",
          text: "Missed years, catch-up filing",
          body: "Missed a year or more? You can still file your past business returns. We rebuild your income and expenses from bank statements, invoices and receipts, prepare each missing year and help you get back on track. Businesses generally need to keep records for at least six years, and we show you how to keep them organized from here on.",
          points: [
            "Past years rebuilt from your records",
            "Each missing return prepared",
            "A simple plan to stay current",
          ],
          image: "/service-pages/business/behind.jpg",
          imageAlt:
            "A smiling woman at a desk holding up a receipt beside a stack of receipts and labelled binders",
        },
      ],
      closing: "If you earn income outside a regular T4 job, this service is for you.",
    },
    needs: {
      title: "What You’ll Usually Need (We Help You Organize)",
      lead: "Most clients provide:",
      items: [
        "Business income summary or bank statements",
        "Expense receipts (rent, phone, supplies, internet, etc.)",
        "Vehicle & mileage details (if applicable)",
        "Home office information (if applicable)",
      ],
      noteTitle: "No bookkeeping?",
      noteText: "That’s okay — we help organize and rebuild records properly.",
    },
    heroArt: "business",
    motion: "business",
    // Owner request 2026-12-11: the income-types section was removed to avoid
    // repeating a checklist; the book graphic now sits beside What you’ll need.
    motionIn: "needs",
  },
  {
    slug: "corporate-tax-returns",
    nav: "Corporate tax",
    meta: {
      title:
        "Corporate Tax Services in Canada Toronto | Expert Tax Consultants | Wado Tax Services",
      description:
        "Corporate Tax Services in Canada Toronto. We help individuals with income tax returns, tax compliance, and fast, accurate filing. Contact our expert tax consultants today.",
    },
    hero: {
      title: "Corporate Tax Services",
      lead: "Accurate, affordable, and stress-free tax filing services designed for individuals across Canada.",
    },
    start: form("QRE6dq3HJkqLz4B_5VcjKHQsljECJcBLq8gJ9dap1g9UOUpEWk1HT0dMVVhTNjNMOFdRUzFHWVg1NC4u"),
    intro: {
      title: "Corporate Tax Filing, In Person or Online",
      tagline: "For Incorporated Businesses (CCPCs)",
      bullets: [
        "Incorporated businesses & startups",
        "No sign-up, no fluff",
        "WhatsApp & email updates",
        "Carefully prepared — fully CRA compliant",
      ],
    },
    fit: {
      title: "Is Corporate Tax Right for You?",
      lead: "This Service Is for You If You Are:",
      layout: "scroll",
      // Draft copy written from canada.ca (corporation income tax return,
      // type of corporation, instalment dates): needs client approval.
      cards: [
        {
          icon: "building",
          title: "Incorporated (CCPC)",
          text: "T2 return, schedules, small business deduction",
          body: "A Canadian-controlled private corporation files its own T2 return every year, separate from the owners’ personal returns. We prepare the T2 and its schedules from your financial records, review whether the small business deduction applies, and keep the filing deadline in view: six months after your year end, with any balance owing generally due two or three months after it.",
          points: [
            "T2 return and schedules prepared",
            "Small business deduction reviewed",
            "Filing and payment dates tracked",
          ],
          image: "/service-pages/corporate/ccpc.jpg",
          imageAlt:
            "A confident business owner in a navy blazer, arms crossed, standing in a bright office",
        },
        {
          icon: "rocket",
          title: "Startup or Growing Corporation",
          text: "First T2, first year end, growing books",
          body: "Your first corporate year sets the pattern for the ones that follow. We help you understand your year end and filing dates, organize the records your T2 will need, and plan for the balance owing as the business grows, so each year’s return builds cleanly on the last.",
          points: [
            "First-year filing dates explained",
            "Records organized for the T2",
            "Ready for the years ahead",
          ],
          image: "/service-pages/corporate/startup.jpg",
          imageAlt:
            "Two young co-founders in an office, one with arms crossed and one holding a laptop",
        },
        {
          icon: "folder",
          title: "Holding Company",
          text: "Investments, shares & inter-company records",
          body: "A holding company is still a corporation, so it has its own T2 to file each year, even when it mostly holds shares, investments or property. We prepare the return from its records, keep its activity separate from your operating company and your personal return, and make sure nothing between them is missed.",
          points: [
            "T2 prepared for the holding company",
            "Kept separate from the operating company",
            "Investment and share records organized",
          ],
          image: "/service-pages/corporate/holding.jpg",
          imageAlt:
            "A senior executive in a pinstripe suit seated at his desk with documents, a laptop and a city view",
        },
        {
          icon: "trendDown",
          title: "Corporation With No Income (Nil Return)",
          text: "Inactive year, no tax payable, still a T2",
          body: "Even when a corporation earned nothing in the year, it still has to file a T2: the CRA requires a return from every corporation, including inactive ones, even if there is no tax payable. We prepare and file the nil return so your corporation stays up to date.",
          points: [
            "Nil or inactive T2 filed",
            "Corporate filings kept up to date",
            "Simple and on time",
          ],
          image: "/service-pages/corporate/nil-return.jpg",
          imageAlt: "A smiling professional in a navy suit holding a file folder in a quiet office",
        },
        {
          icon: "hourglass",
          title: "Behind on Corporate Filings",
          text: "Missed T2s, multi-year catch-up",
          body: "If one or more corporate returns were never filed, it is better to deal with them sooner rather than later. We gather or rebuild the records for each missing year, prepare the outstanding T2s in order and help you respond to any CRA notices along the way.",
          points: [
            "Missing years identified",
            "Records rebuilt where needed",
            "Late T2s prepared in order",
          ],
          image: "/service-pages/corporate/behind.jpg",
          imageAlt:
            "A smiling woman in a navy blazer carrying binders and folders of records at her desk",
        },
        {
          icon: "question",
          title: "Unsure About Corporate Tax Rules",
          text: "Year ends, deadlines, what applies to you",
          body: "Corporate tax has its own dates, forms and rules, and they are not the same as your personal return. We explain what applies to your corporation in plain language: when your T2 is due, when any balance has to be paid and which records you need to keep, so you can make decisions with confidence.",
          points: [
            "Plain-language answers",
            "Your deadlines explained",
            "Record-keeping made clear",
          ],
          image: "/service-pages/corporate/unsure.jpg",
          imageAlt:
            "A thoughtful businessman at his desk reading a set of papers, hand on his chin",
        },
      ],
      closing: "If your business is incorporated, this service is for you.",
    },
    handle: {
      title: "What We Handle for Corporations",
      layout: "checklist",
      lead: "We prepare and file:",
      items: [
        "T2 Corporate Income Tax Return",
        "Required schedules (financial statements, tax schedules)",
        "Nil and inactive corporate returns",
        "Shareholder & director-related reporting",
        "Late and multi-year filings",
        "CRA notices & compliance letters",
      ],
      closing: "Not sure what applies? We’ll guide you.",
    },
    needs: {
      title: "What You’ll Usually Need (We Help You Organize)",
      lead: "Most corporations provide:",
      items: [
        "Articles of incorporation",
        "Financial statements or bookkeeping records",
        "Bank statements",
        "Shareholder & director information",
        "Payroll and GST/HST details (if applicable)",
      ],
      noteTitle: "Incomplete records?",
      noteText: "That’s okay — we help organize and rebuild them properly",
    },
    heroArt: "corporate-map",
    motion: "corporate",
    motionIn: "handle",
  },
  {
    slug: "bookkeeping-services",
    nav: "Bookkeeping",
    meta: {
      title:
        "Bookkeeping Tax Services in Canada Toronto | Expert Tax Consultants | Wado Tax Services",
      description:
        "Bookkeeping Tax Services in Canada Toronto. We help individuals with income tax returns, tax compliance, and fast, accurate filing. Contact our expert tax consultants today.",
    },
    hero: {
      title: "Bookkeeping Tax Services",
      lead: "Accurate, affordable, and stress-free tax filing services designed for individuals across Canada.",
    },
    start: form("QRE6dq3HJkqLz4B_5VcjKHQsljECJcBLq8gJ9dap1g9UOEk1WVVPVEM4MThYU1A5VEJQTVJWS0ZTMS4u"),
    intro: {
      title: "Bookkeeping & Reporting, In Person or Online",
      tagline: "Organized Records. Clear Numbers. Peace of Mind. (CCPCs)",
      bullets: [
        "Small businesses & self-employed",
        "No sign-up, no fluff",
        "Lyft",
        "WhatsApp & email updates",
        "Accurate, CRA-ready records",
      ],
    },
    fit: {
      title: "Is Bookkeeping Tax Right for You?",
      lead: "This Service Is for You If You Are:",
      layout: "scroll",
      // Draft copy written from canada.ca (keeping records, business
      // expenses, motor vehicle records): needs client approval.
      cards: [
        {
          icon: "chart",
          title: "Small Business Owner",
          text: "Sales, expenses & monthly summaries",
          body: "Businesses are required to keep records that are complete, reliable and supported by documents such as invoices, receipts and bank statements. We record your sales and expenses as they happen and give you clear summaries, so you always know where the business stands and your year-end filing starts from clean numbers.",
          points: [
            "Sales and expenses recorded",
            "Monthly or yearly summaries",
            "Books ready for tax time",
          ],
          image: "/service-pages/bookkeeping/small-business.jpg",
          imageAlt:
            "A smiling café owner in a navy blazer, arms crossed, standing at his counter beside a pastry case",
        },
        {
          icon: "user",
          title: "Self-Employed or Freelancer",
          text: "Invoices, receipts & business-only costs",
          body: "When you work for yourself, business and personal spending often share the same accounts. Only the business part of an expense can be claimed, so we separate the two, match invoices and receipts to your bank records and keep everything in the categories your return will need.",
          points: [
            "Business and personal costs separated",
            "Invoices and receipts matched",
            "Organized for Form T2125",
          ],
          image: "/service-pages/bookkeeping/self-employed.jpg",
          imageAlt:
            "A self-employed man at his desk checking a receipt against his laptop, with more receipts and a calculator",
        },
        {
          icon: "car",
          title: "Rideshare or Delivery Driver",
          text: "Platform income, vehicle costs & logbook",
          body: "Driving income usually arrives from one or more apps, and vehicle costs are only claimable for business use. The CRA’s best evidence of that is a logbook of business trips. We bring your platform summaries together, organize fuel, insurance and maintenance receipts, and help you keep the logbook in a form that supports your claim.",
          points: [
            "Income from each app combined",
            "Vehicle receipts organized",
            "Logbook set up properly",
          ],
          image: "/service-pages/bookkeeping/driver.jpg",
          imageAlt:
            "A smiling driver in a polo shirt leaning against his silver car on a tree-lined street",
        },
        {
          icon: "home",
          title: "Home-Based Business",
          text: "Home costs, utilities & business share",
          body: "Running a business from home means some household bills may relate to the business. We keep rent, utilities, internet and other home costs together with your business records, track the business-use share alongside your other expenses and keep the records that support it.",
          points: [
            "Home costs tracked separately",
            "Business-use share recorded",
            "Supporting records kept",
          ],
          image: "/service-pages/bookkeeping/home-based.jpg",
          imageAlt:
            "A smiling home baker at her table with cupcakes, a pastry box, a notebook, laptop and calculator",
        },
        {
          icon: "trendDown",
          title: "Behind on Record-Keeping",
          text: "Missing months, shoebox receipts, catch-up",
          body: "If receipts are in a drawer and months have gone unrecorded, you are not alone. We work from your bank and card statements, sort what you have, rebuild the missing months and bring your books up to date. Records generally need to be kept for six years, so we leave you with a system that holds them properly.",
          points: [
            "Missing months rebuilt",
            "Statements and receipts reconciled",
            "Six-year record keeping set up",
          ],
          image: "/service-pages/bookkeeping/behind.jpg",
          imageAlt:
            "A woman sorting through a cardboard box full of receipts at her desk, beside binders and a calculator",
        },
        {
          icon: "question",
          title: "Unsure About Income & Expenses",
          text: "What counts, what to keep, how to file",
          body: "Not sure which expenses count, what to keep or whether a scanned receipt is enough? We explain what applies to you in plain language. Paper receipts generally have to be kept unless they are imaged to the CRA’s standard, so we help you choose a simple way to keep them.",
          points: [
            "Plain-language answers",
            "What to keep, and for how long",
            "A simple system for receipts",
          ],
          image: "/service-pages/bookkeeping/unsure.jpg",
          imageAlt: "A puzzled man at his desk comparing two sheets of paper",
        },
      ],
      closing: "If you need clean, organized records, this service is for you.",
    },
    // New section (owner request 2026-12-11): four glass folders in a
    // carousel. Draft copy for the client to approve, from canada.ca record
    // keeping: records backed by source documents, kept six years.
    folders: {
      eyebrow: "Your records",
      title: "How We Organize Your Records",
      lead: "Every entry in your books is backed by a receipt, invoice or statement, filed where you can find it and kept for the six years the CRA generally requires.",
      items: [
        {
          label: "Income",
          meta: "What you earn",
          back: "navy",
          files: [
            { name: "Sales invoices", meta: "Each sale" },
            { name: "Platform summaries", meta: "Every app" },
            { name: "Deposits", meta: "From your bank" },
          ],
        },
        {
          label: "Expenses",
          meta: "What you spend",
          back: "yellow",
          files: [
            { name: "Receipts", meta: "Kept as proof" },
            { name: "Phone & internet", meta: "Business share" },
            { name: "Fuel & vehicle", meta: "With your logbook" },
          ],
        },
        {
          label: "Bank & cards",
          meta: "Every statement",
          back: "navy",
          files: [
            { name: "Bank statements", meta: "Monthly" },
            { name: "Card statements", meta: "Monthly" },
            { name: "Reconciliation", meta: "Matched line by line" },
          ],
        },
        {
          label: "Year-end",
          meta: "Ready for tax time",
          back: "yellow",
          files: [
            { name: "Monthly summaries", meta: "12 months" },
            { name: "Tax-filing reports", meta: "For your return" },
            { name: "Records archive", meta: "Kept 6 years" },
          ],
        },
      ],
    },
    handle: {
      title: "What We Handle for Bookkeeping",
      layout: "checklist",
      lead: "We take care of your books so you can focus on your work:",
      items: [
        "Income and expense tracking",
        "Receipt organization",
        "Bank and credit card reconciliation",
        "Monthly or yearly summaries",
        "Reports for tax filing",
        "CRA-ready bookkeeping",
      ],
      closing: "Your records stay organized and audit-ready.",
    },
    needs: {
      title: "What You’ll Usually Need (We Help You Organize)",
      lead: "Most clients provide:",
      items: [
        "Bank statements",
        "Expense receipts",
        "Sales records",
        "Platform summaries (if applicable)",
      ],
      noteTitle: "Messy or incomplete records?",
      noteText: "That’s common — we help clean and organize everything properly.",
    },
    heroArt: "bookkeeping-binders",
    motion: "bookkeeping",
    motionIn: "handle",
  },
  {
    slug: "drivetax-services",
    nav: "DriveTax",
    meta: {
      title:
        "Drive Tax — Uber & Delivery Tax Filing in Canada Toronto | Expert Tax Consultants | Wado Tax Services",
      description:
        "Drive Tax — Uber & Delivery Tax Filing  in Canada Toronto. We help individuals with income tax returns, tax compliance, and fast, accurate filing. Contact our expert tax consultants today.",
    },
    hero: {
      title: "DRIVETAX™",
      lead: "We provide a convenient way to keep all tax records in one place and ensure accurate and timely tax submission.",
    },
    start: `https://forms.office.com/pages/responsepage.aspx?id=QRE6dq3HJkqLz4B_5VcjKHQsljECJcBLq8gJ9dap1g9UQjhGMlVXR1IwT1lGUzZDVUZBQ0VGRldGVi4u&embed=true%22&route=shorturl`,
    intro: {
      title: "DriveTax™: Uber & Delivery Tax Filing",
      tagline: "Specialists in Rideshare & Delivery Taxes",
      bullets: [
        "Built specifically for drivers",
        "No sign-up, no fluff",
        "WhatsApp & email updates",
        "Mileage & vehicle deductions done properly",
      ],
    },
    fit: {
      title: "Is DriveTax Right for You?",
      lead: "This Service Is for You If You Drive For:",
      layout: "scroll",
      // Draft copy written from canada.ca (T4002, GST/HST registration,
      // motor vehicle expenses and records): needs client approval.
      cards: [
        {
          icon: "car",
          title: "Uber, Lyft or Hopp",
          text: "Rideshare income, GST/HST & vehicle costs",
          body: "Rideshare driving is self-employment, so your fares are business income on your personal return. Unlike most small businesses, rideshare drivers must register for GST/HST even with low income. We report your platform income, handle the GST/HST side and claim the business share of your vehicle costs.",
          points: [
            "Rideshare income reported",
            "GST/HST registration and filing",
            "Business share of vehicle costs",
          ],
          image: "/service-pages/drivetax/rideshare.jpg",
          imageAlt: "A smiling rideshare driver in a light blue shirt at the wheel of his car",
        },
        {
          icon: "food",
          title: "Uber Eats, DoorDash, Skip, Instacart",
          text: "Delivery income, fuel & phone costs",
          body: "Food and grocery delivery is business income too. We report what each app paid you, claim the business part of fuel, insurance, maintenance and your phone, and check whether you need to register for GST/HST based on your situation.",
          points: [
            "Delivery income from each app",
            "Fuel, insurance and phone reviewed",
            "GST/HST needs checked",
          ],
          image: "/service-pages/drivetax/food-delivery.jpg",
          imageAlt:
            "A smiling food delivery driver in a cap and jacket holding an insulated delivery bag beside her car",
        },
        {
          icon: "package",
          title: "Amazon Flex or other delivery platforms",
          text: "Parcel routes, kilometres & receipts",
          body: "Parcel delivery puts real kilometres on your vehicle. Only the business-use portion of vehicle costs can be claimed, and the CRA’s best evidence of it is a logbook of business trips with dates, destinations and distances. We work out that portion and claim the expenses it supports.",
          points: [
            "Business kilometres worked out",
            "Vehicle expenses claimed correctly",
            "Capital cost allowance where it applies",
          ],
          image: "/service-pages/drivetax/parcel-delivery.jpg",
          imageAlt: "A smiling parcel courier in a cap carrying two boxes from his van",
        },
        {
          icon: "phone",
          title: "Multiple apps at the same time",
          text: "Several platforms, one clear return",
          body: "Many drivers switch between apps in the same day. We bring the annual summaries from every platform together, so all of your income and expenses are reported once, correctly, and nothing is counted twice or left out.",
          points: ["Every platform summary combined", "No double counting", "One clear return"],
          image: "/service-pages/drivetax/multiple-apps.jpg",
          imageAlt:
            "A driver in his car holding a phone with a map app, with another phone mounted on the dashboard",
        },
        {
          icon: "trendDown",
          title: "Drivers behind on tax filings",
          text: "Missed years, missing logs, catch-up",
          body: "If you have driven for a few years without filing, we can help you catch up. We collect your platform summaries, rebuild a reasonable record of your driving from the information you have and prepare each missing year in order, including any GST/HST returns.",
          points: [
            "Missing years identified",
            "Driving records rebuilt",
            "Income tax and GST/HST caught up",
          ],
          image: "/service-pages/drivetax/behind.jpg",
          imageAlt:
            "A thoughtful driver writing in a notebook propped on the steering wheel of his parked car",
        },
      ],
      closing: "If you earn income from driving or delivery, this service is for you.",
    },
    handle: {
      title: "What We Handle for Drivers",
      layout: "checklist",
      lead: "We handle everything related to driver taxes, including:",
      items: [
        "Platform income reporting",
        "Mileage vs actual expense analysis",
        "Vehicle expenses (fuel, insurance, repairs, lease)",
        "Phone & data expenses (business portion)",
        "GST/HST registration & filing (if required)",
        "CRA audit support for drivers",
      ],
      closing: "Driver taxes are different, and we treat them that way.",
    },
    needs: {
      title: "What You’ll Usually Need (We Help Rebuild Records)",
      lead: "Most drivers provide:",
      items: [
        "Annual summaries from each platform",
        "Vehicle bill of sale",
        "Mileage or driving estimates",
        "Vehicle expense receipts",
        "Phone bills",
      ],
      noteTitle: "Missing logs or receipts?",
      noteText: "That’s common — we help rebuild records properly and safely.",
    },
    // Hero (owner request 2026-12-11): odometer photo sent to WadoTax.
    heroArt: "drive-phone",
    motion: "drive",
    motionIn: "handle",
  },
  {
    slug: "cra-support",
    nav: "CRA support",
    meta: {
      title:
        "CRA Support & Audit Assistance in Canada Toronto | Expert Tax Consultants | Wado Tax Services",
      description:
        "CRA Support & Audit Assistance Filing  in Canada Toronto. We help individuals with income tax returns, tax compliance, and fast, accurate filing. Contact our expert tax consultants today.",
    },
    hero: {
      title: "CRA SUPPORT & AUDIT ASSISTANCE",
      lead: "Wado Tax provides expert guidance and representation to help individuals and businesses navigate Canada Revenue Agency (CRA) inquiries, reviews, and audits with confidence.",
    },
    start: form(
      "QRE6dq3HJkqLz4B_5VcjKHQsljECJcBLq8gJ9dap1g9UMVMxOU41MzkwQVRVRTdISFlHOEtNS05JNi4u",
      "&embed=true%22l",
    ),
    intro: {
      title: "CRA Support & Audit Assistance, In Person or Online",
      tagline: "Clear Guidance. Proper Responses. Peace of Mind.",
      placement: "after-fit",
      bullets: [
        "CRA letters, reviews & audits",
        "No sign-up, no fluff",
        "WhatsApp & email updates",
        "Handled carefully and correctly",
      ],
      note: "Most clients choose remote CRA support — fast and stress-free.",
    },
    fit: {
      title: "Is CRA Support & Audit Assistance Right for You?",
      lead: "This Service Is for You If You:",
      layout: "scroll",
      // Draft copy written from canada.ca (review of your tax return, types
      // of reviews, responding to us, Form AUT-01): needs client approval.
      // Objection deadlines and audit procedures were not confirmed, so the
      // copy does not state them.
      cards: [
        {
          icon: "mail",
          title: "Received a CRA Letter or Notice",
          text: "Understand what it says and what it asks",
          body: "A letter from the CRA can be worrying, but most simply ask for information or explain a change. We read it with you, explain in plain language what the CRA is asking for and by when, and plan the right next step before anything is sent.",
          points: [
            "The letter explained clearly",
            "Deadline and request identified",
            "A plan before you reply",
          ],
          image: "/service-pages/cra/letter.jpg",
          imageAlt: "A woman at her kitchen table opening an envelope with a serious expression",
        },
        {
          icon: "search",
          title: "Are Under CRA Review or Audit",
          text: "Reviews, verification & audits",
          body: "The CRA reviews many returns, often after the notice of assessment, to confirm that claims are supported. Being selected for a review does not mean you are being audited. Whichever it is, we help you understand what is being checked and prepare a complete, organized response.",
          points: [
            "Review or audit explained",
            "What the CRA is checking identified",
            "Response prepared with you",
          ],
          image: "/service-pages/cra/review.jpg",
          imageAlt: "A man reading a letter closely at his desk",
        },
        {
          icon: "receipt",
          title: "Need Help Responding to CRA Requests",
          text: "Receipts, statements & explanations",
          body: "During a review, the CRA may ask for receipts or other documents such as bank statements or cancelled cheques to support a claim. We gather what applies, organize it the way the letter asks and, where a document is unavailable, help you include a clear written explanation, all within the time frame in the letter.",
          points: [
            "Requested documents gathered",
            "Organized as the letter asks",
            "Sent within the time frame",
          ],
          image: "/service-pages/cra/documents.jpg",
          imageAlt: "A man at his desk photographing a document with his phone, beside a laptop",
        },
        {
          icon: "trendDown",
          title: "Received a Reassessment",
          text: "A change to your return, explained",
          body: "If the CRA has changed your return, it is important to understand exactly what changed and why. We compare the reassessment with your original return and your records, explain the difference and, if something was missed, help you send the information the CRA needs to look at it again.",
          points: [
            "Changes compared line by line",
            "The reason explained",
            "Next steps planned with you",
          ],
          image: "/service-pages/cra/reassessment.jpg",
          imageAlt: "A concerned man on a phone call while reading a letter",
        },
        {
          icon: "hourglass",
          title: "Have Unfiled or Late Returns",
          text: "Missed years, catch-up filing",
          body: "Unfiled returns tend to come up when the CRA gets in touch. We work out which years are missing, gather or rebuild the records for each, and prepare the outstanding returns in order, so you can deal with the CRA from an up-to-date position.",
          points: [
            "Missing years identified",
            "Records gathered or rebuilt",
            "Late returns prepared in order",
          ],
          image: "/service-pages/cra/unfiled.jpg",
          imageAlt: "A woman at her desk going through binders labelled 2020, 2021 and 2022",
        },
        {
          icon: "question",
          title: "Are Unsure How to Deal With CRA",
          text: "Guidance, and a representative if you want one",
          body: "You do not have to deal with the CRA alone. You can authorize a representative to act on your behalf through My Account or Form AUT-01. We explain your options, help you understand each step and keep you informed throughout.",
          points: [
            "Your options explained",
            "Representative authorization if you choose",
            "Updates at every step",
          ],
          image: "/service-pages/cra/guidance.jpg",
          imageAlt: "An advisor going through papers with a client at a desk",
        },
      ],
      closing: "If CRA contacted you, this service is for you.",
    },
    // The "What We Help With (CRA & Audits)" list section is removed (owner
    // request 2026-12-11); the fit story above covers the same six matters.
    needs: {
      title: "What You’ll Usually Need (We Guide You)",
      lead: "Most clients provide:",
      items: [
        "CRA letters or audit notices",
        "Supporting documents requested by CRA",
        "Previous tax returns (if available)",
        "CRA account access (optional)",
      ],
      noteTitle: "Not sure what CRA is asking for?",
      noteText: "That’s common — we explain everything clearly before responding.",
    },
    heroArt: "cra-correspondence",
    motion: "cra",
    motionIn: "intro",
  },
  {
    slug: "gst-hst-service",
    nav: "GST / HST",
    meta: {
      title:
        "GST / HST Filing & Support in Canada Toronto | Expert Tax Consultants | Wado Tax Services",
      description:
        "GST / HST  Filing & Support services in Canada Toronto. We help individuals with income tax returns, tax compliance, and fast, accurate filing. Contact our expert tax consultants today.",
    },
    hero: {
      title: "GST / HST FILING & SUPPORT",
      lead: "Accurate, affordable, and stress-free tax filing services designed for individuals across Canada.",
    },
    start: form(
      "QRE6dq3HJkqLz4B_5VcjKHQsljECJcBLq8gJ9dap1g9UNEJOREhJTU8wRkVITUEzMlJBMzhIUlg5VC4u",
      "",
    ),
    intro: {
      title: "GST / HST Filing, In Person or Online",
      tagline: "Accurate. Compliant. No Surprises.",
      bullets: [
        "Businesses & self-employed",
        "No sign-up, no fluff",
        "WhatsApp & email updates",
        "Filed correctly to avoid penalties",
      ],
    },
    fit: {
      title: "Is GST / HST Service Right for You?",
      lead: "This Service Is for You If You Are:",
      layout: "scroll",
      // Draft copy written from canada.ca (GST/HST registration, reporting
      // periods and deadlines, quick method, input tax credits): needs
      // client approval.
      cards: [
        {
          icon: "receipt",
          title: "Registered for GST/HST",
          text: "Monthly, quarterly or annual returns",
          body: "Once you are registered, you file a return for every reporting period: monthly, quarterly or annual, depending on your sales. A return is required even when you had no sales or no tax to remit. We calculate the GST/HST you collected and the credits you can claim, and file each return on time.",
          points: [
            "Returns for every reporting period",
            "Nil returns filed too",
            "Deadlines tracked for you",
          ],
          image: "/service-pages/gst/registered.jpg",
          imageAlt: "A smiling shop owner in a brown apron at her till in a grocery store",
        },
        {
          icon: "briefcase",
          title: "Self-Employed or Small Business Owner",
          text: "The $30,000 threshold and your filing dates",
          body: "Most businesses must register once their taxable sales go over $30,000 in four consecutive calendar quarters. If you are a sole proprietor with a December 31 year end and file annually, your return is due June 15 and any payment by April 30. We check whether you need to register and keep your filings on schedule.",
          points: [
            "Registration need checked",
            "Sales tracked against the threshold",
            "Annual filing dates kept",
          ],
          image: "/service-pages/gst/small-business.jpg",
          imageAlt: "A smiling barber in an apron, arms crossed, standing in his barbershop",
        },
        {
          icon: "car",
          title: "Rideshare or Delivery Driver",
          text: "Registration rules for drivers",
          body: "Self-employed taxi and commercial rideshare drivers must register for GST/HST even if they earn less than $30,000. For delivery work, we check whether you need to register based on your situation. Once registered, we file your returns and claim the credits your vehicle and phone costs support.",
          points: [
            "Rideshare registration handled",
            "Delivery situations checked",
            "Returns filed and credits claimed",
          ],
          // Shared with the DriveTax page.
          image: "/service-pages/drivetax/rideshare.jpg",
          imageAlt: "A smiling rideshare driver in a light blue shirt at the wheel of his car",
        },
        {
          icon: "chart",
          title: "Using the Quick Method",
          text: "A simpler calculation, if you qualify",
          body: "The Quick Method lets eligible businesses with taxable sales of no more than $400,000 (including GST/HST) over four consecutive fiscal quarters calculate the GST/HST to remit as a percentage of their sales. In return, you generally cannot claim input tax credits on operating expenses. We check whether it fits your business, help you elect it with Form GST74 and apply the right rate.",
          points: [
            "Eligibility checked",
            "Election with Form GST74",
            "Correct remittance rate applied",
          ],
          image: "/service-pages/gst/quick-method.jpg",
          imageAlt: "A smiling boutique owner in an apron at the counter beside a payment terminal",
        },
        {
          icon: "trendDown",
          title: "Behind on GST/HST Filings",
          text: "Missed periods, catch-up returns",
          body: "The CRA can charge penalties and interest on returns and amounts not received by the due date, so missed periods are worth dealing with promptly. We identify every outstanding period, rebuild the sales and expense figures for each and file the returns in order, claiming the input tax credits your records support.",
          points: [
            "Missed periods identified",
            "Figures rebuilt for each period",
            "Late returns filed in order",
          ],
          image: "/service-pages/gst/behind.jpg",
          imageAlt: "A woman sorting through a box of receipts at her table",
        },
        {
          icon: "question",
          title: "Unsure About GST/HST Rules",
          text: "Input tax credits, records & deadlines",
          body: "GST/HST has its own rules for what to charge, which credits you can claim and what proof you need. Input tax credits need supporting documents before they are claimed, and most businesses have up to four years to claim them. We explain what applies to you in plain language.",
          points: [
            "Plain-language answers",
            "Input tax credits explained",
            "Records you need to keep",
          ],
          image: "/service-pages/gst/unsure.jpg",
          imageAlt: "A man at his desk comparing receipts spread out beside his laptop",
        },
      ],
      closing: "If you collect GST or HST, this service is for you.",
    },
    handle: {
      title: "What We Handle for GST / HST",
      // Light checklist like the other pages (owner request 2026-12-11).
      layout: "checklist",
      lead: "We handle all GST/HST-related work, including:",
      items: [
        "GST/HST registration",
        "Monthly, quarterly, or annual returns",
        "Quick Method calculations",
        "Input Tax Credit (ITC) review",
        "Late, amended, and nil returns",
        "CRA GST/HST notices and follow-ups",
      ],
      closing: "GST/HST rules are strict. We file them properly.",
    },
    needs: {
      title: "What You’ll Usually Need (We Help You Organize)",
      lead: "Most clients provide:",
      items: [
        "Sales records",
        "Expense receipts",
        "GST/HST collected summary",
        "CRA account access (optional)",
      ],
      noteTitle: "Missing information?",
      noteText: "We’ll guide you and help organize everything correctly.",
    },
    heroArt: "gst-machine",
    // No motion graphic in the CTA (owner request 2026-12-11).
  },
];

export const SERVICE_CTA = { book: BOOK, bookLabel: BOOK_LABEL, startLabel: START_LABEL };

export const servicePage = (slug) => SERVICE_PAGES.find((p) => p.slug === slug);
