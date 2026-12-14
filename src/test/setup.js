import '@testing-library/jest-dom'

if (typeof window !== 'undefined' && window.HTMLMediaElement) {
  window.HTMLMediaElement.prototype.play = function () {}
  window.HTMLMediaElement.prototype.pause = function () {}
}
