import Settings from '../models/Settings.js';

const defaults = {
  key: 'global',
  snowEnabled: false,
  keviliEnabled: false,
  announcement: '',
  branches: [],
  hours: 'Hours to be confirmed'
};

export async function getSettings(req, res) {
  const settings = await Settings.findOne({ key: 'global' }).lean();
  if (!settings) return res.json(defaults);
  res.json(settings);
}

export async function updateSettings(req, res) {
  const settings = await Settings.findOneAndUpdate(
    { key: 'global' },
    { $set: { ...req.body, key: 'global' } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  ).lean();
  res.json(settings);
}
