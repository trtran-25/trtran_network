(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  var CLOUD_CFG_KEY = 'uet_neteng_cloud_cfg_v2';

  // Điền sẵn Supabase URL & Anon Key tại đây trước khi push GitHub Pages nếu muốn bật Cloud chung cho mọi user.
  var DEFAULT_CONFIG = {
    supabaseUrl: 'https://wountrjmdawtmnlzwepu.supabase.co',
    supabaseAnonKey: 'sb_publishable_UaKbAqq0JFbFQvMTrVYwgA_-QPEQsqk',
    tableName: 'user_progress'
  };

  var SUPABASE_SETUP_SQL = [
    '-- Chạy đoạn SQL này 1 lần trong Supabase Dashboard -> SQL Editor',
    'create table if not exists public.user_progress (',
    '  user_id uuid primary key references auth.users(id) on delete cascade,',
    '  display_name text not null default \'Hoc vien Network\',',
    '  cohort text not null default \'CCNA 200-301 Track\',',
    '  progress_json jsonb not null default \'{}\'::jsonb,',
    '  updated_at timestamptz not null default now()',
    ');',
    '',
    'alter table public.user_progress enable row level security;',
    '',
    'create policy "Users can view own progress"',
    '  on public.user_progress for select',
    '  using (auth.uid() = user_id);',
    '',
    'create policy "Users can insert own progress"',
    '  on public.user_progress for insert',
    '  with check (auth.uid() = user_id);',
    '',
    'create policy "Users can update own progress"',
    '  on public.user_progress for update',
    '  using (auth.uid() = user_id)',
    '  with check (auth.uid() = user_id);',
    '',
    'grant select, insert, update on public.user_progress to authenticated;'
  ].join('\n');

  var CloudConfig = {
    SUPABASE_SETUP_SQL: SUPABASE_SETUP_SQL,

    get: function () {
      try {
        localStorage.removeItem(CLOUD_CFG_KEY);
      } catch (e) {}
      var merged = Object.assign({}, DEFAULT_CONFIG);
      if (merged.supabaseUrl) {
        merged.supabaseUrl = String(merged.supabaseUrl).trim().replace(/\/+$/, '');
      }
      return merged;
    },

    saveOverride: function () {
      try {
        localStorage.removeItem(CLOUD_CFG_KEY);
      } catch (e) {}
      return this.get();
    },

    isConfigured: function () {
      var cfg = this.get();
      return Boolean(cfg.supabaseUrl && cfg.supabaseUrl.indexOf('https://') === 0 && cfg.supabaseAnonKey && cfg.supabaseAnonKey.length > 15);
    }
  };

  window.NetEng.CloudConfig = CloudConfig;
})();
