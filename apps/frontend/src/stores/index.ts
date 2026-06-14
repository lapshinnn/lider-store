import { defineStore } from 'pinia'
import { authService } from '@/services/auth'

// Синхронное восстановление сессии из localStorage
function restoreSession(): { user: any; token: string | null } | null {
  try {
    const data = localStorage.getItem('mock_session')
    if (data) {
      const parsed = JSON.parse(data)
      if (parsed?.user) {
        return {
          user: parsed.user,
          token: parsed.token || localStorage.getItem('jwt_token')
        }
      }
    }
  } catch (e) {}
  return null
}

function loadFromStorage() {
  try {
    const saved = localStorage.getItem('siteSettings')
    if (saved) {
      const data = JSON.parse(saved)
      // Мержим services: добавляем из defaults те услуги, которых нет в сохранённых
      if (Array.isArray(data.services) && Array.isArray(defaults.services)) {
        const savedNames = new Set(data.services.map((s: any) => s.name))
        for (const def of defaults.services) {
          if (!savedNames.has(def.name)) {
            data.services.push(def)
          }
        }
      }
      return data
    }
  } catch (e) {}
  return null
}

const defaults = {
  homepageTitle: 'Строительный магазин "Лидер"',
  homepageSubtitle: 'Качественные материалы для вашего дома',
  heroTagline: 'Загородная жизнь с комфортом от 500 000 ₽ с доставкой по всей России',
  heroImage: null,
  sliderImages: ['/images/slide1.jpg', '/images/slide2.jpg', '/images/slide3.jpg', '/images/slide4.jpg'],
  advantages: [
    { title: 'Оригинальные решения', text: 'Большинство решений на рынке создаём мы — другие компании лишь повторяют их. Мы искренне считаем, что оригинал лучше копии.', image: '/images/carousel/7856875654674.jpg' },
    { title: 'Крупнейшее производство в России', text: 'Более 14 лет на рынке, свыше 300 сотрудников и производственные площади более 12 000 м². Развиваем малоэтажное строительство и создаём готовые решения.', image: '/images/carousel/4545765.jpg' },
    { title: 'Индивидуальный подход', text: 'Разрабатываем проект с учётом всех пожеланий клиента. Учитываем особенности участка, климата и бюджета.', image: '/images/carousel/98.jpg' },
    { title: 'Работаем по всей России', text: 'От Калининграда до Владивостока. Оперативная доставка материалов и выезд бригады на объект в любой регион.', image: '/images/carousel/09.jpg' },
    { title: 'Гарантия качества', text: 'До 5 лет гарантии на все виды работ. Прозрачная смета без скрытых платежей. Официальный договор.', image: '/images/carousel/987.jpg' },
    { title: 'Собственное производство материалов', text: 'Контролируем весь цикл обработки древесины — от заготовки до готовых элементов. Это гарантирует стабильное качество и независимость от поставщиков.', image: '/images/carousel/231.jpg' },
    { title: 'Экологичность и безопасность', text: 'Используем только сертифицированные материалы. Все дома соответствуют строгим экологическим стандартам.', image: '/images/carousel/76.jpg' }
  ],
  services: [
    {
      name: 'Кирпич и блоки',
      description: 'Керамический, силикатный, газобетонные блоки',
      icon: '🧱',
      image: '/images/carousel/кирпичи.jpg',
      detailedDescription: 'Предлагаем широкий ассортимент стеновых материалов для строительства любой сложности. В нашем каталоге представлен керамический кирпич марок М100-М300 различных оттенков и фактур, силикатный кирпич для внутренних и наружных работ, а также газобетонные блоки автоклавного твердения. Все материалы сертифицированы и соответствуют ГОСТ. Мы сотрудничаем только с проверенными производителями, гарантируя стабильное качество и геометрию каждого изделия.',
      features: [
        'Керамический кирпич: полнотелый и пустотелый, М100-М300',
        'Силикатный кирпич: одинарный, полуторный, цветной',
        'Газобетонные блоки: D400-D600, толщина 100-400 мм',
        'Кладка с доставкой на объект и выгрузкой',
        'Сопутствующие материалы: кладочная сетка, перемычки'
      ]
    },
    {
      name: 'Цемент и сухие смеси',
      description: 'Цемент, штукатурки, шпаклевки, клеи',
      icon: '🏗️',
      image: '/images/cement.jpg.png',
      detailedDescription: 'Огромный выбор сухих строительных смесей и цемента от ведущих российских и зарубежных производителей. У нас вы найдёте цемент марок М400 и М500, универсальные и специализированные штукатурные смеси, финишные и стартовые шпаклёвки, плиточные клеи для внутренних и наружных работ, затирки и грунтовки. Подберём состав под любую задачу: от чернового выравнивания до финишной отделки.',
      features: [
        'Цемент М400, М500 — фасованный 25/50 кг',
        'Штукатурки: гипсовые, цементно-песчаные, декоративные',
        'Шпаклёвки: старт, финиш, универсал',
        'Плиточные клеи: для керамогранита, мозаики, термостойкие',
        'Грунтовки: глубокого проникновения, бетоноконтакт'
      ]
    },
    {
      name: 'Металлопрокат',
      description: 'Арматура, профнастил, трубы, листы',
      icon: '⚙️',
      image: '/images/metal.jpg.jpg',
      detailedDescription: 'Реализуем полный спектр металлопроката для строительных и производственных нужд. В наличии арматура всех диаметров (6-40 мм) классов А400 и А500С, горячекатаный и холоднокатаный лист, профильные и круглые трубы, швеллер, уголок, двутавровая балка. Также предлагаем профнастил для кровли и заборов различных марок. Вся продукция сертифицирована и соответствует ГОСТ.',
      features: [
        'Арматура А400/А500С ⌀6-40 мм',
        'Лист: горячекатаный, холоднокатаный, оцинкованный',
        'Трубы профильные 15х15 — 100х100',
        'Трубы круглые ВГП и электросварные',
        'Профнастил: С8, С21, НС35, Н60'
      ]
    },
    {
      name: 'Древесные материалы',
      description: 'Доска, фанера, ДСП, ОСБ плиты',
      icon: '🪵',
      image: '/images/wood.jpg.jpg',
      detailedDescription: 'Предлагаем качественные древесные материалы для строительства и отделки. В ассортименте обрезная и необрезная доска из хвойных пород (сосна, ель), влагостойкая фанера разных сортов, ДСП и ОСБ плиты, а также вагонка, блок-хаус, имитация бруса для внутренней и внешней отделки. Все материалы имеют необходимые сертификаты и соответствуют экологическим нормам.',
      features: [
        'Доска обрезная/необрезная, брус, брусок',
        'Фанера: ФК, ФСФ, ламинированная',
        'ОСБ-3, ОСБ-4 разной толщины',
        'ДСП, ДВП, МДФ',
        'Вагонка, блок-хаус, имитация бруса'
      ]
    },
    {
      name: 'Краски и лаки',
      description: 'Краски, грунтовки, эмали, лаки всех видов',
      icon: '🎨',
      image: '/images/paint.jpg.jpg',
      detailedDescription: 'Большой выбор лакокрасочных материалов для внутренних и наружных работ. В каталоге представлены акриловые, алкидные, масляные краски, эмали ПФ, лаки по дереву и металлу, грунтовки, антисептики и пропитки. Работаем с ведущими производителями, гарантируем свежесть продукции и точное соответствие цветов по каталогам RAL и NCS. Подберём оптимальное покрытие для любых поверхностей и условий эксплуатации.',
      features: [
        'Краски: акриловые, алкидные, латексные, силиконовые',
        'Эмали: ПФ-115, ПФ-266, глянцевые, матовые',
        'Лаки: паркетный, яхтный, мебельный, декоративный',
        'Грунтовки, антисептики, пропитки, олифа',
        'Колеровка в любой цвет по RAL'
      ]
    },
    {
      name: 'Электрика',
      description: 'Провода, розетки, выключатели, осветительные приборы',
      icon: '💡',
      image: '/images/electric.jpg.jpg',
      detailedDescription: 'Комплексное обеспечение электротехническими товарами для строительства и ремонта. В наличии кабельно-проводниковая продукция (ВВГ, ПВС, ШВВП), монтажные коробки, автоматические выключатели, УЗО, распределительные щиты. Широкий выбор розеток и выключателей — от базовых до дизайнерских серий. Лампы и светильники для любых помещений: точечные, линейные, трековые системы.',
      features: [
        'Кабель ВВГ, ВВГнг, ПВС, ШВВП',
        'Автоматика: автоматы, УЗО, дифавтоматы',
        'Розетки, выключатели, рамки',
        'Светильники: точечные, люстры, бра, трековые',
        'Кабель-каналы, гофра, монтажные коробки'
      ]
    },
    {
      name: 'Потолки',
      description: 'Натяжные потолки, гипсокартон, профили, подвесные системы',
      icon: '🏠',
      image: '/images/ceiling.jpg.jpg',
      detailedDescription: 'Всё для монтажа потолочных конструкций — от натяжных потолков до сложных подвесных систем. Предлагаем плёночные и тканевые натяжные потолки с установкой, гипсокартонные листы ГКЛ, ГВЛ, влагостойкие варианты. Комплектующие для каркасов: профили CD/UD, направляющие, подвесы, саморезы. Выполняем замеры и монтаж, даём гарантию на работы до 5 лет.',
      features: [
        'Натяжные потолки: матовые, глянцевые, сатиновые',
        'Тканевые потолки: бесшовные, дизайнерские',
        'Гипсокартон: ГКЛ, ГКЛВ, ГВЛ',
        'Профили: направляющие, стоечные, потолочные',
        'Монтаж: замер, установка, гарантия'
      ]
    },
    {
      name: 'Пластиковые окна',
      description: 'Установка и ремонт пластиковых окон, подоконников, отливов',
      icon: '🪟',
      image: '/images/carousel/окно.jpg',
      detailedDescription: 'Профессиональная установка и обслуживание пластиковых окон от эконом до премиум-класса. Используем профильные системы REHAU и VEKA, стеклопакеты 1-3 камерные с энергосберегающим напылением. Также устанавливаем подоконники (ПВХ, искусственный камень, дерево), отливы, москитные сетки. Выполняем ремонт и регулировку окон любой сложности. Работаем с гарантией, в удобное для вас время.',
      features: [
        'Окна ПВХ профиль REHAU / VEKA',
        'Стеклопакеты: 1-камерные, 2-камерные, энергосберегающие',
        'Подоконники: ПВХ, камень, дерево',
        'Отливы, москитные сетки, жалюзи',
        'Ремонт и регулировка окон'
      ]
    },
    {
      name: 'Теплоизоляция',
      description: 'Утепление стен, кровли, фундамента, перекрытий',
      icon: '🔥',
      image: '/images/teplo.jpg',
      detailedDescription: 'Профессиональные услуги по теплоизоляции жилых и коммерческих объектов. Выполняем утепление стен (внутреннее и наружное), кровли, фундамента, цоколя и перекрытий. Используем современные материалы: минеральную вату, экструдированный пенополистирол (XPS), PIR-плиты, напыляемый пенополиуретан (ППУ). Проводим тепловизионное обследование до и после работ — вы видите результат. Индивидуальный подбор материалов с учётом климатической зоны, типа стен и бюджета.',
      features: [
        'Утепление фасадов: «мокрый фасад», вентилируемый',
        'Утепление кровли: скатной и плоской',
        'Утепление фундамента и цоколя XPS/ППУ',
        'Тепловизионное обследование с отчётом',
        'Гарантия на работы до 3 лет, на материалы до 50 лет'
      ]
    }
  ],
  aboutPage: {
    title: 'О компании ООО "Лидер"',
    subtitle: 'Более 10 лет на рынке строительных материалов',
    historyText: 'ООО "Лидер" была основана в 2013 году с целью предоставления качественных строительных материалов жителям Владимира и области. За это время мы зарекомендовали себя как надежный партнер для частных застройщиков и крупных строительных компаний.'
  },
  servicesPage: {
    title: 'Наши услуги',
    subtitle: 'Полный спектр услуг для строительства и ремонта'
  },
  contactsPage: {
    title: 'Контакты',
    subtitle: 'Свяжитесь с нами удобным для вас способом',
    address: 'г. Владимир, Мещёрская ул., д. 1, офис 4',
    phone1: '+7 (4922) 12-34-56',
    phone2: '+7 (900) 123-45-67',
    email1: 'info@lider-vladimir.ru',
    email2: 'zakaz@lider-vladimir.ru',
    workHours: 'Пн-Пт: 8:00 - 19:00\nСб: 9:00 - 16:00\nВс: выходной'
  }
}

