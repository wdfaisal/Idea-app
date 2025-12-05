import { db } from "../server/db";
import { users, projects } from "../shared/schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create test users
  const hashedPassword = await bcrypt.hash("password123", 10);

  const [inventor1] = await db
    .insert(users)
    .values({
      username: "ahmed_inventor",
      password: hashedPassword,
      email: "ahmed@example.com",
      firstName: "أحمد",
      lastName: "المخترع",
      role: "inventor",
      bio: "مخترع شغوف بالتكنولوجيا والابتكار، أسعى لتطوير حلول تقنية تخدم المجتمع",
      location: "الرياض، السعودية",
      skills: ["تطوير التطبيقات", "الذكاء الاصطناعي", "إنترنت الأشياء"],
    })
    .returning()
    .onConflictDoNothing();

  const [inventor2] = await db
    .insert(users)
    .values({
      username: "sara_tech",
      password: hashedPassword,
      email: "sara@example.com",
      firstName: "سارة",
      lastName: "التقنية",
      role: "inventor",
      bio: "مهندسة برمجيات ومؤسسة مشاريع تقنية ناشئة",
      location: "دبي، الإمارات",
      skills: ["تطوير الويب", "التصميم", "الابتكار"],
    })
    .returning()
    .onConflictDoNothing();

  const [investor1] = await db
    .insert(users)
    .values({
      username: "khaled_investor",
      password: hashedPassword,
      email: "khaled@example.com",
      firstName: "خالد",
      lastName: "المستثمر",
      role: "investor",
      bio: "مستثمر في الشركات الناشئة التقنية، أبحث عن أفكار مبتكرة للاستثمار",
      location: "القاهرة، مصر",
    })
    .returning()
    .onConflictDoNothing();

  console.log("✅ Users created");

  // Create test projects
  if (inventor1 && inventor2) {
    await db
      .insert(projects)
      .values([
        {
          title: "نظام ذكي لإدارة المياه",
          description: "نظام متطور يستخدم الذكاء الاصطناعي لمراقبة استهلاك المياه",
          longDescription:
            "نظام شامل لإدارة المياه يعتمد على أجهزة استشعار IoT والذكاء الاصطناعي لتحليل أنماط الاستهلاك وتقديم توصيات لتوفير المياه. يتضمن تطبيق موبايل ولوحة تحكم ويب.",
          category: "تقنية",
          image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
          authorId: inventor1.id,
          goal: 150000,
          raised: 45000,
          daysLeft: 25,
          status: "active",
        },
        {
          title: "منصة تعليمية تفاعلية للأطفال",
          description: "منصة تعليمية ذكية تجعل التعلم ممتعاً وفعالاً للأطفال",
          longDescription:
            "منصة تعليمية متكاملة تستخدم الألعاب والرسوم المتحركة لتعليم الأطفال المواد الدراسية الأساسية. تتضمن نظام متابعة للتقدم وتقارير للأهل.",
          category: "تعليم",
          image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
          authorId: inventor2.id,
          goal: 200000,
          raised: 120000,
          daysLeft: 15,
          status: "active",
        },
        {
          title: "جهاز منزلي لتوليد الطاقة الشمسية",
          description: "جهاز مبتكر يحول الطاقة الشمسية إلى كهرباء للاستخدام المنزلي",
          longDescription:
            "نظام طاقة شمسية متطور بتصميم مدمج يناسب الشقق والمنازل الصغيرة. يتضمن بطارية تخزين ونظام إدارة ذكي للطاقة.",
          category: "طاقة",
          image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
          authorId: inventor1.id,
          goal: 300000,
          raised: 85000,
          daysLeft: 40,
          status: "active",
        },
        {
          title: "تطبيق ذكي لتنظيم الأدوية",
          description: "تطبيق يساعد المرضى على تتبع مواعيد تناول الأدوية",
          longDescription:
            "تطبيق شامل لإدارة الأدوية مع تذكيرات ذكية، تتبع الجرعات، وتنبيهات للتفاعلات الدوائية. يتصل بالصيدليات لإعادة طلب الأدوية تلقائياً.",
          category: "صحة",
          image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800",
          authorId: inventor2.id,
          goal: 100000,
          raised: 95000,
          daysLeft: 5,
          status: "active",
        },
        {
          title: "روبوت لتنظيف الألواح الشمسية",
          description: "روبوت آلي ينظف الألواح الشمسية لزيادة كفاءتها",
          longDescription:
            "روبوت مستقل يعمل بالطاقة الشمسية لتنظيف الألواح الشمسية في المزارع الكبيرة. يستخدم فرش خاصة وتقنية ذكية للكشف عن الأوساخ.",
          category: "طاقة",
          image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
          authorId: inventor1.id,
          goal: 250000,
          raised: 60000,
          daysLeft: 30,
          status: "active",
        },
        {
          title: "منصة للتجارة الإلكترونية المحلية",
          description: "منصة تربط البائعين المحليين مع المستهلكين",
          longDescription:
            "منصة إلكترونية تدعم التجار المحليين الصغار، مع نظام توصيل مدمج، وسائل دفع متعددة، وواجهة سهلة الاستخدام باللغة العربية.",
          category: "تجارة",
          image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
          authorId: inventor2.id,
          goal: 180000,
          raised: 72000,
          daysLeft: 20,
          status: "active",
        },
      ])
      .onConflictDoNothing();

    console.log("✅ Projects created");
  }

  console.log("🎉 Seeding completed!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});
