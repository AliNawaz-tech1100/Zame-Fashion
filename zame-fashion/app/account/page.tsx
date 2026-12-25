import { redirect } from "next/navigation";

// No user accounts on ZAMÉ Fashion — checkout is guest + Cash on Delivery.
export default function AccountPage() {
  redirect("/shop/");
}
