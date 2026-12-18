export function GET() {
  return Response.json({ message: "Xin chào từ Route Handler", time: new Date().toISOString() });
}
