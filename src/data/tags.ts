import type { TagCategory } from '../types';

export const TAGS: Record<TagCategory, string[]> = {
    base: ['Carne Vermelha', 'Carne Branca', 'Peixe', 'Bacalhau', 'Vegetariano', 'Marisco'],
    side: ['Massa', 'Arroz', 'Batata', 'Salada', 'Legumes'],
    logistics: ['Rápido', 'Forno', 'Marmita', 'Fim-de-semana'],
    restrictions: ['Sem Glúten', 'Sem Lactose', 'Sem Frutos Secos', 'Picante', 'Com Natas'],
    style: ['Inverno', 'Verão', 'Pecado', 'Saudável']
};
