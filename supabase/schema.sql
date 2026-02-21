-- プロフィール管理
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  couple_id uuid,
  display_name text,
  avatar_url text,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- カップル（ペアリング）管理
create table couples (
  id uuid default gen_random_uuid() primary key,
  invite_code text unique,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 夕食予定（ホーム画面・振り返り用）
create table dinner_plans (
  id uuid default gen_random_uuid() primary key,
  couple_id uuid references couples(id) on delete cascade,
  target_date date not null,
  type text check (type in ('self', 'out', 'ready', 'none')), -- 自炊, 外食, 惣菜, なし
  decided_menu_id uuid,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  unique(couple_id, target_date)
);

-- 献立案（レシピ登録・詳細用）
create table menus (
  id uuid default gen_random_uuid() primary key,
  couple_id uuid references couples(id) on delete cascade,
  title text not null,
  recipe_url text,
  image_url text,
  ingredients jsonb, -- 買い物リストに自動連携する用
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 献立候補の紐付け
create table plan_candidates (
  plan_id uuid references dinner_plans(id) on delete cascade,
  menu_id uuid references menus(id) on delete cascade,
  primary key (plan_id, menu_id)
);

-- 合意・投票
create table votes (
  id uuid default gen_random_uuid() primary key,
  plan_id uuid references dinner_plans(id) on delete cascade,
  menu_id uuid references menus(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  is_ok boolean not null,
  unique(plan_id, menu_id, user_id)
);

-- 買い物リスト
create table shopping_items (
  id uuid default gen_random_uuid() primary key,
  couple_id uuid references couples(id) on delete cascade,
  name text not null,
  is_bought boolean default false,
  added_by uuid references profiles(id),
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- タスクログ
create table task_logs (
  id uuid default gen_random_uuid() primary key,
  couple_id uuid references couples(id) on delete cascade,
  user_id uuid references profiles(id),
  action_type text not null, -- 'decide_menu', 'buy_item', 'cook'
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
