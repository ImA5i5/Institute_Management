const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/users', require('./users.routes'));
router.use('/courses', require('./courses.routes'));
router.use('/batches', require('./batches.routes'));
router.use('/enrollments', require('./enrollments.routes'));
router.use('/attendance', require('./attendance.routes'));
router.use('/exams', require('./exams.routes'));
router.use('/reports', require('./reports.routes'));

module.exports = router;
