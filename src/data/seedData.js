// src/data/seedData.js

export const CATEGORIES = [
  "Salary", "Food", "Transport", "Shopping",
  "Entertainment", "Health", "Utilities", "Rent", "Other",
];

export const CATEGORY_COLORS = {
  Salary:        "#7f77dd",
  Food:          "#1d9e75",
  Transport:     "#185fa5",
  Shopping:      "#d85a30",
  Entertainment: "#ba7517",
  Health:        "#993556",
  Utilities:     "#888780",
  Rent:          "#e24b4a",
  Other:         "#639922",
};

export const SEED_TRANSACTIONS = [
  { id: 1,  date: "2026-03-01", desc: "Monthly Salary",     category: "Salary",        type: "income",  amount: 85000 },
  { id: 2,  date: "2026-03-03", desc: "Zomato Order",       category: "Food",          type: "expense", amount: 420   },
  { id: 3,  date: "2026-03-05", desc: "Electricity Bill",   category: "Utilities",     type: "expense", amount: 2200  },
  { id: 4,  date: "2026-03-07", desc: "Uber Ride",          category: "Transport",     type: "expense", amount: 380   },
  { id: 5,  date: "2026-03-10", desc: "Amazon Shopping",    category: "Shopping",      type: "expense", amount: 3500  },
  { id: 6,  date: "2026-03-12", desc: "Netflix",            category: "Entertainment", type: "expense", amount: 649   },
  { id: 7,  date: "2026-03-15", desc: "Freelance Payment",  category: "Other",         type: "income",  amount: 15000 },
  { id: 8,  date: "2026-03-18", desc: "Gym Membership",     category: "Health",        type: "expense", amount: 1200  },
  { id: 9,  date: "2026-03-20", desc: "House Rent",         category: "Rent",          type: "expense", amount: 18000 },
  { id: 10, date: "2026-03-22", desc: "Swiggy Order",       category: "Food",          type: "expense", amount: 550   },
  { id: 11, date: "2026-03-25", desc: "Medical Checkup",    category: "Health",        type: "expense", amount: 800   },
  { id: 12, date: "2026-03-28", desc: "Bus Pass",           category: "Transport",     type: "expense", amount: 500   },
  { id: 13, date: "2026-02-01", desc: "Monthly Salary",     category: "Salary",        type: "income",  amount: 85000 },
  { id: 14, date: "2026-02-05", desc: "Grocery",            category: "Food",          type: "expense", amount: 3200  },
  { id: 15, date: "2026-02-10", desc: "Electricity Bill",   category: "Utilities",     type: "expense", amount: 1900  },
  { id: 16, date: "2026-02-14", desc: "Dinner Date",        category: "Food",          type: "expense", amount: 1800  },
  { id: 17, date: "2026-02-18", desc: "House Rent",         category: "Rent",          type: "expense", amount: 18000 },
  { id: 18, date: "2026-02-20", desc: "Online Course",      category: "Other",         type: "expense", amount: 2999  },
  { id: 19, date: "2026-02-25", desc: "Freelance Payment",  category: "Other",         type: "income",  amount: 12000 },
  { id: 20, date: "2026-01-01", desc: "Monthly Salary",     category: "Salary",        type: "income",  amount: 82000 },
  { id: 21, date: "2026-01-05", desc: "Flight Ticket",      category: "Transport",     type: "expense", amount: 8500  },
  { id: 22, date: "2026-01-10", desc: "House Rent",         category: "Rent",          type: "expense", amount: 18000 },
  { id: 23, date: "2026-01-15", desc: "Grocery",            category: "Food",          type: "expense", amount: 2800  },
  { id: 24, date: "2026-01-20", desc: "Phone Bill",         category: "Utilities",     type: "expense", amount: 699   },
  { id: 25, date: "2026-01-28", desc: "Clothing",           category: "Shopping",      type: "expense", amount: 4200  },
];
