import { getUsers } from './userController.js';

const userRoutes = [
  {
    method: 'GET',
    url: '/api/users',
    handler: getUsers,
  },
];

// router.route('/').get(userController.index).post(userController.new);

// router.route('/:_id').get(userController.view).put(userController.update);

// router.route('/loginSignup').post(userController.loginSignup);
// router.route('/getUserBy').post(userController.getUserBy);

// router.route('/getCards').post(userController.getCards);

// // Export API routes
// module.exports = router;
export default userRoutes;
