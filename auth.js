
const SUPABASE_URL = "https://lzknwhnqfplknxwonqze.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_AUatnKvwJYe77Ly2bca8Eg_WOAFlsN3";

const client = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

const email = document.getElementById("auth-email");
const password = document.getElementById("auth-password");
const status = document.getElementById("auth-status");
const form = document.getElementById("auth-form");
const userInfo = document.getElementById("user-info");
const logout = document.getElementById("logout-button");

function message(text, error = false) {
  status.textContent = text;
  status.style.color = error ? "#ff7b86" : "#8ee6a1";
}

function showUser(user) {
  form.hidden = !!user;
  userInfo.hidden = !user;
  logout.hidden = !user;

  if (user) {
    userInfo.textContent = "Ты вошёл как: " + user.email;
  }
}

document.getElementById("register-button").onclick = async () => {
  if (!email.value || password.value.length < 6) {
    return message("Введи почту и пароль от 6 символов.", true);
  }

  message("Создаём аккаунт...");
  const { data, error } = await client.auth.signUp({
    email: email.value.trim(),
    password: password.value
  });

  if (error) return message(error.message, true);

  showUser(data.session ? data.user : null);
  message(data.session
    ? "Аккаунт создан!"
    : "Проверь почту и подтверди регистрацию.");
};

document.getElementById("login-button").onclick = async () => {
  message("Выполняем вход...");
  const { data, error } = await client.auth.signInWithPassword({
    email: email.value.trim(),
    password: password.value
  });

  if (error) return message(error.message, true);

  showUser(data.user);
  message("Вход выполнен!");
};

logout.onclick = async () => {
  const { error } = await client.auth.signOut();
  if (error) return message(error.message, true);

  showUser(null);
  password.value = "";
  message("Ты вышел из аккаунта.");
};

client.auth.onAuthStateChange((_event, session) => {
  showUser(session?.user ?? null);
});

client.auth.getSession().then(({ data }) => {
  showUser(data.session?.user ?? null);
});
