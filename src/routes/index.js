const router = require('express').Router();

router.get('/', (req, res) => {
  res.send('Holis esta es la app de sistema de tickets <3');
});

router.use('/users', require('../modules/users/users.routes'));
router.use('/tickets', require('../modules/tickets/tickets.routes'));
router.use('/interactions', require('../modules/interactions/interactions.routes'));

module.exports = router;
