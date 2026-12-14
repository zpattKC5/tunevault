test('a matching album is counted after searching', async () => {
  const elements = new Map();
  global.document = {
    getElementById(id) {
      if (!elements.has(id)) {
        elements.set(id, { value: '', textContent: '', innerHTML: '', style: {}, appendChild() {} });
      }
      return elements.get(id);
    },
    createElement() { return { innerHTML: '', className: '' }; }
  };
  global.fetch = jest.fn().mockResolvedValue({
    json: async () => [{ artist: 'Example Artist', album: 'Example Album', genre: 'Rock', year: 2025, emoji: 'music' }]
  });
  const { loadAlbums, searchAlbums } = require('./app');
  await loadAlbums();
  document.getElementById('searchInput').value = 'Example Album';
  searchAlbums();
  expect(document.getElementById('totalAlbums').textContent).toBe(1);
});
