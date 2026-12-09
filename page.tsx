"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  FileText,
  GraduationCap,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  Palette,
  PenLine,
  Phone,
  Quote,
  ShoppingBag,
  Sparkles,
  Workflow,
  ZoomIn,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const PHONE_DISPLAY = "+7 (904) 783-66-42";
const PHONE_HREF = "tel:+79047836642";
const EMAIL = "Katya.nut@yandex.ru";
const EMAIL_HREF = "mailto:Katya.nut@yandex.ru";

const NAV_LINKS = [
  { href: "#services", label: "Чем помогу" },
  { href: "#process", label: "Как работаю" },
  { href: "#experience", label: "Опыт" },
  { href: "#tools", label: "Инструменты" },
  { href: "#tasks", label: "Задачи" },
  { href: "#examples", label: "Работы" },
  { href: "#about", label: "Обо мне" },
];

const HERO_CHIPS = ["AI-маркетинг", "Процессы", "Контент", "Аналитика"];

const SERVICES = [
  {
    icon: Sparkles,
    title: "AI-маркетинг и нейросети",
    text: "Подбираю сценарии применения ИИ под задачи бизнеса: промпты, цепочки и шаблоны для повторяющихся задач — чтобы рутинное делалось быстрее, а качество не страдало.",
    featured: true,
    tag: "Основное направление",
  },
  {
    icon: PenLine,
    title: "Маркетинговые материалы",
    text: "Контент-планы, офферы, гипотезы, рекламные идеи и презентации — материалы, которые можно использовать сразу, а не переделывать.",
  },
  {
    icon: ListChecks,
    title: "Систематизация работы",
    text: "Регламенты, чек-листы, инструкции и обучающие материалы — чтобы команда работала по единому стандарту.",
  },
  {
    icon: ShoppingBag,
    title: "Карточки для маркетплейсов",
    text: "Структура, тексты и идеи визуальной подачи товара — чтобы карточка отвечала на вопросы покупателя.",
  },
  {
    icon: Palette,
    title: "Креативы для бьюти-мастеров",
    text: "Идеи и тексты для публикаций, акций и объявлений, а также визуальные материалы для мастеров и студий красоты.",
    blush: true,
  },
  {
    icon: BarChart3,
    title: "Маркетинг и аналитика",
    text: "Медиапланы, контроль запуска кампаний, контроль бюджета и анализ показателей — чтобы решения опирались на цифры.",
  },
  {
    icon: Workflow,
    title: "CRM и проектное управление",
    text: "Настройка воронок и автоматизаций в amoCRM.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Погружаюсь в задачу",
    text: "Уточняю цель и то, каким должен быть результат.",
  },
  {
    n: "02",
    title: "Анализирую",
    text: "Смотрю на аудиторию, процессы и исходные данные.",
  },
  {
    n: "03",
    title: "Готовлю решение",
    text: "Стратегия, материалы, шаблоны или рабочий процесс.",
  },
  {
    n: "04",
    title: "Передаю результат",
    text: "С понятными инструкциями и критериями оценки.",
  },
];

const STATS = [
  {
    value: "11,5",
    label: "года общего опыта — управленческие, проектные и маркетинговые роли",
  },
  {
    value: "7",
    label: "человек в команде под моим управлением",
  },
  {
    value: "3",
    label: "сферы: IT/digital, HoReCa и event",
  },
];

const FACTS = [
  "Руководитель аккаунт- и производственного отдела в IT/digital-консалтинге",
  "Управление командой из 7 человек",
  "Маркетинговое планирование: медиапланы, гипотезы, офферы и KPI",
  "Бюджеты, план-факт, CPL, CR, ROI и NPS",
  "Аудит креативов и лендингов, A/B-тесты",
  "Настройка amoCRM: сегменты, воронки и автоматизации",
  "Чек-листы, регламенты, обучение и онбординг команды",
  "Проектное управление в digital и многолетний управленческий опыт в HoReCa и event",
];

const TOOL_GROUPS = [
  {
    icon: Sparkles,
    title: "Нейросети и ИИ-сервисы",
    items: ["ChatGPT", "Qwen", "Z.ai", "Design Arena", "Arena AI"],
  },
  {
    icon: BarChart3,
    title: "Маркетинг и аналитика",
    items: ["amoCRM", "Яндекс.Директ", "Calltouch", "UIS"],
  },
  {
    icon: FileText,
    title: "Таблицы и документы",
    items: ["Google Sheets", "Excel", "MS Office"],
  },
];

