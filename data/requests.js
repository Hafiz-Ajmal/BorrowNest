
const requests = [
  {
    id: 'REQ-001',
    itemId: '1',
    ownerId: 'USER-ALI',
    borrowerId: 'USER-USMAN',
    returnDate: '2026-12-10',
    status: 'Pending',
    message: 'I need this camera for a university photography event.',
  },
  {
    id: 'REQ-002',
    itemId: '1',
    ownerId: 'USER-ALI',
    borrowerId: 'USER-HAMZA',
    returnDate: '2026-12-12',
    status: 'Approved',
    message: 'I need this camera for a photography project.',
  },
  {
    id: 'REQ-003',
    itemId: '1',
    ownerId: 'USER-ALI',
    borrowerId: 'USER-BILAL',
    returnDate: '2026-12-15',
    status: 'Rejected',
    message: 'I would like to borrow this camera.',
  },
  {
    id: 'REQ-004',
    itemId: '2',
    ownerId: 'USER-USMAN',
    borrowerId: 'USER-ALI',
    returnDate: '2026-12-11',
    status: 'Pending',
    message: 'I need this bicycle for a weekend cycling trip.',
  },
  {
    id: 'REQ-005',
    itemId: '4',
    ownerId: 'USER-SARA',
    borrowerId: 'USER-ALI',
    returnDate: '2026-12-14',
    status: 'Approved',
    message: 'I need these books for my programming studies.',
  },
];

export default requests;
