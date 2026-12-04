// export function requireAdmin(request) {
//   const expectedToken = process.env.BOOKNEST_ADMIN_UPLOAD_TOKEN;

//   if (!expectedToken) {
//     throw new Error("Admin upload authentication is not configured");
//   }

//   const authorization = request.headers.get("authorization");

//   if (authorization !== `Bearer ${expectedToken}`) {
//     return false;
//   }

//   return true;
// }

export function requireAdmin(request) {
  const expectedToken = process.env.BOOKNEST_ADMIN_UPLOAD_TOKEN;

  if (!expectedToken) {
    console.error("BOOKNEST_ADMIN_UPLOAD_TOKEN is missing");
    return false;
  }

  const authorization = request.headers.get("authorization");

  if (!authorization) {
    console.error("Authorization header is missing");
    return false;
  }

  const [scheme, ...tokenParts] = authorization.trim().split(/\s+/);
  const token = tokenParts.join(" ");

  if (
    scheme.toLowerCase() !== "bearer" ||
    token !== expectedToken
  ) {
    console.error("Invalid admin token");
    return false;
  }

  return true;
}