const VISUAL_EXAMPLES = [
  {
    src: "/images/example-marketplace-card.png",
    alt: "Пример формата: карточка товара для маркетплейса — настольная лампа",
    title: "Карточка товара для маркетплейса",
    text: "Визуальная подача товара: аккуратная композиция, акцент на продукте, стилистика под площадку и её требования.",
    width: 1024,
    height: 1536,
    imgPosition: "object-top",
  },
  {
    src: "/images/example-sport-bag-card.jpg",
    alt: "Пример формата: карточка товара для маркетплейса — спортивная сумка с иконками преимуществ и фотосеткой деталей",
    title: "Карточка товара с фотосеткой",
    text: "Иконки преимуществ и детальные фото — покупатель видит товар со всех сторон и быстрее принимает решение.",
    width: 736,
    height: 1104,
    imgPosition: "object-top",
  },
  {
    src: "/images/example-beauty.jpg",
    alt: "Пример формата: рекламный визуал для бьюти-мастера — серия карточек в формате карусели",
    title: "Креатив для бьюти-мастера",
    text: "Рекламный визуал для публикаций в формате карусели.",
    width: 1024,
    height: 1024,
    imgPosition: "object-center",
  },
  {
    src: "/images/example-browka-logos.png",
    alt: "Пример формата: варианты логотипа и фирменные цвета в едином стиле",
    title: "Брендбук и рекомендации для бизнеса",
    text: "Понятная структура, место под ваш контент и фирменный стиль.",
    width: 949,
    height: 597,
    imgPosition: "object-center",
  },
  {
    src: "/images/example-brows-guide.jpg",
    alt: "Пример формата: beauty-гайд для соцсетей — инфографика о формах бровей с фотографиями и подписями",
    title: "Beauty-гайд для соцсетей",
    text: "Подборки и тренды в формате карусели: чистая типографика, понятная структура и акценты под вашу нишу.",
    width: 736,
    height: 1303,
    imgPosition: "object-top",
  },
  {
    src: "/images/example-recipe-infographic.jpg",
    alt: "Пример формата: инфографика рецепта с ингредиентами и пошаговым планом приготовления",
    title: "Инфографика для соцсетей и блога",
    text: "Рецепты, гайды и инструкции: понятная пошаговая структура — удобно читать и сохранять.",
    width: 736,
    height: 1104,
    imgPosition: "object-top",
  },
  {
    src: "/images/example-perfume-product.jpg",
    alt: "Пример формата: предметный визуал парфюма на светлом фоне",
    title: "Предметный визуал для товара",
    text: "Чистая композиция с акцентом на продукте — для маркетплейса, сайта и рекламы.",
    width: 735,
    height: 415,
    imgPosition: "object-center",
  },
  {
    src: "/images/example-route-map.jpg",
    alt: "Пример формата: иллюстрированная карта туристического маршрута Золотое кольцо России",
    title: "Иллюстрированная карта маршрута",
    text: "Атмосферный визуал для туризма и событий: маршрут, главные точки и настроение места.",
    width: 735,
    height: 415,
    imgPosition: "object-left",
  },
];

const TASK_EXAMPLES = [
  "Нужно внедрить ИИ в регулярную работу маркетинга",
  "Нужны чек-листы и инструкции, чтобы команда работала по единому стандарту",
  "Нужно подготовить презентацию или обучающий материал",
  "Нужно оформить карточку товара для маркетплейса",
  "Нужны идеи и креативы для продвижения бьюти-услуг",
  "Нужно разобраться с воронкой, CRM или маркетинговыми показателями",
];

function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-medium italic text-primary">{children}</em>;
}

