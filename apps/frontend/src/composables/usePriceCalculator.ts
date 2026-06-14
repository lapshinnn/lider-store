/**
 * Калькулятор стоимости услуг
 * Цены за единицу для каждого типа услуги
 */

export interface CalculatorItem {
  serviceName: string
  unit: string          // единица измерения: м², шт, кг, м³, л, точка
  pricePerUnit: number  // цена за единицу
  icon: string
}

export interface CalculatorResult {
  serviceName: string
  unit: string
  quantity: number
  pricePerUnit: number
  subtotal: number
  installation: number  // стоимость установки/работ (0 если без)
  total: number
}

// Справочник цен
export const PRICE_LIST: CalculatorItem[] = [
  { serviceName: 'Кирпич и блоки', unit: 'м²', pricePerUnit: 2500, icon: '🧱' },
  { serviceName: 'Цемент и сухие смеси', unit: 'мешок', pricePerUnit: 400, icon: '🏗️' },
  { serviceName: 'Металлопрокат', unit: 'кг', pricePerUnit: 120, icon: '⚙️' },
  { serviceName: 'Древесные материалы', unit: 'м³', pricePerUnit: 25000, icon: '🪵' },
  { serviceName: 'Краски и лаки', unit: 'л', pricePerUnit: 600, icon: '🎨' },
  { serviceName: 'Электрика', unit: 'точка', pricePerUnit: 1500, icon: '💡' },
  { serviceName: 'Потолки', unit: 'м²', pricePerUnit: 800, icon: '🏠' },
  { serviceName: 'Пластиковые окна', unit: 'шт', pricePerUnit: 12000, icon: '🪟' },
  { serviceName: 'Теплоизоляция', unit: 'м²', pricePerUnit: 1200, icon: '🔥' },
]

// Коэффициент стоимости установки/работ (доля от стоимости материалов)
const INSTALLATION_RATIO: Record<string, number> = {
  'Кирпич и блоки': 0.5,
  'Цемент и сухие смеси': 0,
  'Металлопрокат': 0,
  'Древесные материалы': 0,
  'Краски и лаки': 0.3,
  'Электрика': 0.7,
  'Потолки': 0.5,
  'Пластиковые окна': 0.4,
  'Теплоизоляция': 0.4,
}

// Дополнительные опции
export interface CalculatorOptions {
  withInstallation: boolean  // с установкой/работами
  urgent: boolean            // срочный заказ (+20%)
}

export const DEFAULT_OPTIONS: CalculatorOptions = {
  withInstallation: true,
  urgent: false,
}

export function findPriceItem(serviceName: string): CalculatorItem | undefined {
  return PRICE_LIST.find(p => p.serviceName === serviceName)
}

export function calculate(
  serviceName: string,
  quantity: number,
  options: CalculatorOptions = DEFAULT_OPTIONS
): CalculatorResult {
  const item = findPriceItem(serviceName)
  if (!item) {
    return {
      serviceName,
      unit: '',
      quantity: 0,
      pricePerUnit: 0,
      subtotal: 0,
      installation: 0,
      total: 0,
    }
  }

  const subtotal = Math.round(item.pricePerUnit * quantity)
  let installation = 0
  if (options.withInstallation && INSTALLATION_RATIO[serviceName]) {
    installation = Math.round(subtotal * INSTALLATION_RATIO[serviceName])
  }
  let total = subtotal + installation
  if (options.urgent) {
    total = Math.round(total * 1.2)
  }

  return {
    serviceName,
    unit: item.unit,
    quantity,
    pricePerUnit: item.pricePerUnit,
    subtotal,
    installation,
    total,
  }
}

export function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽'
}