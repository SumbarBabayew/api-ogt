const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { DelegateRegister, Event } = require('../../../models');
const { deleteFile, deleteFiles } = require('../../../utils/file')
exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * page - limit;
    const include = [{ model: Event, as: 'event', attributes: ['id', 'name'] }];
    const { count, rows } = await DelegateRegister.findAndCountAll({ limit, offset, include });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const delegate = await DelegateRegister.findByPk(req.params.id);
    if (!delegate) return next(new AppError("This entry not found", 404));
    return res.status(200).send(delegate);
});

exports.create = catchAsync(async (req, res, next) => {
    const delegate = await DelegateRegister.create(req.body);
    if (!delegate) return next(new AppError("This entry not found", 404));
    return res.status(200).send(delegate);
});
exports.edit = catchAsync(async (req, res, next) => {
    const delegate = await DelegateRegister.findByPk(req.params.id);
    if (!delegate) return next(new AppError("This entry not found", 404));
    await delegate.update(req.body);
    return res.status(200).send(delegate);
})
exports.remove = catchAsync(async (req, res, next) => {
    const delegate = await DelegateRegister.findByPk(req.params.id);
    if (!delegate) return next(new AppError("This entry not found", 404));
    if (delegate.photo) deleteFile(delegate.photo);
    if (delegate.passports) deleteFiles(delegate.passports);
    await delegate.destroy();
    return res.status(200).json({ msg: "OK" });
})