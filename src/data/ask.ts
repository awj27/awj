// The questions answered on /ask/. Every quote is Andy's own words, taken word for word from the transcript of the
// film beside it: capitals, closing full stops, curly apostrophes and British spelling are the only changes. To change one, take a line
// from a transcript; never paraphrase inside quotation marks. Only films where Andy is confirmed as the speaker.

export type Group = 'deal' | 'lead' | 'self';
export interface Answer {
  id: string;
  group: Group;
  q: string;
  line: string;
  steps: { do: string; quote: string }[];
  /** YouTube ids, the film with the opening line first. */
  videos: string[];
  /** Other words people use when they ask this, for the search box only. */
  also: string;
  more?: [string, string];
}

export const groups: [Group, string][] = [
  ['deal', 'Working a deal'],
  ['lead', 'Leading a team'],
  ['self', 'Looking after yourself'],
];

export const films: Record<string, string> = {
  "Do6_Cayt0TY": "Why \"We Lost On Price\" Is A Myth",
  "jn7yuCK_5kg": "I Lost A Deal I Should Have Won. Here’s The Real Reason.",
  "pimyaAI24sU": "Asking Andy: Why ‘We Lost on Price’ Is Rarely True",
  "md1tdUM_hkU": "Sales Hack: The 4 Things Every Compelling Event Needs",
  "g9bcLnL6qnU": "When Should You Engage The Economic Buyer?",
  "MiWZCr9YDe8": "You’re Engaging Your Economic Buyer Too Late.",
  "ErrJ6VUBB80": "Ask AW: How to Turn a Contact Into a Champion",
  "CQ775FRUyg4": "Your Champion Has Moved On? Don’t Panic: Here’s Your Next Move",
  "Mle_5dpRfAU": "Why Single-Threaded Deals Always Die",
  "wOS2AFm8dhI": "Customers Won’t Share Metrics? Do This",
  "CDNixoL-0QE": "Preparing For A First Sales Meeting With MEDDPICC",
  "bBj6QX8fwTI": "It blows my mind how many people still do this...",
  "2s6KwOju-5g": "Nobody Regrets Qualifying Out",
  "2FqR1NqY_cU": "The Real Reason Salespeople Don’t Qualify Out",
  "2R7vC0B7dr4": "Ask AW: The Three Whys for Applying MEDDICC to Live Deals",
  "RTaRcwAQ43M": "How Do You Run A Better Sales Forecast Review?",
  "A4kYnfqjr2s": "Why Most Forecast Calls Don’t Work (And How To Fix It)",
  "VoD-DOts1SU": "How Do I Build More Trust As A Sales Leader?",
  "dS_m-kDEYw4": "The Best Salespeople Get Punished By Promotion",
  "vHRAqxvlEU0": "What Do Sales Leaders Coach Instead Of Revenue?",
  "8r_rTKxvpHw": "Feedback Is Like Milk. It’s Best When It’s Fresh",
  "RroaFi54-Yc": "How Do Founders And Sales Leaders Give Better Feedback?",
  "rnW-sJ_PFHg": "How Do You Balance Running A Business With Family?",
  "Roo_kUXOrJM": "I Got Put On a PIP: What Should I Do?",
  "rjVpX-nZl7Q": "How I Deal With Imposter Syndrome",
  "DYkf5q5A1UA": "Why Imposter Syndrome is Actually a Good Thing",
  "ZIk0IxYanCs": "Should Account Executives Use AI?"
};

