import Settings from '../models/Settings.js';

const defaults = {
  key: 'global',
  snowEnabled: false,
  keviliEnabled: false,
  orderingOpen: true,
  announcement: '',
  branches: [],
  hours: 'Hours to be confirmed'
};

export async function getSettings(req, res) {
  const settings = await Settings.findOne({ key: 'global' }).lean();
  res.json(settings || defaults);
}

export async function updateSettings(req, res) {
  const settings = await Settings.findOneAndUpdate(
    { key: 'global' },
    { $set: { ...req.body, key: 'global' } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  ).lean();
  res.json(settings);
}
