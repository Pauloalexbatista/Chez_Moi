import { collection, writeBatch, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Dish } from '../types';

const DISHES: Omit<Dish, 'id'>[] = [
    // Peixe & Marisco
    { name: 'Bacalhau à Brás', tags: { base: ['Bacalhau'], side: ['Batata'], logistics: ['Rápido'], restrictions: [], style: ['Saudável'] } },
    { name: 'Bacalhau com Natas', tags: { base: ['Bacalhau'], side: ['Batata'], logistics: ['Forno'], restrictions: ['Com Natas'], style: ['Pecado'] } },
    { name: 'Bacalhau à Gomes de Sá', tags: { base: ['Bacalhau'], side: ['Batata'], logistics: ['Forno'], restrictions: [], style: ['Saudável'] } },
    { name: 'Bacalhau à Lagareiro', tags: { base: ['Bacalhau'], side: ['Batata'], logistics: ['Forno'], restrictions: [], style: ['Inverno'] } },
    { name: 'Pataniscas de Bacalhau', tags: { base: ['Bacalhau'], side: ['Arroz'], logistics: ['Rápido'], restrictions: [], style: ['Verão'] } },
    { name: 'Arroz de Marisco', tags: { base: ['Marisco'], side: ['Arroz'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Pecado'] } },
    { name: 'Polvo à Lagareiro', tags: { base: ['Peixe'], side: ['Batata'], logistics: ['Forno'], restrictions: [], style: ['Inverno'] } },
    { name: 'Dourada Grelhada', tags: { base: ['Peixe'], side: ['Legumes'], logistics: ['Rápido'], restrictions: [], style: ['Saudável'] } },
    { name: 'Robalo ao Sal', tags: { base: ['Peixe'], side: ['Salada'], logistics: ['Forno'], restrictions: [], style: ['Saudável'] } },
    { name: 'Massada de Peixe', tags: { base: ['Peixe'], side: ['Massa'], logistics: ['Rápido'], restrictions: [], style: ['Inverno'] } },
    { name: 'Açorda de Camarão', tags: { base: ['Marisco'], side: ['Pão'], logistics: ['Rápido'], restrictions: [], style: ['Inverno'] } },
    { name: 'Cataplana de Peixe', tags: { base: ['Peixe'], side: ['Batata'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Verão'] } },
    { name: 'Filetes de Pescada', tags: { base: ['Peixe'], side: ['Arroz'], logistics: ['Rápido'], restrictions: [], style: ['Saudável'] } },
    { name: 'Lulas Recheadas', tags: { base: ['Peixe'], side: ['Batata'], logistics: ['Forno'], restrictions: [], style: ['Inverno'] } },
    { name: 'Choquinhos Fritos', tags: { base: ['Peixe'], side: ['Batata'], logistics: ['Rápido'], restrictions: [], style: ['Pecado'] } },

    // Carne
    { name: 'Cozido à Portuguesa', tags: { base: ['Carne Vermelha'], side: ['Legumes'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Feijoada à Transmontana', tags: { base: ['Carne Vermelha'], side: ['Arroz'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Carne de Porco à Alentejana', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Pecado'] } },
    { name: 'Bitoque', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Rápido'], restrictions: [], style: ['Pecado'] } },
    { name: 'Francesinha', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Fim-de-semana'], restrictions: ['Picante'], style: ['Pecado'] } },
    { name: 'Frango Assado', tags: { base: ['Carne Branca'], side: ['Batata'], logistics: ['Rápido'], restrictions: [], style: ['Saudável'] } },
    { name: 'Arroz de Pato', tags: { base: ['Carne Branca'], side: ['Arroz'], logistics: ['Forno'], restrictions: [], style: ['Inverno'] } },
    { name: 'Rojões à Minhota', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Alheira de Mirandela', tags: { base: ['Carne Branca'], side: ['Batata'], logistics: ['Rápido'], restrictions: [], style: ['Pecado'] } },
    { name: 'Bifanas', tags: { base: ['Carne Vermelha'], side: ['Pão'], logistics: ['Rápido'], restrictions: [], style: ['Pecado'] } },
    { name: 'Rancho à Viseense', tags: { base: ['Carne Vermelha'], side: ['Massa'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Chanfana', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Forno'], restrictions: [], style: ['Inverno'] } },
    { name: 'Vitela Assada', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Forno'], restrictions: [], style: ['Fim-de-semana'] } },
    { name: 'Ensopado de Borrego', tags: { base: ['Carne Vermelha'], side: ['Pão'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Frango na Púcara', tags: { base: ['Carne Branca'], side: ['Batata'], logistics: ['Forno'], restrictions: [], style: ['Inverno'] } },
    { name: 'Strogonoff de Frango', tags: { base: ['Carne Branca'], side: ['Arroz'], logistics: ['Rápido'], restrictions: ['Com Natas'], style: ['Saudável'] } },
    { name: 'Hambúrguer Caseiro', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Rápido'], restrictions: [], style: ['Pecado'] } },
    { name: 'Lasanha de Carne', tags: { base: ['Carne Vermelha'], side: ['Massa'], logistics: ['Forno'], restrictions: ['Com Natas'], style: ['Pecado'] } },
    { name: 'Empadão de Carne', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Forno'], restrictions: [], style: ['Inverno'] } },
    { name: 'Almôndegas com Esparguete', tags: { base: ['Carne Vermelha'], side: ['Massa'], logistics: ['Rápido'], restrictions: [], style: ['Saudável'] } },

    // Vegetariano / Outros
    { name: 'Caldo Verde', tags: { base: ['Vegetariano'], side: ['Pão'], logistics: ['Rápido'], restrictions: [], style: ['Inverno'] } },
    { name: 'Sopa da Pedra', tags: { base: ['Carne Vermelha'], side: ['Pão'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Peixinhos da Horta', tags: { base: ['Vegetariano'], side: ['Arroz'], logistics: ['Rápido'], restrictions: [], style: ['Verão'] } },
    { name: 'Omelete Mista', tags: { base: ['Vegetariano'], side: ['Salada'], logistics: ['Rápido'], restrictions: [], style: ['Saudável'] } },
    { name: 'Quiche de Legumes', tags: { base: ['Vegetariano'], side: ['Salada'], logistics: ['Forno'], restrictions: ['Com Natas'], style: ['Verão'] } },
    { name: 'Risotto de Cogumelos', tags: { base: ['Vegetariano'], side: ['Arroz'], logistics: ['Rápido'], restrictions: ['Com Natas'], style: ['Inverno'] } },
    { name: 'Massa à Lavrador', tags: { base: ['Carne Vermelha'], side: ['Massa'], logistics: ['Rápido'], restrictions: [], style: ['Inverno'] } },
    { name: 'Ervilhas com Ovos', tags: { base: ['Carne Vermelha'], side: ['Pão'], logistics: ['Rápido'], restrictions: [], style: ['Inverno'] } },
    { name: 'Favas com Chouriço', tags: { base: ['Carne Vermelha'], side: ['Salada'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Migas à Alentejana', tags: { base: ['Carne Vermelha'], side: ['Pão'], logistics: ['Rápido'], restrictions: [], style: ['Inverno'] } },
    { name: 'Xarém com Conquilhas', tags: { base: ['Marisco'], side: ['Pão'], logistics: ['Rápido'], restrictions: [], style: ['Verão'] } },
    { name: 'Tripas à Moda do Porto', tags: { base: ['Carne Vermelha'], side: ['Arroz'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Cabidela de Frango', tags: { base: ['Carne Branca'], side: ['Arroz'], logistics: ['Fim-de-semana'], restrictions: [], style: ['Inverno'] } },
    { name: 'Jardineira de Vitela', tags: { base: ['Carne Vermelha'], side: ['Batata'], logistics: ['Rápido'], restrictions: [], style: ['Inverno'] } },
    { name: 'Caril de Gambas', tags: { base: ['Marisco'], side: ['Arroz'], logistics: ['Rápido'], restrictions: ['Picante'], style: ['Verão'] } }
];

export const seedDishes = async () => {
    const batch = writeBatch(db);
    const collectionRef = collection(db, 'dishes');

    DISHES.forEach((dish) => {
        const docRef = doc(collectionRef);
        batch.set(docRef, dish);
    });

    try {
        await batch.commit();
        console.log('Successfully seeded dishes!');
    } catch (error) {
        console.error('Error seeding dishes:', error);
    }
};
