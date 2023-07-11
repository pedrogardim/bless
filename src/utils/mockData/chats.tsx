import { ChatItem } from 'types/chat';

export const chats: ChatItem[] = [
  {
    _id: '1',
    lastMessage: {
      userId: '1',
      createdAt: new Date('2023-07-10T10:30:00Z'),
      text: "Hey, how's it going?",
      conversationId: '1',
    },
    userData: {
      _id: '1',
      name: 'John Doe',
      profileImage: 'https://source.unsplash.com/featured/?man',
      isOnline: true,
    },
  },
  {
    _id: '2',
    lastMessage: {
      userId: '2',
      createdAt: new Date('2023-07-09T18:15:00Z'),
      text: 'I had a great time last night!',
      conversationId: '2',
    },
    userData: {
      _id: '2',
      name: 'Jane Smith',
      profileImage: 'https://source.unsplash.com/featured/?woman',
      isOnline: false,
    },
  },
  {
    _id: '3',
    lastMessage: {
      userId: '1',
      createdAt: new Date('2023-07-11T08:45:00Z'),
      text: 'How was your weekend?',
      conversationId: '3',
    },
    userData: {
      _id: '1',
      name: 'John Doe',
      profileImage: 'https://source.unsplash.com/featured/?young-man',
      isOnline: true,
    },
  },
  {
    _id: '4',
    lastMessage: {
      userId: '2',
      createdAt: new Date('2023-07-10T14:20:00Z'),
      text: 'Are you free for lunch tomorrow?',
      conversationId: '4',
    },
    userData: {
      _id: '2',
      name: 'Jane Smith',
      profileImage: 'https://source.unsplash.com/featured/?young-woman',
      isOnline: false,
    },
  },
  {
    _id: '5',
    lastMessage: {
      userId: '1',
      createdAt: new Date('2023-07-09T20:30:00Z'),
      text: "Let's plan a movie night!",
      conversationId: '5',
    },
    userData: {
      _id: '1',
      name: 'John Doe',
      profileImage: 'https://source.unsplash.com/featured/?white-man',
      isOnline: true,
    },
  },
  {
    _id: '6',
    lastMessage: {
      userId: '2',
      createdAt: new Date('2023-07-11T12:30:00Z'),
      text: 'Have you seen the latest episode of that show?',
      conversationId: '6',
    },
    userData: {
      _id: '2',
      name: 'Jane Smith',
      profileImage: 'https://source.unsplash.com/featured/?white-woman',
      isOnline: false,
    },
  },
  {
    _id: '7',
    lastMessage: {
      userId: '1',
      createdAt: new Date('2023-07-10T16:50:00Z'),
      text: "I just finished reading that book. It's amazing!",
      conversationId: '7',
    },
    userData: {
      _id: '1',
      name: 'John Doe',
      profileImage: 'https://source.unsplash.com/featured/?asian-man',
      isOnline: true,
    },
  },
  {
    _id: '8',
    lastMessage: {
      userId: '2',
      createdAt: new Date('2023-07-09T22:15:00Z'),
      text: "Let's plan a hiking trip next month.",
      conversationId: '8',
    },
    userData: {
      _id: '2',
      name: 'Jane Smith',
      profileImage: 'https://source.unsplash.com/featured/?girl',
      isOnline: false,
    },
  },
  {
    _id: '9',
    lastMessage: {
      userId: '1',
      createdAt: new Date('2023-07-11T15:20:00Z'),
      text: 'Do you have any plans for the weekend?',
      conversationId: '9',
    },
    userData: {
      _id: '1',
      name: 'John Doe',
      profileImage: 'https://source.unsplash.com/featured/?men',
      isOnline: true,
    },
  },
  {
    _id: '10',
    lastMessage: {
      userId: '2',
      createdAt: new Date('2023-07-10T19:45:00Z'),
      text: 'I found a great new recipe. You should try it!',
      conversationId: '10',
    },
    userData: {
      _id: '2',
      name: 'Jane Smith',
      profileImage: 'https://source.unsplash.com/featured/?woman',
      isOnline: false,
    },
  },
  {
    _id: '11',
    lastMessage: {
      userId: '1',
      createdAt: new Date('2023-07-09T10:10:00Z'),
      text: "Let's meet up for coffee this afternoon.",
      conversationId: '11',
    },
    userData: {
      _id: '1',
      name: 'John Doe',
      profileImage: 'https://source.unsplash.com/featured/?man',
      isOnline: true,
    },
  },
];