function SectionHeading({
  overline,
  title,
  intro,
  className,
}: {
  overline: string;
  title: ReactNode;
  intro?: string;
  className?: string;
}) {
  return (
    <FadeIn className={className}>
      <div className="max-w-2xl">
        <span className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
          {overline}
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {intro ? (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {intro}
          </p>
        ) : null}
      </div>
    </FadeIn>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <Wrap className="flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5"
          aria-label="Екатерина Бабушкина — на главную"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary font-serif text-base font-semibold italic text-primary-foreground">
            ЕБ
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-bold tracking-tight">Екатерина Бабушкина</span>
            <span className="text-[11px] text-muted-foreground">
              AI-маркетолог · проектный менеджер
            </span>
          </span>
        </a>

        <nav aria-label="Навигация по разделам" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <a href="#contacts">Обсудить задачу</a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Открыть меню"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto">
              <SheetTitle className="text-base font-bold">Меню</SheetTitle>
              <SheetDescription className="sr-only">
                Навигация по разделам сайта и контакты
              </SheetDescription>
              <nav aria-label="Мобильная навигация" className="mt-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 border-t border-border pt-6">
                <Button asChild className="w-full">
                  <a href="#contacts" onClick={() => setOpen(false)}>
                    Обсудить задачу
                  </a>
                </Button>
                <div className="mt-4 flex flex-col gap-2 text-sm">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-2 font-semibold hover:text-primary"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    {PHONE_DISPLAY}
                  </a>
                  <a
                    href={EMAIL_HREF}
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
                  >
                    <Mail className="h-4 w-4 text-primary" />
                    {EMAIL}
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Wrap>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-64 h-72 w-72 rounded-full bg-blush/50 blur-3xl"
      />

      <Wrap className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
        <div>
          <FadeIn>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              AI-маркетолог · маркетолог · проектный менеджер
            </span>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              Маркетинг, который работает <Accent>системно</Accent>. ИИ — чтобы
              быстрее и эффективнее
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Помогаю бизнесу выстраивать маркетинг и процессы: от гипотез и
              контента до CRM, обучения команды и материалов, созданных с
              помощью нейросетей
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {HERO_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-2 rounded-full border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground/80"
                >
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {chip}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-7 text-base">
                <a href="#contacts">Обсудить задачу</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 bg-card px-7 text-base hover:bg-muted hover:text-foreground"
              >
                <a href="#services">Посмотреть, чем могу помочь</a>
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.25}>
            <p className="mt-5 text-sm text-muted-foreground">
              Отвечаю лично на все обращения — по телефону и по почте
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.15} className="relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-3 rotate-2 rounded-[2.5rem] bg-gradient-to-br from-primary/20 via-blush/50 to-primary/10 sm:-inset-4"
            />
            <Image
              src="/images/ekaterina-hero.png"
              alt="Екатерина Бабушкина — AI-маркетолог, маркетолог и проектный менеджер"
              width={1296}
              height={1213}
              priority
              className="relative aspect-square w-full rounded-[2rem] border border-border/70 object-cover shadow-2xl"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-border/60 bg-card/90 p-3.5 shadow-lg backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[19rem]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-snug">
                <span className="text-sm font-bold">Нижний Новгород</span>
                <span className="text-xs text-muted-foreground">
                  удалённо · гибрид · проектная работа
                </span>
              </span>
            </div>
          </div>
        </FadeIn>
      </Wrap>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <Wrap>
        <SectionHeading
          overline="Чем помогу"
          title={
            <>
              Задачи «на словах» — в <Accent>понятную систему</Accent>
            </>
          }
          intro="Гипотезы, запуски, контент, процессы и измеримые результаты. ИИ использую не ради моды, а как рабочий инструмент для ускорения маркетинга и рутины."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            if (service.featured) {
              return (
                <FadeIn key={service.title} className="md:col-span-2 lg:col-span-3">
                  <div className="relative overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground shadow-lg shadow-primary/25 sm:p-8">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -bottom-20 right-32 h-40 w-40 rounded-full bg-blush/30 blur-2xl"
                    />
                    <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-xl font-bold">{service.title}</h3>
                          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                            {service.tag}
                          </span>
                        </div>
                        <p className="mt-2.5 max-w-3xl leading-relaxed text-primary-foreground/85">
                          {service.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              );
            }

            return (
              <FadeIn key={service.title} delay={Math.min(index * 0.04, 0.2)}>
                <div className="group h-full rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl transition-colors",
                      service.blush
                        ? "bg-blush text-blush-foreground"
                        : "bg-accent text-accent-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold leading-snug">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Wrap>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="border-y border-border/60 bg-muted/40 py-16 sm:py-24">
      <Wrap>
        <SectionHeading
          overline="Как работаю"
          title={
            <>
              Понятный процесс — <Accent>от задачи до результата</Accent>
            </>
          }
        />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <FadeIn key={step.n} delay={index * 0.06}>
              <li className="relative h-full rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md">
                <span
                  aria-hidden
                  className="font-serif text-4xl font-semibold italic text-primary/70"
                >
                  {step.n}
                </span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </li>
            </FadeIn>
          ))}
        </ol>

        <FadeIn delay={0.1}>
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-primary/25 bg-accent/50 p-5 sm:items-center sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" />
            </span>
            <p className="text-sm leading-relaxed sm:text-base">
              Нейросети заметно ускоряют работу, но финальные решения
              принимаются с учётом контекста, задач бизнеса и проверки
              результата.
            </p>
          </div>
        </FadeIn>
      </Wrap>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <Wrap>
        <SectionHeading
          overline="Опыт и экспертиза"
          title={
            <>
              Опыт, который <Accent>видно в работе</Accent>
            </>
          }
          intro="Управленческие, проектные и маркетинговые роли — в IT и digital-консалтинге, HoReCa и event."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            {STATS.map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 0.05}>
                <div className="rounded-2xl border bg-card p-6">
                  <p className="font-serif text-5xl font-semibold italic text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.1}>
            <ul className="h-full rounded-2xl border bg-card p-3 sm:p-4">
              {FACTS.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-muted/70"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed sm:text-base">{fact}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-primary/25 bg-accent/50 p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <p className="font-bold">Обучение: «Специалист по нейросетям»</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Сейчас прохожу обучение по этой программе — знания сразу
                применяю в рабочих задачах.
              </p>
            </div>
            <Badge
              variant="secondary"
              className="shrink-0 border border-primary/20 bg-primary/10 text-primary hover:bg-primary/10"
            >
              В процессе
            </Badge>
          </div>
        </FadeIn>
      </Wrap>
    </section>
  );
}