export const store = defineStore('main', {
  state: () => {
    // Синхронное восстановление сессии
    const session = restoreSession()
    // Загружаем из localStorage при инициализации state
    const saved = loadFromStorage()
    return {
      user: session?.user || null as any,
      token: session?.token || localStorage.getItem('jwt_token') || null as string | null,
      orders: [] as any[],
      siteSettings: saved || JSON.parse(JSON.stringify(defaults))
    }
  },
  getters: {
    // Всегда возвращает siteSettings, но с fallback на defaults для отсутствующих полей
    safeSettings: (state) => {
      const s = state.siteSettings || {}
      // Глубокое слияние: если поля нет в siteSettings, подставляем из defaults
      return {
        homepageTitle: s.homepageTitle ?? defaults.homepageTitle,
        homepageSubtitle: s.homepageSubtitle ?? defaults.homepageSubtitle,
        heroTagline: s.heroTagline ?? defaults.heroTagline,
        heroImage: s.heroImage ?? defaults.heroImage,
        sliderImages: s.sliderImages ?? defaults.sliderImages,
        advantages: s.advantages ?? defaults.advantages,
        services: s.services ?? defaults.services,
        aboutPage: s.aboutPage ?? defaults.aboutPage,
        servicesPage: s.servicesPage ?? defaults.servicesPage,
        contactsPage: s.contactsPage ?? defaults.contactsPage
      }
    }
  },
  actions: {
    login (user: any, token?: string) {
      this.user = user
      if (token) {
        this.token = token
        localStorage.setItem('jwt_token', token)
      }
    },

    isAdmin () {
      return this.user && this.user.role === 'admin'
    },

    async logout () {
      this.user = null
      this.token = null
      localStorage.removeItem('jwt_token')
      authService.logout()
    },

    async checkAuth () {
      if (this.token && !this.user) {
        try {
          const data = await authService.getMe()
          if (data && data.user) {
            this.user = data.user
          } else {
            await this.logout()
          }
        } catch {
          await this.logout()
        }
      }
    },

    // Сброс всех настроек на заводские значения по умолчанию
    resetSiteSettings () {
      localStorage.removeItem('siteSettings')
      this.siteSettings = { ...defaults }
    },

    // Сохраняет ВСЕ настройки и пишет в localStorage
    updateSiteSettings (settings: any) {
      // Полностью заменяем siteSettings новыми данными
      this.siteSettings = settings
      try {
        localStorage.setItem('siteSettings', JSON.stringify(settings))
      } catch (e) {
        alert('⚠️ Не удалось сохранить настройки. Слишком большие картинки.')
      }
    },

    // Загружает из localStorage в store (реактивно)
    loadSiteSettings () {
      const saved = loadFromStorage()
      if (saved) {
        this.siteSettings = saved
      } else {
        this.siteSettings = { ...defaults }
      }
    },

    addOrder (order: any): boolean {
      // СТРОГАЯ валидация телефона в единой точке
      if (order.phone) {
        const digits = order.phone.replace(/\D/g, '')
        let raw = digits
        // Отбрасываем 7 или 8 в начале если длина 11
        if (raw.length === 11 && (raw[0] === '7' || raw[0] === '8')) raw = raw.slice(1)
        // Проверка: должно быть ровно 10 цифр
        if (raw.length !== 10) {
          return false
        }
        // Первая цифра 3-9
        if (!/^[3-9]/.test(raw)) {
          return false
        }
        // Запрет повторов
        if (/^(\d)\1{9}$/.test(raw)) {
          return false
        }
        // Запрет последовательностей
        const BAD = ['1234567890','9876543210','0123456789','0987654321']
        if (BAD.includes(raw)) {
          return false
        }
      }
      const newOrder = { id: Date.now(), type: 'order', ...order, createdAt: new Date().toLocaleString('ru-RU'), status: 'new' }
      this.orders.unshift(newOrder)
      try { localStorage.setItem('orders', JSON.stringify(this.orders)) } catch (e) {}
      return true
    },

    loadOrders () {
      try {
        const saved = localStorage.getItem('orders')
        if (saved) { this.orders = JSON.parse(saved) }
      } catch (e) {}
    },

    updateOrderStatus (orderId: number, status: string) {
      const order = this.orders.find((o: any) => o.id === orderId)
      if (order) {
        order.status = status
        try { localStorage.setItem('orders', JSON.stringify(this.orders)) } catch (e) {}
      }
    }
  }
})