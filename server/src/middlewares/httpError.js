function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}
function upstreamError(axiosErr, notFoundMessage) {
  const status = axiosErr.response?.status;
  if (status === 404) return httpError(404, notFoundMessage);
  if (status === 403 || status === 429) return httpError(429, 'GitHub API rate limit reached. Add a GITHUB_TOKEN on the server to raise the limit, or try again later.');
  if (status === 401) return httpError(502, 'GitHub rejected the server token. Check GITHUB_TOKEN configuration.');
  return httpError(502, 'GitHub API request failed. Please try again.');
}
module.exports = { httpError, upstreamError };
