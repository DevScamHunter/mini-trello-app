import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import {
  listCardsHandler,
  createCardHandler,
  getCardHandler,
  updateCardHandler,
  deleteCardHandler,
  listCardsByUserHandler,
} from '../controller/cards.controller';

export let cardsRoutes = Router({ mergeParams: true });

cardsRoutes.use(requireAuth);

cardsRoutes.get('/', listCardsHandler);
cardsRoutes.post('/', createCardHandler);

// NOTE nghiệp vụ: đặt user route trước '/:id' để không bị nuốt
cardsRoutes.get('/user/:user_id', listCardsByUserHandler);

cardsRoutes.get('/:id', getCardHandler);
cardsRoutes.put('/:id', updateCardHandler);
cardsRoutes.delete('/:id', deleteCardHandler);