export const askAnswers: Answer[] = [
  {
    "id": "too-expensive",
    "group": "deal",
    "q": "They say we’re too expensive. What do I do?",
    "line": "It’s always a question of value, not necessarily a price.",
    "steps": [
      {
        "do": "Check whether you were different",
        "quote": "The real reason I didn’t proactively influence the Decision Criteria. I wasn’t differentiated, and it still bugs me to this day."
      },
      {
        "do": "Go and find more value",
        "quote": "If you can find more value by good discovery, speaking to more people in the business, finding more pain basically and quantifying the value that you can create by solving that pain, then budget isn’t a thing."
      },
      {
        "do": "Show the cost of doing nothing",
        "quote": "We have to focus on the cost of inaction just as much as the ROI."
      }
    ],
    "videos": [
      "Do6_Cayt0TY",
      "jn7yuCK_5kg",
      "pimyaAI24sU"
    ],
    "also": "price pricing budget cost cheaper discount competitor lost"
  },
  {
    "id": "stalled-deal",
    "group": "deal",
    "q": "My deal has stalled. How do I create urgency?",
    "line": "If you don’t have a compelling event on your deal, you’re an order taker, not a professional salesperson.",
    "steps": [
      {
        "do": "Find the compelling event",
        "quote": "A compelling event has to be something that’s going to hit your customer economically and be big enough that they have to act by a specific date."
      },
      {
        "do": "If there isn’t one, quantify the pain",
        "quote": "If they don’t have one, it’s your job to find one by quantifying pain big enough to create the urgency that with every week that passes without your solution, they can see it’s costing them enough to make change compelling."
      },
      {
        "do": "Make standing still the risky choice",
        "quote": "If we can present the case that doing nothing is the most risky thing of all, then that’s how you get the customers to take action."
      }
    ],
    "videos": [
      "md1tdUM_hkU",
      "pimyaAI24sU"
    ],
    "also": "stuck slipping slipped quiet dark ghosted replying respond urgency compelling event inertia",
    "more": [
      "Compelling event",
      "/glossary/compelling-event/"
    ]
  },
  {
    "id": "economic-buyer",
    "group": "deal",
    "q": "How do I get to the Economic Buyer?",
    "line": "We’re big big advocates of this idea of engaging sometimes before you even had a first meeting.",
    "steps": [
      {
        "do": "Start before you need them",
        "quote": "If you’ve got an opportunity that you’re excited enough about to be thinking at the early stages, who’s the Economic Buyer? How can we get early engagement with them? Go looking for that person."
      },
      {
        "do": "Don’t do it alone",
        "quote": "You want to almost align seniority. So if your manager is a director of something and the Economic Buyer is a CXO, then look in your business. Is there someone in your business who’s willing to make that connection?"
      },
      {
        "do": "Open the line without an ask",
        "quote": "I don’t have any ask right now but I wanted to just open up the line of communication."
      }
    ],
    "videos": [
      "g9bcLnL6qnU",
      "MiWZCr9YDe8",
      "pimyaAI24sU"
    ],
    "also": "eb cfo ceo exec executive decisionmaker sponsor",
    "more": [
      "Economic Buyer",
      "/glossary/economic-buyer/"
    ]
  },
  {
    "id": "real-champion",
    "group": "deal",
    "q": "How do I know if I have a real Champion?",
    "line": "The Champion has three traits. They have power and influence, they’re selling internally for you and have a vested interest in your success.",
    "steps": [
      {
        "do": "Test power and influence first",
        "quote": "So we want to quickly identify in any situation whether the person we’re working with has power and influence."
      },
      {
        "do": "Find what they win when you win",
        "quote": "So it’s really for me always about finding the vested interest that they have."
      },
      {
        "do": "Then look for them selling for you",
        "quote": "They’re not gonna sell internally for us unless they have a vested interest."
      }
    ],
    "videos": [
      "ErrJ6VUBB80"
    ],
    "also": "coach contact sponsor influence",
    "more": [
      "The Champion Test",
      "/frameworks/champion-test/"
    ]
  },
  {
    "id": "champion-leaving",
    "group": "deal",
    "q": "My Champion is leaving. Now what?",
    "line": "In the absence of your Champion now you can actually have a great reason to engage the Economic Buyer.",
    "steps": [
      {
        "do": "Plan the handover with them before they go",
        "quote": "You should be working with your Champion to find out the path to continue the relationship. So you will need to understand who is their replacement, are they on board yet, are they going to look for them, is there somebody getting promoted in the meantime, who’s picking up their work?"
      },
      {
        "do": "Bring the Economic Buyer something useful",
        "quote": "I would love to, if I can, introduce you to some people if you haven’t already found somebody."
      },
      {
        "do": "Don’t be single-threaded next time",
        "quote": "If you’re single threaded, you’re not selling. You’re order taking."
      }
    ],
    "videos": [
      "CQ775FRUyg4",
      "Mle_5dpRfAU"
    ],
    "also": "left replaced quit new contact",
    "more": [
      "Champion",
      "/glossary/champion/"
    ]
  },
  {
    "id": "customer-wont-share-metrics",
    "group": "deal",
    "q": "The customer won’t share their metrics",
    "line": "Leading with a point of view is so important.",
    "steps": [
      {
        "do": "Understand why they hold back",
        "quote": "They think that it’s data they can’t or shouldn’t share."
      },
      {
        "do": "Bring benchmarks from their peers",
        "quote": "Turning up to that meeting, being able to show benchmarks from their peers, from their industry to make that customer realize that you are a person that organizations typically do share those insights with."
      }
    ],
    "videos": [
      "wOS2AFm8dhI"
    ],
    "also": "metrics roi numbers data business case",
    "more": [
      "Metrics",
      "/glossary/metrics/"
    ]
  },
  {
    "id": "first-meeting",
    "group": "deal",
    "q": "How do I prepare for a first meeting?",
    "line": "You go in with a hypothesis.",
    "steps": [
      {
        "do": "Don’t turn up without a point of view",
        "quote": "Blows my mind how many people still turn up to a first meeting without a point of view. Put zero thought into what pain might this customer be facing."
      },
      {
        "do": "Use customers like them",
        "quote": "We can look at other organizations that are in the same industry that we’ve worked with."
      },
      {
        "do": "Don’t worry about being wrong",
        "quote": "It might be wrong, but the worst thing about having a wrong hypothesis is you get proven that it’s wrong, so you can correct it and come out with a correct view of what’s going on."
      }
    ],
    "videos": [
      "CDNixoL-0QE",
      "bBj6QX8fwTI"
    ],
    "also": "discovery call demo prepare preparation research hypothesis",
    "more": [
      "Discovery",
      "/glossary/discovery/"
    ]
  },
  {
    "id": "qualify-out",
    "group": "deal",
    "q": "When should I qualify out?",
    "line": "Nobody regrets qualifying out.",
    "steps": [
      {
        "do": "Know what it is",
        "quote": "Qualifying out is just the point where you’ve come to the realization via good qualification that there isn’t an opportunity here for you."
      },
      {
        "do": "See what you get back",
        "quote": "You’re retrieving your time, your focus, your sanity. Every dead deal you cling to is borrowing those things from a deal that actually deserves them."
      }
    ],
    "videos": [
      "2s6KwOju-5g",
      "2FqR1NqY_cU"
    ],
    "also": "disqualify walk away pipeline dead",
    "more": [
      "Qualifying out",
      "/frameworks/qualifying-out/"
    ]
  },
  {
    "id": "deal-review",
    "group": "lead",
    "q": "How do I run a better deal review?",
    "line": "Trust is the most important thing you have to have in your sales team to make any kind of deal review or anything around MEDDICC work.",
    "steps": [
      {
        "do": "Reward the gap, don’t punish it",
        "quote": "When they find gaps, when they come to you and say, I’ve got this great opportunity but this person I’m working with, I just don’t think they’re a Champion, you need to say, great work."
      },
      {
        "do": "Listen for opinions",
        "quote": "If a salesperson talks about their opinion instead of the customer’s, red flag."
      },
      {
        "do": "Look forward",
        "quote": "So stop replaying what has already happened and start owning what happens next."
      }
    ],
    "videos": [
      "2R7vC0B7dr4",
      "RTaRcwAQ43M",
      "A4kYnfqjr2s"
    ],
    "also": "forecast pipeline inspect coaching one-to-one",
    "more": [
      "Deal inspection",
      "/frameworks/deal-inspection/"
    ]
  },
  {
    "id": "new-sales-manager",
    "group": "lead",
    "q": "I’ve just become a sales manager. Where do I start?",
    "line": "The most important thing in leadership is trust.",
    "steps": [
      {
        "do": "Know that it’s a different job",
        "quote": "Selling and leading are two different sports."
      },
      {
        "do": "Earn the truth",
        "quote": "A sales team that doesn’t trust its leader will never share the truth about what they’re working on."
      },
      {
        "do": "Coach what can still change",
        "quote": "Pick three leading indicators you can actually influence this week."
      }
    ],
    "videos": [
      "VoD-DOts1SU",
      "dS_m-kDEYw4",
      "vHRAqxvlEU0"
    ],
    "also": "promoted leader leadership first time team",
    "more": [
      "Sales leadership",
      "/sales-leadership/"
    ]
  },
  {
    "id": "difficult-feedback",
    "group": "lead",
    "q": "How do I give difficult feedback?",
    "line": "Feedback is like milk. It’s best fresh. It only gets worse with time.",
    "steps": [
      {
        "do": "Don’t wait for the perfect moment",
        "quote": "Every time I delayed giving feedback, waiting for the stars to align, I wasn’t being kind. I was letting it curdle."
      },
      {
        "do": "Pick the right setting",
        "quote": "Don’t catch the person off guard. Don’t sort of put a meeting in their calendar called feedback or anything like that."
      },
      {
        "do": "Give it a structure",
        "quote": "SBIN is situation, behaviour, impact, next steps."
      }
    ],
    "videos": [
      "8r_rTKxvpHw",
      "RroaFi54-Yc",
      "rnW-sJ_PFHg"
    ],
    "also": "underperforming underperformer tell rep conversation sbin"
  },
  {
    "id": "on-a-pip",
    "group": "self",
    "q": "I’m on a PIP. Should I quit?",
    "line": "You can either give up, let them win, and that kind of signals that they were right by the way, or you can knuckle down and prove them wrong.",
    "steps": [
      {
        "do": "First, decide if it’s achievable",
        "quote": "Step one is to figure out if the PIP itself is achievable. If it’s unrealistic, my advice is to not accept it."
      },
      {
        "do": "Don’t work it alone",
        "quote": "You make them stakeholders in the process and stakeholders in your success."
      },
      {
        "do": "I have been there",
        "quote": "Now, I have passed a PIP. So, I’m speaking from personal experience and yeah, for sure, I really struggled."
      }
    ],
    "videos": [
      "Roo_kUXOrJM"
    ],
    "also": "performance fired plan underperforming"
  },
  {
    "id": "imposter-syndrome",
    "group": "self",
    "q": "How do I deal with imposter syndrome?",
    "line": "You don’t get imposter syndrome unless you’re doing something new, an area of growth.",
    "steps": [
      {
        "do": "Treat it as a signal",
        "quote": "People think that imposter syndrome is a defect. They think that it means that they’re broken. It’s not. It’s a sensor."
      },
      {
        "do": "Use it, don’t cure it",
        "quote": "So stop trying to cure it. Stop trying to be kind to it. Use it. It’s an indicator that you are pushing your limits."
      }
    ],
    "videos": [
      "rjVpX-nZl7Q",
      "DYkf5q5A1UA"
    ],
    "also": "fraud nervous confidence anxious doubt belong",
    "more": [
      "Imposter syndrome",
      "/imposter-syndrome/"
    ]
  },
  {
    "id": "ai-in-sales",
    "group": "self",
    "q": "How should I use AI as a salesperson?",
    "line": "You have to use AI to make yourself better.",
    "steps": [
      {
        "do": "Don’t use it as a shortcut",
        "quote": "You can’t just use AI as a salesperson to do the things that you used to do so you don’t have to do them anymore."
      },
      {
        "do": "Remember buyers can tell",
        "quote": "Because of AI, I’m so quick to just go, that’s AI, not even going to bother reading past the first line."
      }
    ],
    "videos": [
      "ZIk0IxYanCs",
      "pimyaAI24sU"
    ],
    "also": "chatgpt claude gpt automation email cold"
  }
];
