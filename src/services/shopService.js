import { supabase } from "./supabaseClient";

export const shopService = {
  subscribe: async (email) => {
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: email.trim().toLowerCase() });
    if (error) {
      if (error.code === "23505") throw new Error("This email is already subscribed.");
      throw new Error("Could not subscribe. Please try again.");
    }
  },

  createPriceAlert: async ({ productId, productTitle, targetPrice }) => {
    const { error } = await supabase.from("price_alerts").upsert(
      { product_id: productId, product_title: productTitle, target_price: targetPrice },
      { onConflict: "user_id,product_id" }
    );
    if (error) throw new Error("Could not save the alert. Please try again.");
  },
};