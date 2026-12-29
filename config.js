// ====== הגדרות חנות — לשנות כאן במקום אחד ======
window.STORE = {
  name: "טרי בבית",
  nameEn: "TariBait",
  tiktok: "https://www.tiktok.com/@baitari.il",
  instagram: "https://www.instagram.com/baitari.il/",
  tagline: "טריות שנשארת. בלי מאמץ.",
  // TODO Tzvi: הדבק כאן את קישור התשלום של Grow (ביט + אשראי) אחרי פתיחת החשבון
  growPaymentLink: "", // לדוגמה: "https://pay.grow.link/XXXX"
  // TODO Tzvi: לאן הזמנות מגיעות — מייל / וואטסאפ
  orderEmail: "tzvibusiness601@gmail.com", // לדוגמה: "orders@example.co.il"
  whatsapp: "", // לדוגמה: "9725XXXXXXXX" (בלי +)
  products: {
    vacuum: { id:"vacuum", name:"ערכת ואקום ידנית", short:"משאבת ואקום USB + 10 שקיות רב־פעמיות", price:119, compareAt:249, img:"assets/supplier/vacuum.jpg", page:"vacuum.html", badge:"הכי נמכר", buy2:199 },
    herb:   { id:"herb", name:"ערכת עשבי תיבול", short:"3 קפסולות שמירת טריות + מספרי עשבים 5 להבים", price:129, compareAt:189, img:"assets/supplier/herb.jpg", page:"herb.html", badge:"", buy2:219 },
    smoker: { id:"smoker", name:"מעשן קוקטיילים חשמלי", short:"ערכת מתנה + 6 טעמי שבבי עץ", price:199, compareAt:319, img:"assets/supplier/smoker.jpg", page:"smoker.html", badge:"מתנה מושלמת", addonPrice:119 },
    mason:  { id:"mason", name:"ערכת ואקום לצנצנות", short:"מכשיר ואקום חשמלי + 4 צנצנות זכוכית", price:149, compareAt:229, img:"assets/supplier/mason.jpg", page:"mason.html", badge:"חדש", buy2:259 },
    cutlery:{ id:"cutlery", name:"מתקן סכו״ם מתנקז לכיור", short:"המים מטפטפים ישר לכיור — בלי שלולית על השיש", price:99, compareAt:149, img:"assets/supplier/cutlery.jpg", page:"cutlery.html", badge:"חדש", buy2:169 },
    board:  { id:"board", name:"קרש חיתוך נירוסטה", short:"לא סופג ריחות, שפה נתפסת על השיש", price:149, compareAt:229, img:"assets/supplier/board.jpg", page:"board.html", badge:"חדש", buy2:259 },
    mop:    { id:"mop", name:"מיני מגב ספוג מתקפל", short:"נסחט בעצמו בלי לגעת במים — לשיש, כיור וזכוכית", price:69, compareAt:99, img:"assets/supplier/mop.jpg", page:"mop.html", badge:"חדש", buy2:119 },
    bags:   { id:"bags", name:"שקיות אחסון רב־פעמיות עומדות", short:"6 שקיות עם סגירת זיפ שעומדות לבד במקרר", price:79, compareAt:119, img:"assets/supplier/bags.jpg", page:"bags.html", badge:"חדש", buy2:139 },
    oil:    { id:"oil", name:"זוג בקבוקי שמן וחומץ מזכוכית", short:"ידית ומכסה מתהפך — מזיגה ביד אחת בלי טיפות", price:99, compareAt:138, img:"assets/supplier/oil.jpg", page:"oil.html", badge:"חדש", buy2:179 }
  },
  bundles: {
    fresh: { id:"fresh", name:"ערכת טריות מלאה", short:"ואקום + עשבי תיבול", price:219, compareAt:248, img:"assets/supplier/vacuum.jpg" },
    all:   { id:"all", name:"החבילה המלאה", short:"ואקום + עשבים + מעשן קוקטיילים", price:339, compareAt:447, img:"assets/supplier/smoker.jpg" },
    jars:  { id:"jars", name:"ערכת מטבח מלאה", short:"ואקום ידני + ואקום לצנצנות", price:239, compareAt:268, img:"assets/supplier/mason.jpg" },
    sink:  { id:"sink", name:"ערכת כיור מסודר", short:"ואקום ידני + מתקן סכו״ם מתנקז", price:189, compareAt:218, img:"assets/supplier/cutlery.jpg" },
    prep:  { id:"prep", name:"ערכת הכנה", short:"קרש נירוסטה + מתקן סכו״ם מתנקז", price:219, compareAt:248, img:"assets/supplier/board.jpg" },
    clean: { id:"clean", name:"ערכת ניקיון כיור", short:"מיני מגב ספוג + מתקן סכו״ם מתנקז", price:149, compareAt:168, img:"assets/supplier/mop.jpg" },
    storage:{ id:"storage", name:"ערכת אחסון חכם", short:"ואקום ידני + שקיות אחסון עומדות", price:179, compareAt:198, img:"assets/supplier/bags.jpg" },
    cooking:{ id:"cooking", name:"ערכת בישול", short:"זוג בקבוקי שמן וחומץ + קרש נירוסטה", price:229, compareAt:248, img:"assets/supplier/oil.jpg" }
  }
};
