
const dashboard = async (req, res) => {
  try {
    res.status(200).json({ message: 'Authorized' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { dashboard }
