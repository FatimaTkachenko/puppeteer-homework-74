module.exports = {
  launch: {
    headless: true,  // false - если хотите видеть браузер
    slowMo: 50,      // задержка между действиями (мс)
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  }
};