function Tools() {
  return (
    <section id="tools" className="border-y border-border/60 bg-muted/40 py-16 sm:py-24">
      <Wrap>
        <SectionHeading
          overline="Инструменты"
          title={
            <>
              Чем я <Accent>пользуюсь в работе</Accent>
            </>
          }
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TOOL_GROUPS.map((group, index) => {
            const Icon = group.icon;
            return (
              <FadeIn key={group.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border bg-card p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-bold leading-snug">{group.title}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-muted px-3.5 py-1.5 text-sm font-medium text-foreground/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.1}>
          <p className="mt-6 text-sm text-muted-foreground">
            Рабочие инструменты, которые использую в проектах. Подбираю под
            задачу и команду — список дополняется.
          </p>
        </FadeIn>
      </Wrap>
    </section>
  );
}

function Tasks() {
  return (
    <section id="tasks" className="py-16 sm:py-24">
      <Wrap>
        <SectionHeading
          overline="Примеры задач"
          title={
            <>
              С какими запросами <Accent>можно обратиться</Accent>
            </>
          }
          intro="Это примеры форматов задач, а не кейсы и не обещанные результаты. Если узнали свою ситуацию — напишите."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TASK_EXAMPLES.map((task, index) => (
            <FadeIn key={task} delay={Math.min(index * 0.04, 0.2)}>
              <a
                href="#contacts"
                className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
              >
                <Quote aria-hidden className="h-5 w-5 text-primary/40" />
                <p className="mt-3 flex-1 font-medium leading-relaxed text-foreground/90">
                  «{task}»
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Обсудить похожую задачу
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

function Examples() {
  const [openExampleIndex, setOpenExampleIndex] = useState<number | null>(null);
  const selectedExample =
    openExampleIndex === null ? null : VISUAL_EXAMPLES[openExampleIndex];

  const openExample = (index: number) => setOpenExampleIndex(index);

  const handleExampleKeyDown = (
    event: React.KeyboardEvent<HTMLElement>,
    index: number
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openExample(index);
    }
  };

  return (
    <section id="examples" className="py-16 sm:py-24">
      <Wrap>
        <SectionHeading
          overline="Примеры работ"
          title={
            <>
              Как могут выглядеть <Accent>материалы</Accent>
            </>
          }
          intro="Демонстрационные варианты и кейсы клиентов: готовые материалы делаю под вашу задачу и фирменный стиль."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {VISUAL_EXAMPLES.map((example, index) => (
            <FadeIn key={example.src} delay={index * 0.05}>
              <figure
                role="button"
                tabIndex={0}
                aria-label={`Открыть пример: ${example.title}`}
                aria-haspopup="dialog"
                onClick={() => openExample(index)}
                onKeyDown={(event) => handleExampleKeyDown(event, index)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="relative overflow-hidden md:aspect-[4/3]">
                  <Image
                    src={example.src}
                    alt={example.alt}
                    width={example.width}
                    height={example.height}
                    className={cn(
                      "h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] md:h-full md:object-cover",
                      example.imgPosition
                    )}
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-primary/0 p-3 opacity-0 transition-all duration-300 group-hover:bg-primary/10 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      Увеличить
                    </span>
                  </div>
                </div>
                <figcaption className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="inline-flex w-fit items-center rounded-full border border-primary/25 bg-accent px-3 py-1 text-xs font-semibold text-primary">
                    Пример формата
                  </span>
                  <h3 className="mt-3 text-base font-bold leading-snug">{example.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {example.text}
                  </p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <p className="mt-6 text-sm text-muted-foreground">
            Нажмите на любой пример, чтобы рассмотреть его подробнее. Кроме
            визуала делаю и текстовую часть: описания товаров, структуру
            слайдов, тексты для публикаций и акций.
          </p>
        </FadeIn>
      </Wrap>

      <Dialog
        open={openExampleIndex !== null}
        onOpenChange={(open) => {
          if (!open) setOpenExampleIndex(null);
        }}
      >
        <DialogContent className="max-w-[calc(100vw-2rem)] gap-3 rounded-2xl p-3 sm:max-w-2xl sm:p-4 md:max-w-3xl">
          {selectedExample && (
            <>
              <div className="flex items-center justify-center overflow-hidden rounded-xl bg-muted">
                <Image
                  src={selectedExample.src}
                  alt={selectedExample.alt}
                  width={selectedExample.width}
                  height={selectedExample.height}
                  sizes="(max-width: 768px) 92vw, 768px"
                  className="h-auto max-h-[68vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="px-1 pb-1">
                <span className="inline-flex w-fit items-center rounded-full border border-primary/25 bg-accent px-3 py-1 text-xs font-semibold text-primary">
                  Пример формата
                </span>
                <DialogTitle className="mt-2 text-base font-bold leading-snug">
                  {selectedExample.title}
                </DialogTitle>
                <DialogDescription className="mt-1.5 text-sm leading-relaxed">
                  {selectedExample.text}
                </DialogDescription>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-y border-border/60 bg-muted/40 py-16 sm:py-24">
      <Wrap className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading
            overline="Обо мне"
            title={
              <>
                Стратегия и практика — <Accent>в одних руках</Accent>
              </>
            }
          />
          <FadeIn delay={0.05}>
            <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Соединяю стратегическое мышление с практической реализацией:
                превращаю задачи, сформулированные «на словах», в понятную
                систему — гипотезы, запуски, контент и процессы с измеримыми
                результатами.
              </p>
              <p>
                Люблю ясные процессы и умею организовать работу команды: от
                постановки задач и регламентов до обучения и передачи готовых
                материалов с инструкциями.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="mt-7 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground">
                <MapPin className="h-4 w-4" />
                Нижний Новгород
              </span>
              {["Удалённо", "Гибрид", "Проектная работа"].map((format) => (
                <span
                  key={format}
                  className="rounded-full border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground/80"
                >
                  {format}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 -rotate-1 rounded-[2.5rem] bg-gradient-to-br from-blush/50 via-primary/10 to-primary/15"
            />
            <Image
              src="/images/workspace.png"
              alt="Рабочее пространство Екатерины Бабушкиной"
              width={1152}
              height={864}
              className="relative w-full rounded-[2rem] border border-border/70 object-cover shadow-xl"
            />
          </div>
        </FadeIn>
      </Wrap>
    </section>
  );
}

function Contacts() {
  return (
    <section id="contacts" className="py-16 sm:py-24">
      <Wrap>
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl shadow-primary/25 sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-blush/30 blur-2xl"
            />

            <div className="relative">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground/75">
                Контакты
              </span>
              <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Есть задача по маркетингу, нейросетям или процессам?{" "}
                <em className="font-serif font-medium italic">Давайте обсудим</em>
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-primary-foreground/85">
                Расскажите коротко о задаче — обсудим формат работы и следующий
                шаг. Отвечаю лично.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-13 w-full bg-white px-7 text-base text-primary hover:bg-white/90 sm:w-auto"
                >
                  <a href={PHONE_HREF}>
                    <Phone className="h-5 w-5" />
                    {PHONE_DISPLAY}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-13 w-full border-white/40 bg-white/10 px-7 text-base text-primary-foreground hover:bg-white/20 hover:text-primary-foreground sm:w-auto"
                >
                  <a href={EMAIL_HREF}>
                    <Mail className="h-5 w-5" />
                    {EMAIL}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Wrap>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-card/60">
      <Wrap className="flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-bold tracking-tight">Екатерина Бабушкина</p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            AI-маркетолог · маркетолог · проектный менеджер
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            Нижний Новгород · удалённо, гибрид, проекты
          </p>
        </div>

        <nav
          aria-label="Навигация в подвале"
          className="flex max-w-md flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-primary">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-1.5 text-sm">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary" />
            {PHONE_DISPLAY}
          </a>
          <a
            href={EMAIL_HREF}
            className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-4 w-4 text-primary" />
            {EMAIL}
          </a>
        </div>
      </Wrap>
      <div className="border-t border-border/60">
        <Wrap className="flex flex-col items-center justify-between gap-2 py-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Екатерина Бабушкина</p>
          <p>Маркетинг, нейросети и процессы — системно</p>
        </Wrap>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Process />
        <Experience />
        <Tools />
        <Tasks />
        <Examples />
        <About />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
