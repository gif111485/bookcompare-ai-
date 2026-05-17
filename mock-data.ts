import { Book } from '@/types/book';
import { Idea } from '@/types/idea';
import { GraphEdge } from '@/types/graph';
export const books: Book[] = [
  {
    "id": "b1",
    "title": "Atomic Habits",
    "author": "James Clear",
    "cover_url": "https://placehold.co/400x560?text=Atomic+Habits",
    "category": "psychology",
    "summary_text": "Atomic Habits pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze psychology.",
    "key_takeaways": [
      "Kluczowa idea 1 z Atomic Habits",
      "Kluczowa idea 2 z Atomic Habits",
      "Kluczowa idea 3 z Atomic Habits",
      "Kluczowa idea 4 z Atomic Habits",
      "Kluczowa idea 5 z Atomic Habits"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b2",
    "title": "Deep Work",
    "author": "Cal Newport",
    "cover_url": "https://placehold.co/400x560?text=Deep+Work",
    "category": "productivity",
    "summary_text": "Deep Work pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze productivity.",
    "key_takeaways": [
      "Kluczowa idea 1 z Deep Work",
      "Kluczowa idea 2 z Deep Work",
      "Kluczowa idea 3 z Deep Work",
      "Kluczowa idea 4 z Deep Work",
      "Kluczowa idea 5 z Deep Work"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b3",
    "title": "The Lean Startup",
    "author": "Eric Ries",
    "cover_url": "https://placehold.co/400x560?text=The+Lean+Startup",
    "category": "business",
    "summary_text": "The Lean Startup pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze business.",
    "key_takeaways": [
      "Kluczowa idea 1 z The Lean Startup",
      "Kluczowa idea 2 z The Lean Startup",
      "Kluczowa idea 3 z The Lean Startup",
      "Kluczowa idea 4 z The Lean Startup",
      "Kluczowa idea 5 z The Lean Startup"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b4",
    "title": "Thinking, Fast and Slow",
    "author": "Daniel Kahneman",
    "cover_url": "https://placehold.co/400x560?text=Thinking,+Fast+and+Slow",
    "category": "psychology",
    "summary_text": "Thinking, Fast and Slow pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze psychology.",
    "key_takeaways": [
      "Kluczowa idea 1 z Thinking, Fast and Slow",
      "Kluczowa idea 2 z Thinking, Fast and Slow",
      "Kluczowa idea 3 z Thinking, Fast and Slow",
      "Kluczowa idea 4 z Thinking, Fast and Slow",
      "Kluczowa idea 5 z Thinking, Fast and Slow"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b5",
    "title": "Rich Dad Poor Dad",
    "author": "Robert Kiyosaki",
    "cover_url": "https://placehold.co/400x560?text=Rich+Dad+Poor+Dad",
    "category": "finance",
    "summary_text": "Rich Dad Poor Dad pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze finance.",
    "key_takeaways": [
      "Kluczowa idea 1 z Rich Dad Poor Dad",
      "Kluczowa idea 2 z Rich Dad Poor Dad",
      "Kluczowa idea 3 z Rich Dad Poor Dad",
      "Kluczowa idea 4 z Rich Dad Poor Dad",
      "Kluczowa idea 5 z Rich Dad Poor Dad"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b6",
    "title": "The 4-Hour Workweek",
    "author": "Tim Ferriss",
    "cover_url": "https://placehold.co/400x560?text=The+4-Hour+Workweek",
    "category": "productivity",
    "summary_text": "The 4-Hour Workweek pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze productivity.",
    "key_takeaways": [
      "Kluczowa idea 1 z The 4-Hour Workweek",
      "Kluczowa idea 2 z The 4-Hour Workweek",
      "Kluczowa idea 3 z The 4-Hour Workweek",
      "Kluczowa idea 4 z The 4-Hour Workweek",
      "Kluczowa idea 5 z The 4-Hour Workweek"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b7",
    "title": "Zero to One",
    "author": "Peter Thiel",
    "cover_url": "https://placehold.co/400x560?text=Zero+to+One",
    "category": "business",
    "summary_text": "Zero to One pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze business.",
    "key_takeaways": [
      "Kluczowa idea 1 z Zero to One",
      "Kluczowa idea 2 z Zero to One",
      "Kluczowa idea 3 z Zero to One",
      "Kluczowa idea 4 z Zero to One",
      "Kluczowa idea 5 z Zero to One"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b8",
    "title": "Influence",
    "author": "Robert Cialdini",
    "cover_url": "https://placehold.co/400x560?text=Influence",
    "category": "psychology",
    "summary_text": "Influence pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze psychology.",
    "key_takeaways": [
      "Kluczowa idea 1 z Influence",
      "Kluczowa idea 2 z Influence",
      "Kluczowa idea 3 z Influence",
      "Kluczowa idea 4 z Influence",
      "Kluczowa idea 5 z Influence"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b9",
    "title": "The Psychology of Money",
    "author": "Morgan Housel",
    "cover_url": "https://placehold.co/400x560?text=The+Psychology+of+Money",
    "category": "finance",
    "summary_text": "The Psychology of Money pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze finance.",
    "key_takeaways": [
      "Kluczowa idea 1 z The Psychology of Money",
      "Kluczowa idea 2 z The Psychology of Money",
      "Kluczowa idea 3 z The Psychology of Money",
      "Kluczowa idea 4 z The Psychology of Money",
      "Kluczowa idea 5 z The Psychology of Money"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b10",
    "title": "Essentialism",
    "author": "Greg McKeown",
    "cover_url": "https://placehold.co/400x560?text=Essentialism",
    "category": "productivity",
    "summary_text": "Essentialism pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze productivity.",
    "key_takeaways": [
      "Kluczowa idea 1 z Essentialism",
      "Kluczowa idea 2 z Essentialism",
      "Kluczowa idea 3 z Essentialism",
      "Kluczowa idea 4 z Essentialism",
      "Kluczowa idea 5 z Essentialism"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b11",
    "title": "Good to Great",
    "author": "Jim Collins",
    "cover_url": "https://placehold.co/400x560?text=Good+to+Great",
    "category": "business",
    "summary_text": "Good to Great pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze business.",
    "key_takeaways": [
      "Kluczowa idea 1 z Good to Great",
      "Kluczowa idea 2 z Good to Great",
      "Kluczowa idea 3 z Good to Great",
      "Kluczowa idea 4 z Good to Great",
      "Kluczowa idea 5 z Good to Great"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b12",
    "title": "Start With Why",
    "author": "Simon Sinek",
    "cover_url": "https://placehold.co/400x560?text=Start+With+Why",
    "category": "business",
    "summary_text": "Start With Why pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze business.",
    "key_takeaways": [
      "Kluczowa idea 1 z Start With Why",
      "Kluczowa idea 2 z Start With Why",
      "Kluczowa idea 3 z Start With Why",
      "Kluczowa idea 4 z Start With Why",
      "Kluczowa idea 5 z Start With Why"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b13",
    "title": "Hooked",
    "author": "Nir Eyal",
    "cover_url": "https://placehold.co/400x560?text=Hooked",
    "category": "business",
    "summary_text": "Hooked pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze business.",
    "key_takeaways": [
      "Kluczowa idea 1 z Hooked",
      "Kluczowa idea 2 z Hooked",
      "Kluczowa idea 3 z Hooked",
      "Kluczowa idea 4 z Hooked",
      "Kluczowa idea 5 z Hooked"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b14",
    "title": "Mindset",
    "author": "Carol Dweck",
    "cover_url": "https://placehold.co/400x560?text=Mindset",
    "category": "psychology",
    "summary_text": "Mindset pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze psychology.",
    "key_takeaways": [
      "Kluczowa idea 1 z Mindset",
      "Kluczowa idea 2 z Mindset",
      "Kluczowa idea 3 z Mindset",
      "Kluczowa idea 4 z Mindset",
      "Kluczowa idea 5 z Mindset"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b15",
    "title": "Grit",
    "author": "Angela Duckworth",
    "cover_url": "https://placehold.co/400x560?text=Grit",
    "category": "psychology",
    "summary_text": "Grit pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze psychology.",
    "key_takeaways": [
      "Kluczowa idea 1 z Grit",
      "Kluczowa idea 2 z Grit",
      "Kluczowa idea 3 z Grit",
      "Kluczowa idea 4 z Grit",
      "Kluczowa idea 5 z Grit"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b16",
    "title": "Getting Things Done",
    "author": "David Allen",
    "cover_url": "https://placehold.co/400x560?text=Getting+Things+Done",
    "category": "productivity",
    "summary_text": "Getting Things Done pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze productivity.",
    "key_takeaways": [
      "Kluczowa idea 1 z Getting Things Done",
      "Kluczowa idea 2 z Getting Things Done",
      "Kluczowa idea 3 z Getting Things Done",
      "Kluczowa idea 4 z Getting Things Done",
      "Kluczowa idea 5 z Getting Things Done"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b17",
    "title": "Make Time",
    "author": "Jake Knapp & John Zeratsky",
    "cover_url": "https://placehold.co/400x560?text=Make+Time",
    "category": "productivity",
    "summary_text": "Make Time pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze productivity.",
    "key_takeaways": [
      "Kluczowa idea 1 z Make Time",
      "Kluczowa idea 2 z Make Time",
      "Kluczowa idea 3 z Make Time",
      "Kluczowa idea 4 z Make Time",
      "Kluczowa idea 5 z Make Time"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b18",
    "title": "Your Money or Your Life",
    "author": "Vicki Robin",
    "cover_url": "https://placehold.co/400x560?text=Your+Money+or+Your+Life",
    "category": "finance",
    "summary_text": "Your Money or Your Life pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze finance.",
    "key_takeaways": [
      "Kluczowa idea 1 z Your Money or Your Life",
      "Kluczowa idea 2 z Your Money or Your Life",
      "Kluczowa idea 3 z Your Money or Your Life",
      "Kluczowa idea 4 z Your Money or Your Life",
      "Kluczowa idea 5 z Your Money or Your Life"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b19",
    "title": "The Simple Path to Wealth",
    "author": "JL Collins",
    "cover_url": "https://placehold.co/400x560?text=The+Simple+Path+to+Wealth",
    "category": "finance",
    "summary_text": "The Simple Path to Wealth pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze finance.",
    "key_takeaways": [
      "Kluczowa idea 1 z The Simple Path to Wealth",
      "Kluczowa idea 2 z The Simple Path to Wealth",
      "Kluczowa idea 3 z The Simple Path to Wealth",
      "Kluczowa idea 4 z The Simple Path to Wealth",
      "Kluczowa idea 5 z The Simple Path to Wealth"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  },
  {
    "id": "b20",
    "title": "I Will Teach You To Be Rich",
    "author": "Ramit Sethi",
    "cover_url": "https://placehold.co/400x560?text=I+Will+Teach+You+To+Be+Rich",
    "category": "finance",
    "summary_text": "I Will Teach You To Be Rich pokazuje praktyczne modele myślenia, które można porównać z innymi książkami w obszarze finance.",
    "key_takeaways": [
      "Kluczowa idea 1 z I Will Teach You To Be Rich",
      "Kluczowa idea 2 z I Will Teach You To Be Rich",
      "Kluczowa idea 3 z I Will Teach You To Be Rich",
      "Kluczowa idea 4 z I Will Teach You To Be Rich",
      "Kluczowa idea 5 z I Will Teach You To Be Rich"
    ],
    "action_steps": [
      "Zastosuj mikro-krok 1 w praktyce",
      "Zastosuj mikro-krok 2 w praktyce",
      "Zastosuj mikro-krok 3 w praktyce"
    ]
  }
];
export const ideas: Idea[] = [
  {
    "id": "i1_1",
    "book_id": "b1",
    "title": "Produktywność — idea 1",
    "description": "Praktyczna koncepcja z książki Atomic Habits, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "produktywność",
      "psychology"
    ]
  },
  {
    "id": "i1_2",
    "book_id": "b1",
    "title": "Finanse — idea 2",
    "description": "Praktyczna koncepcja z książki Atomic Habits, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "finanse",
      "psychology"
    ]
  },
  {
    "id": "i1_3",
    "book_id": "b1",
    "title": "Decyzje — idea 3",
    "description": "Praktyczna koncepcja z książki Atomic Habits, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "decyzje",
      "psychology"
    ]
  },
  {
    "id": "i2_1",
    "book_id": "b2",
    "title": "Finanse — idea 1",
    "description": "Praktyczna koncepcja z książki Deep Work, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "finanse",
      "productivity"
    ]
  },
  {
    "id": "i2_2",
    "book_id": "b2",
    "title": "Decyzje — idea 2",
    "description": "Praktyczna koncepcja z książki Deep Work, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "decyzje",
      "productivity"
    ]
  },
  {
    "id": "i2_3",
    "book_id": "b2",
    "title": "Startup — idea 3",
    "description": "Praktyczna koncepcja z książki Deep Work, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "startup",
      "productivity"
    ]
  },
  {
    "id": "i3_1",
    "book_id": "b3",
    "title": "Decyzje — idea 1",
    "description": "Praktyczna koncepcja z książki The Lean Startup, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "decyzje",
      "business"
    ]
  },
  {
    "id": "i3_2",
    "book_id": "b3",
    "title": "Startup — idea 2",
    "description": "Praktyczna koncepcja z książki The Lean Startup, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "startup",
      "business"
    ]
  },
  {
    "id": "i3_3",
    "book_id": "b3",
    "title": "Psychologia — idea 3",
    "description": "Praktyczna koncepcja z książki The Lean Startup, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "psychologia",
      "business"
    ]
  },
  {
    "id": "i4_1",
    "book_id": "b4",
    "title": "Startup — idea 1",
    "description": "Praktyczna koncepcja z książki Thinking, Fast and Slow, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "startup",
      "psychology"
    ]
  },
  {
    "id": "i4_2",
    "book_id": "b4",
    "title": "Psychologia — idea 2",
    "description": "Praktyczna koncepcja z książki Thinking, Fast and Slow, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "psychologia",
      "psychology"
    ]
  },
  {
    "id": "i4_3",
    "book_id": "b4",
    "title": "Fokus — idea 3",
    "description": "Praktyczna koncepcja z książki Thinking, Fast and Slow, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "fokus",
      "psychology"
    ]
  },
  {
    "id": "i5_1",
    "book_id": "b5",
    "title": "Psychologia — idea 1",
    "description": "Praktyczna koncepcja z książki Rich Dad Poor Dad, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "psychologia",
      "finance"
    ]
  },
  {
    "id": "i5_2",
    "book_id": "b5",
    "title": "Fokus — idea 2",
    "description": "Praktyczna koncepcja z książki Rich Dad Poor Dad, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "fokus",
      "finance"
    ]
  },
  {
    "id": "i5_3",
    "book_id": "b5",
    "title": "Inwestowanie — idea 3",
    "description": "Praktyczna koncepcja z książki Rich Dad Poor Dad, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "inwestowanie",
      "finance"
    ]
  },
  {
    "id": "i6_1",
    "book_id": "b6",
    "title": "Fokus — idea 1",
    "description": "Praktyczna koncepcja z książki The 4-Hour Workweek, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "fokus",
      "productivity"
    ]
  },
  {
    "id": "i6_2",
    "book_id": "b6",
    "title": "Inwestowanie — idea 2",
    "description": "Praktyczna koncepcja z książki The 4-Hour Workweek, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "inwestowanie",
      "productivity"
    ]
  },
  {
    "id": "i6_3",
    "book_id": "b6",
    "title": "Przywództwo — idea 3",
    "description": "Praktyczna koncepcja z książki The 4-Hour Workweek, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "przywództwo",
      "productivity"
    ]
  },
  {
    "id": "i7_1",
    "book_id": "b7",
    "title": "Inwestowanie — idea 1",
    "description": "Praktyczna koncepcja z książki Zero to One, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "inwestowanie",
      "business"
    ]
  },
  {
    "id": "i7_2",
    "book_id": "b7",
    "title": "Przywództwo — idea 2",
    "description": "Praktyczna koncepcja z książki Zero to One, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "przywództwo",
      "business"
    ]
  },
  {
    "id": "i7_3",
    "book_id": "b7",
    "title": "Nawyki — idea 3",
    "description": "Praktyczna koncepcja z książki Zero to One, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "nawyki",
      "business"
    ]
  },
  {
    "id": "i8_1",
    "book_id": "b8",
    "title": "Przywództwo — idea 1",
    "description": "Praktyczna koncepcja z książki Influence, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "przywództwo",
      "psychology"
    ]
  },
  {
    "id": "i8_2",
    "book_id": "b8",
    "title": "Nawyki — idea 2",
    "description": "Praktyczna koncepcja z książki Influence, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "nawyki",
      "psychology"
    ]
  },
  {
    "id": "i8_3",
    "book_id": "b8",
    "title": "Sprzedaż — idea 3",
    "description": "Praktyczna koncepcja z książki Influence, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "sprzedaż",
      "psychology"
    ]
  },
  {
    "id": "i9_1",
    "book_id": "b9",
    "title": "Nawyki — idea 1",
    "description": "Praktyczna koncepcja z książki The Psychology of Money, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "nawyki",
      "finance"
    ]
  },
  {
    "id": "i9_2",
    "book_id": "b9",
    "title": "Sprzedaż — idea 2",
    "description": "Praktyczna koncepcja z książki The Psychology of Money, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "sprzedaż",
      "finance"
    ]
  },
  {
    "id": "i9_3",
    "book_id": "b9",
    "title": "Produktywność — idea 3",
    "description": "Praktyczna koncepcja z książki The Psychology of Money, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "produktywność",
      "finance"
    ]
  },
  {
    "id": "i10_1",
    "book_id": "b10",
    "title": "Sprzedaż — idea 1",
    "description": "Praktyczna koncepcja z książki Essentialism, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "sprzedaż",
      "productivity"
    ]
  },
  {
    "id": "i10_2",
    "book_id": "b10",
    "title": "Produktywność — idea 2",
    "description": "Praktyczna koncepcja z książki Essentialism, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "produktywność",
      "productivity"
    ]
  },
  {
    "id": "i10_3",
    "book_id": "b10",
    "title": "Finanse — idea 3",
    "description": "Praktyczna koncepcja z książki Essentialism, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "finanse",
      "productivity"
    ]
  },
  {
    "id": "i11_1",
    "book_id": "b11",
    "title": "Produktywność — idea 1",
    "description": "Praktyczna koncepcja z książki Good to Great, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "produktywność",
      "business"
    ]
  },
  {
    "id": "i11_2",
    "book_id": "b11",
    "title": "Finanse — idea 2",
    "description": "Praktyczna koncepcja z książki Good to Great, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "finanse",
      "business"
    ]
  },
  {
    "id": "i11_3",
    "book_id": "b11",
    "title": "Decyzje — idea 3",
    "description": "Praktyczna koncepcja z książki Good to Great, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "decyzje",
      "business"
    ]
  },
  {
    "id": "i12_1",
    "book_id": "b12",
    "title": "Finanse — idea 1",
    "description": "Praktyczna koncepcja z książki Start With Why, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "finanse",
      "business"
    ]
  },
  {
    "id": "i12_2",
    "book_id": "b12",
    "title": "Decyzje — idea 2",
    "description": "Praktyczna koncepcja z książki Start With Why, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "decyzje",
      "business"
    ]
  },
  {
    "id": "i12_3",
    "book_id": "b12",
    "title": "Startup — idea 3",
    "description": "Praktyczna koncepcja z książki Start With Why, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "startup",
      "business"
    ]
  },
  {
    "id": "i13_1",
    "book_id": "b13",
    "title": "Decyzje — idea 1",
    "description": "Praktyczna koncepcja z książki Hooked, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "decyzje",
      "business"
    ]
  },
  {
    "id": "i13_2",
    "book_id": "b13",
    "title": "Startup — idea 2",
    "description": "Praktyczna koncepcja z książki Hooked, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "startup",
      "business"
    ]
  },
  {
    "id": "i13_3",
    "book_id": "b13",
    "title": "Psychologia — idea 3",
    "description": "Praktyczna koncepcja z książki Hooked, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "psychologia",
      "business"
    ]
  },
  {
    "id": "i14_1",
    "book_id": "b14",
    "title": "Startup — idea 1",
    "description": "Praktyczna koncepcja z książki Mindset, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "startup",
      "psychology"
    ]
  },
  {
    "id": "i14_2",
    "book_id": "b14",
    "title": "Psychologia — idea 2",
    "description": "Praktyczna koncepcja z książki Mindset, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "psychologia",
      "psychology"
    ]
  },
  {
    "id": "i14_3",
    "book_id": "b14",
    "title": "Fokus — idea 3",
    "description": "Praktyczna koncepcja z książki Mindset, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "fokus",
      "psychology"
    ]
  },
  {
    "id": "i15_1",
    "book_id": "b15",
    "title": "Psychologia — idea 1",
    "description": "Praktyczna koncepcja z książki Grit, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "psychologia",
      "psychology"
    ]
  },
  {
    "id": "i15_2",
    "book_id": "b15",
    "title": "Fokus — idea 2",
    "description": "Praktyczna koncepcja z książki Grit, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "fokus",
      "psychology"
    ]
  },
  {
    "id": "i15_3",
    "book_id": "b15",
    "title": "Inwestowanie — idea 3",
    "description": "Praktyczna koncepcja z książki Grit, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "inwestowanie",
      "psychology"
    ]
  },
  {
    "id": "i16_1",
    "book_id": "b16",
    "title": "Fokus — idea 1",
    "description": "Praktyczna koncepcja z książki Getting Things Done, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "fokus",
      "productivity"
    ]
  },
  {
    "id": "i16_2",
    "book_id": "b16",
    "title": "Inwestowanie — idea 2",
    "description": "Praktyczna koncepcja z książki Getting Things Done, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "inwestowanie",
      "productivity"
    ]
  },
  {
    "id": "i16_3",
    "book_id": "b16",
    "title": "Przywództwo — idea 3",
    "description": "Praktyczna koncepcja z książki Getting Things Done, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "przywództwo",
      "productivity"
    ]
  },
  {
    "id": "i17_1",
    "book_id": "b17",
    "title": "Inwestowanie — idea 1",
    "description": "Praktyczna koncepcja z książki Make Time, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "inwestowanie",
      "productivity"
    ]
  },
  {
    "id": "i17_2",
    "book_id": "b17",
    "title": "Przywództwo — idea 2",
    "description": "Praktyczna koncepcja z książki Make Time, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "przywództwo",
      "productivity"
    ]
  },
  {
    "id": "i17_3",
    "book_id": "b17",
    "title": "Nawyki — idea 3",
    "description": "Praktyczna koncepcja z książki Make Time, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "nawyki",
      "productivity"
    ]
  },
  {
    "id": "i18_1",
    "book_id": "b18",
    "title": "Przywództwo — idea 1",
    "description": "Praktyczna koncepcja z książki Your Money or Your Life, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "przywództwo",
      "finance"
    ]
  },
  {
    "id": "i18_2",
    "book_id": "b18",
    "title": "Nawyki — idea 2",
    "description": "Praktyczna koncepcja z książki Your Money or Your Life, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "nawyki",
      "finance"
    ]
  },
  {
    "id": "i18_3",
    "book_id": "b18",
    "title": "Sprzedaż — idea 3",
    "description": "Praktyczna koncepcja z książki Your Money or Your Life, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "sprzedaż",
      "finance"
    ]
  },
  {
    "id": "i19_1",
    "book_id": "b19",
    "title": "Nawyki — idea 1",
    "description": "Praktyczna koncepcja z książki The Simple Path to Wealth, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "nawyki",
      "finance"
    ]
  },
  {
    "id": "i19_2",
    "book_id": "b19",
    "title": "Sprzedaż — idea 2",
    "description": "Praktyczna koncepcja z książki The Simple Path to Wealth, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "sprzedaż",
      "finance"
    ]
  },
  {
    "id": "i19_3",
    "book_id": "b19",
    "title": "Produktywność — idea 3",
    "description": "Praktyczna koncepcja z książki The Simple Path to Wealth, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "produktywność",
      "finance"
    ]
  },
  {
    "id": "i20_1",
    "book_id": "b20",
    "title": "Sprzedaż — idea 1",
    "description": "Praktyczna koncepcja z książki I Will Teach You To Be Rich, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "sprzedaż",
      "finance"
    ]
  },
  {
    "id": "i20_2",
    "book_id": "b20",
    "title": "Produktywność — idea 2",
    "description": "Praktyczna koncepcja z książki I Will Teach You To Be Rich, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "produktywność",
      "finance"
    ]
  },
  {
    "id": "i20_3",
    "book_id": "b20",
    "title": "Finanse — idea 3",
    "description": "Praktyczna koncepcja z książki I Will Teach You To Be Rich, przydatna do mapowania wiedzy i porównań.",
    "tags": [
      "finanse",
      "finance"
    ]
  }
];
export const edges: GraphEdge[] = [
  {
    "id": "e0",
    "source": "i5_3",
    "target": "i8_3",
    "type": "complementary",
    "strength": 9
  },
  {
    "id": "e1",
    "source": "i7_3",
    "target": "i17_2",
    "type": "complementary",
    "strength": 2
  },
  {
    "id": "e2",
    "source": "i9_2",
    "target": "i5_3",
    "type": "conflicting",
    "strength": 4
  },
  {
    "id": "e3",
    "source": "i20_1",
    "target": "i7_3",
    "type": "similar",
    "strength": 1
  },
  {
    "id": "e4",
    "source": "i7_2",
    "target": "i12_1",
    "type": "conflicting",
    "strength": 9
  },
  {
    "id": "e5",
    "source": "i15_3",
    "target": "i2_2",
    "type": "conflicting",
    "strength": 9
  },
  {
    "id": "e6",
    "source": "i12_1",
    "target": "i13_1",
    "type": "complementary",
    "strength": 10
  },
  {
    "id": "e7",
    "source": "i9_2",
    "target": "i11_2",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e8",
    "source": "i8_2",
    "target": "i20_3",
    "type": "complementary",
    "strength": 7
  },
  {
    "id": "e9",
    "source": "i9_3",
    "target": "i1_2",
    "type": "conflicting",
    "strength": 10
  },
  {
    "id": "e10",
    "source": "i1_1",
    "target": "i19_2",
    "type": "conflicting",
    "strength": 1
  },
  {
    "id": "e11",
    "source": "i6_1",
    "target": "i17_1",
    "type": "conflicting",
    "strength": 4
  },
  {
    "id": "e12",
    "source": "i9_2",
    "target": "i10_2",
    "type": "complementary",
    "strength": 5
  },
  {
    "id": "e13",
    "source": "i14_2",
    "target": "i9_1",
    "type": "similar",
    "strength": 8
  },
  {
    "id": "e14",
    "source": "i3_1",
    "target": "i12_2",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e15",
    "source": "i12_3",
    "target": "i8_3",
    "type": "similar",
    "strength": 9
  },
  {
    "id": "e16",
    "source": "i5_3",
    "target": "i6_2",
    "type": "complementary",
    "strength": 2
  },
  {
    "id": "e17",
    "source": "i20_2",
    "target": "i9_1",
    "type": "complementary",
    "strength": 8
  },
  {
    "id": "e18",
    "source": "i6_1",
    "target": "i14_1",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e19",
    "source": "i16_1",
    "target": "i14_3",
    "type": "similar",
    "strength": 7
  },
  {
    "id": "e20",
    "source": "i9_1",
    "target": "i18_2",
    "type": "complementary",
    "strength": 9
  },
  {
    "id": "e21",
    "source": "i12_3",
    "target": "i19_2",
    "type": "conflicting",
    "strength": 8
  },
  {
    "id": "e22",
    "source": "i18_2",
    "target": "i12_1",
    "type": "conflicting",
    "strength": 10
  },
  {
    "id": "e23",
    "source": "i17_2",
    "target": "i7_3",
    "type": "conflicting",
    "strength": 1
  },
  {
    "id": "e24",
    "source": "i16_1",
    "target": "i17_1",
    "type": "similar",
    "strength": 8
  },
  {
    "id": "e25",
    "source": "i5_1",
    "target": "i16_3",
    "type": "similar",
    "strength": 3
  },
  {
    "id": "e26",
    "source": "i16_3",
    "target": "i4_1",
    "type": "complementary",
    "strength": 9
  },
  {
    "id": "e27",
    "source": "i20_2",
    "target": "i5_1",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e28",
    "source": "i4_3",
    "target": "i2_3",
    "type": "complementary",
    "strength": 8
  },
  {
    "id": "e29",
    "source": "i7_3",
    "target": "i4_3",
    "type": "similar",
    "strength": 3
  },
  {
    "id": "e30",
    "source": "i19_1",
    "target": "i10_3",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e31",
    "source": "i20_3",
    "target": "i6_3",
    "type": "similar",
    "strength": 5
  },
  {
    "id": "e32",
    "source": "i10_3",
    "target": "i10_2",
    "type": "complementary",
    "strength": 8
  },
  {
    "id": "e33",
    "source": "i18_3",
    "target": "i17_2",
    "type": "similar",
    "strength": 10
  },
  {
    "id": "e35",
    "source": "i1_2",
    "target": "i20_1",
    "type": "similar",
    "strength": 10
  },
  {
    "id": "e36",
    "source": "i7_1",
    "target": "i3_3",
    "type": "conflicting",
    "strength": 5
  },
  {
    "id": "e37",
    "source": "i20_2",
    "target": "i7_1",
    "type": "similar",
    "strength": 1
  },
  {
    "id": "e38",
    "source": "i18_3",
    "target": "i4_2",
    "type": "complementary",
    "strength": 7
  },
  {
    "id": "e40",
    "source": "i10_2",
    "target": "i4_1",
    "type": "similar",
    "strength": 10
  },
  {
    "id": "e41",
    "source": "i14_3",
    "target": "i17_2",
    "type": "conflicting",
    "strength": 10
  },
  {
    "id": "e42",
    "source": "i1_2",
    "target": "i4_3",
    "type": "similar",
    "strength": 5
  },
  {
    "id": "e43",
    "source": "i15_2",
    "target": "i11_1",
    "type": "complementary",
    "strength": 10
  },
  {
    "id": "e44",
    "source": "i8_2",
    "target": "i6_3",
    "type": "similar",
    "strength": 2
  },
  {
    "id": "e45",
    "source": "i6_3",
    "target": "i15_3",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e46",
    "source": "i2_2",
    "target": "i16_1",
    "type": "similar",
    "strength": 3
  },
  {
    "id": "e47",
    "source": "i20_2",
    "target": "i8_3",
    "type": "complementary",
    "strength": 7
  },
  {
    "id": "e48",
    "source": "i13_2",
    "target": "i11_3",
    "type": "conflicting",
    "strength": 4
  },
  {
    "id": "e49",
    "source": "i5_1",
    "target": "i6_3",
    "type": "conflicting",
    "strength": 9
  },
  {
    "id": "e50",
    "source": "i16_2",
    "target": "i18_3",
    "type": "similar",
    "strength": 4
  },
  {
    "id": "e51",
    "source": "i2_2",
    "target": "i1_2",
    "type": "similar",
    "strength": 8
  },
  {
    "id": "e52",
    "source": "i9_3",
    "target": "i11_2",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e53",
    "source": "i1_1",
    "target": "i10_3",
    "type": "conflicting",
    "strength": 10
  },
  {
    "id": "e54",
    "source": "i3_1",
    "target": "i9_3",
    "type": "similar",
    "strength": 4
  },
  {
    "id": "e55",
    "source": "i15_3",
    "target": "i5_3",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e56",
    "source": "i10_1",
    "target": "i16_3",
    "type": "complementary",
    "strength": 8
  },
  {
    "id": "e57",
    "source": "i18_2",
    "target": "i11_2",
    "type": "complementary",
    "strength": 10
  },
  {
    "id": "e58",
    "source": "i13_1",
    "target": "i1_1",
    "type": "conflicting",
    "strength": 10
  },
  {
    "id": "e59",
    "source": "i4_2",
    "target": "i2_1",
    "type": "complementary",
    "strength": 9
  },
  {
    "id": "e60",
    "source": "i15_2",
    "target": "i16_1",
    "type": "complementary",
    "strength": 5
  },
  {
    "id": "e61",
    "source": "i5_2",
    "target": "i16_2",
    "type": "conflicting",
    "strength": 7
  },
  {
    "id": "e62",
    "source": "i11_2",
    "target": "i20_3",
    "type": "complementary",
    "strength": 3
  },
  {
    "id": "e63",
    "source": "i4_1",
    "target": "i19_1",
    "type": "similar",
    "strength": 10
  },
  {
    "id": "e64",
    "source": "i16_3",
    "target": "i4_2",
    "type": "similar",
    "strength": 5
  },
  {
    "id": "e65",
    "source": "i5_2",
    "target": "i5_3",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e66",
    "source": "i14_2",
    "target": "i17_2",
    "type": "complementary",
    "strength": 4
  },
  {
    "id": "e67",
    "source": "i18_3",
    "target": "i1_2",
    "type": "conflicting",
    "strength": 7
  },
  {
    "id": "e68",
    "source": "i16_1",
    "target": "i3_3",
    "type": "complementary",
    "strength": 10
  },
  {
    "id": "e69",
    "source": "i19_3",
    "target": "i8_1",
    "type": "complementary",
    "strength": 10
  },
  {
    "id": "e70",
    "source": "i9_2",
    "target": "i10_2",
    "type": "complementary",
    "strength": 9
  },
  {
    "id": "e71",
    "source": "i6_1",
    "target": "i9_2",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e72",
    "source": "i6_2",
    "target": "i7_2",
    "type": "conflicting",
    "strength": 3
  },
  {
    "id": "e73",
    "source": "i4_3",
    "target": "i12_1",
    "type": "complementary",
    "strength": 3
  },
  {
    "id": "e74",
    "source": "i18_1",
    "target": "i4_1",
    "type": "similar",
    "strength": 2
  },
  {
    "id": "e75",
    "source": "i3_1",
    "target": "i1_2",
    "type": "complementary",
    "strength": 9
  },
  {
    "id": "e76",
    "source": "i19_3",
    "target": "i3_1",
    "type": "conflicting",
    "strength": 2
  },
  {
    "id": "e77",
    "source": "i5_2",
    "target": "i9_1",
    "type": "conflicting",
    "strength": 7
  },
  {
    "id": "e78",
    "source": "i13_1",
    "target": "i20_3",
    "type": "similar",
    "strength": 4
  },
  {
    "id": "e79",
    "source": "i13_3",
    "target": "i11_2",
    "type": "similar",
    "strength": 7
  },
  {
    "id": "e80",
    "source": "i15_3",
    "target": "i13_3",
    "type": "complementary",
    "strength": 8
  },
  {
    "id": "e81",
    "source": "i12_2",
    "target": "i6_3",
    "type": "conflicting",
    "strength": 4
  },
  {
    "id": "e82",
    "source": "i15_2",
    "target": "i15_1",
    "type": "similar",
    "strength": 4
  },
  {
    "id": "e83",
    "source": "i4_1",
    "target": "i11_2",
    "type": "similar",
    "strength": 7
  },
  {
    "id": "e84",
    "source": "i16_1",
    "target": "i7_3",
    "type": "similar",
    "strength": 1
  },
  {
    "id": "e85",
    "source": "i5_3",
    "target": "i12_2",
    "type": "similar",
    "strength": 3
  },
  {
    "id": "e86",
    "source": "i4_2",
    "target": "i20_1",
    "type": "conflicting",
    "strength": 9
  },
  {
    "id": "e87",
    "source": "i6_3",
    "target": "i17_2",
    "type": "conflicting",
    "strength": 2
  },
  {
    "id": "e88",
    "source": "i5_3",
    "target": "i16_3",
    "type": "conflicting",
    "strength": 4
  },
  {
    "id": "e89",
    "source": "i14_2",
    "target": "i4_2",
    "type": "conflicting",
    "strength": 8
  },
  {
    "id": "e90",
    "source": "i5_2",
    "target": "i7_3",
    "type": "conflicting",
    "strength": 10
  },
  {
    "id": "e91",
    "source": "i12_3",
    "target": "i8_3",
    "type": "complementary",
    "strength": 10
  },
  {
    "id": "e92",
    "source": "i16_3",
    "target": "i12_2",
    "type": "similar",
    "strength": 6
  },
  {
    "id": "e93",
    "source": "i11_2",
    "target": "i3_1",
    "type": "similar",
    "strength": 1
  },
  {
    "id": "e94",
    "source": "i18_3",
    "target": "i14_3",
    "type": "similar",
    "strength": 2
  },
  {
    "id": "e95",
    "source": "i1_3",
    "target": "i11_2",
    "type": "conflicting",
    "strength": 4
  },
  {
    "id": "e96",
    "source": "i11_3",
    "target": "i2_1",
    "type": "similar",
    "strength": 4
  },
  {
    "id": "e97",
    "source": "i18_3",
    "target": "i12_2",
    "type": "similar",
    "strength": 3
  },
  {
    "id": "e98",
    "source": "i10_1",
    "target": "i6_3",
    "type": "conflicting",
    "strength": 9
  },
  {
    "id": "e99",
    "source": "i4_1",
    "target": "i7_3",
    "type": "similar",
    "strength": 7
  }
];
