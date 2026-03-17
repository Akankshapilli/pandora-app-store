export function getRole() {
  const role = localStorage.getItem("role");
  if (!role) return "guest";
  return role.toLowerCase();
}
