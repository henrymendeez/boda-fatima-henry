// Demo stand-in for @supabase/supabase-js, so the original invitation script
// runs unchanged without a backend. Nothing is stored or sent anywhere:
// content loads from the page itself, and RSVPs and song suggestions
// simply report success.
const ok = { data: null, error: null };

function query() {
  const q = {
    select: () => q,
    eq: () => q,
    order: () => q,
    maybeSingle: async () => ok,
    then: (resolve) => resolve({ data: [], error: null }),
  };
  return q;
}

const unavailable = async () => ({ data: null, error: new Error('Demo: el panel privado no está disponible.') });

export function createClient() {
  return {
    from: () => ({ ...query(), insert: unavailable, upsert: unavailable, delete: unavailable }),
    functions: {
      invoke: () => new Promise((resolve) => setTimeout(() => resolve(ok), 700)),
    },
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
      signInWithPassword: unavailable,
      resetPasswordForEmail: unavailable,
      updateUser: unavailable,
      signOut: async () => ({ error: null }),
    },
    storage: { from: () => ({ upload: unavailable, getPublicUrl: () => ({ data: { publicUrl: '' } }) }) },
  };
}
