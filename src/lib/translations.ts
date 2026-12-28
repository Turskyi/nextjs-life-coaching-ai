export type Language = 'en' | 'ua';

export const translations = {
  en: {
    nav: {
      addGoal: 'Add Goal',
      aiCoach: 'Life-Coach AI',
    },
    goalsPage: {
      emptyState: "You don't have any goals yet. Why don't you create one?",
    },
    goalCard: {
      updated: 'updated',
    },
    addEditGoalDialog: {
      addTitle: 'Add Goal',
      editTitle: 'Edit Goal',
      titleLabel: 'Goal title',
      titlePlaceholder: 'Goal title',
      contentLabel: 'Goal content',
      contentPlaceholder: 'Goal content',
      deleteGoal: 'Delete goal',
      submit: 'Submit',
    },
    aiChat: {
      title: 'Life-Coach AI',
      emptyState: 'Ask the Life-Coach AI a question about your goals.',
      thinking: '🤔 Thinking...',
      error: '😨 Something went wrong. Please try again.',
      placeholder: 'Share your thoughts...',
      send: 'Send',
      clear: 'Clear chat',
    },
  },
  ua: {
    nav: {
      addGoal: 'Додати ціль',
      aiCoach: 'AI лайф-коуч',
    },
    goalsPage: {
      emptyState: 'У вас ще немає цілей. Чому б не створити першу?',
    },
    goalCard: {
      updated: 'оновлено',
    },
    addEditGoalDialog: {
      addTitle: 'Додати ціль',
      editTitle: 'Редагувати ціль',
      titleLabel: 'Заголовок цілі',
      titlePlaceholder: 'Заголовок цілі',
      contentLabel: 'Зміст цілі',
      contentPlaceholder: 'Зміст цілі',
      deleteGoal: 'Видалити ціль',
      submit: 'Зберегти',
    },
    aiChat: {
      title: 'AI лайф-коуч',
      emptyState: 'Поставте запитання AI лайф-коучу про свої цілі.',
      thinking: '🤔 Думаю...',
      error: '😨 Щось пішло не так. Спробуйте ще раз.',
      placeholder: 'Поділіться своїми думками...',
      send: 'Надіслати',
      clear: 'Очистити чат',
    },
  },
};
