  import { supabase } from "./supabaseClient";

  const check = (error, message) => {
    if (error) throw new Error(message);
  };

  /* ---------- Addresses ---------- */
  const toAddress = (r) => ({
    id: r.id,
    title: r.title,
    receiver: r.receiver,
    country: r.country,
    state: r.state,
    city: r.city,
    postalCode: r.postal_code,
    address: r.address,
    isDefault: r.is_default,
    type: /work|office/i.test(r.title) ? "work" : "home",
  });

  const toRow = (f) => ({
    title: f.title.trim(),
    receiver: f.receiver.trim(),
    country: f.country,
    state: f.state.trim(),
    city: f.city.trim(),
    postal_code: f.postalCode.trim(),
    address: f.address.trim(),
  });

  export const addressService = {
    list: async () => {
      const { data, error } = await supabase
        .from("addresses")
        .select("*")
        .order("is_default", { ascending: false })
        .order("created_at");
      check(error, "Could not load addresses.");
      return data.map(toAddress);
    },
    create: async (form, makeDefault) => {
      const { error } = await supabase
        .from("addresses")
        .insert({ ...toRow(form), is_default: makeDefault });
      check(error, "Could not save the address.");
    },
    update: async (id, form) => {
      const { error } = await supabase.from("addresses").update(toRow(form)).eq("id", id);
      check(error, "Could not update the address.");
    },
    remove: async (id) => {
      const { error } = await supabase.from("addresses").delete().eq("id", id);
      check(error, "Could not remove the address.");
    },
    setDefault: async (id) => {
      const { error } = await supabase.rpc("set_default_address", { p_id: id });
      check(error, "Could not change the default address.");
    },
  };

  /* ---------- Orders ---------- */
  export const orderService = {
    placeOrder: async ({ address, contact }) => {
      const { data, error } = await supabase.rpc("place_order", {
        p_address: address,
        p_contact: contact,
      });
      if (error) {
        throw new Error(
          error.message.includes("empty") ? "Your bag is empty." : "Could not place the order. Please try again."
        );
      }
      return data;
    },
    list: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .order("created_at", { ascending: false });
      check(error, "Could not load your orders.");
      return data;
    },
  };

  /* ---------- Notifications ---------- */
  export const notificationService = {
    list: async () => {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      check(error, "Could not load notifications.");
      return data;
    },
    markAllRead: async () => {
      const { error } = await supabase.from("notifications").update({ is_read: true }).eq("is_read", false);
      check(error, "Could not update notifications.");
    },
  };

  /* ---------- Profile avatar ---------- */
  export const profileService = {
    uploadAvatar: async (userId, file) => {
      const ext = (file.name.split(".").pop() || "png").toLowerCase();
      const path = `${userId}/avatar.${ext}`;

      const { error } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: true, contentType: file.type });
      check(error, "Could not upload the photo.");

      const { data } = supabase.storage.from("avatars").getPublicUrl(path);
      const url = `${data.publicUrl}?v=${Date.now()}`;

      const { error: dbError } = await supabase.from("profiles").upsert({ id: userId, avatar_url: url });
      check(dbError, "Could not save the photo.");
      return url;
    },
  };

  /* ---------- Product Q&A ---------- */
  export const questionService = {
    list: async (productId) => {
      const { data, error } = await supabase
        .from("product_questions")
        .select("*")
        .eq("product_id", productId)
        .order("created_at", { ascending: false });
      check(error, "Could not load questions.");
      return data;
    },
    ask: async ({ productId, authorName, question }) => {
      const { error } = await supabase
        .from("product_questions")
        .insert({ product_id: productId, author_name: authorName, question: question.trim() });
      check(error, "Could not send your question.");
    },
  };