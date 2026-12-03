-- 多督導分區：區域、門市所屬區／加盟、帳號所屬區、上傳範圍（可重複執行）
create table if not exists regions (
  id serial primary key,
  name text not null unique,
  sort_order int not null default 0
);
alter table regions enable row level security;
alter table stores add column if not exists region_id int references regions(id) on delete set null;
alter table stores add column if not exists is_franchise boolean not null default false;
alter table app_users add column if not exists region_id int references regions(id) on delete set null;
alter table uploads add column if not exists region_id int references regions(id) on delete set null;

insert into regions (name, sort_order) values
  ('雅璇區', 10),
  ('穎榛區', 20),
  ('阿貴區', 30),
  ('阿棉區', 40),
  ('佳妤區', 50),
  ('小藍區', 60),
  ('秉翔區', 70),
  ('阿捷區', 80),
  ('家妃區', 90)
on conflict (name) do update set sort_order = excluded.sort_order;

-- 新門市預設不適用 KPI 加減；既有門市只更新所屬區與加盟，不改名稱與 KPI 設定
insert into stores (code, name, kpi_adjust, region_id, is_franchise)
select v.code, v.name, false, r.id, v.f
from (values
  ('0002', '南港', '雅璇區', false),
  ('0032', '新欣', '雅璇區', false),
  ('0003', '東湖', '穎榛區', false),
  ('0004', '文德', '穎榛區', false),
  ('0005', '富景', '穎榛區', false),
  ('0009', '東科', '穎榛區', false),
  ('0027', '湖光', '穎榛區', false),
  ('0028', '誠功', '穎榛區', false),
  ('0040', '眾坡', '穎榛區', false),
  ('0007', '七堵', '阿貴區', false),
  ('0008', '安一', '阿貴區', false),
  ('0010', '義一', '阿貴區', false),
  ('0012', '暖暖', '阿貴區', false),
  ('0014', '仁愛', '阿貴區', false),
  ('0015', '新豐', '阿貴區', true),
  ('0026', '中興', '阿貴區', false),
  ('0029', '矽忠', '阿貴區', false),
  ('0038', '瑞方', '阿貴區', false),
  ('0045', '樟樹', '阿貴區', true),
  ('0011', '小港', '阿棉區', false),
  ('0046', '鳳杉', '阿棉區', true),
  ('0054', '永華', '阿棉區', false),
  ('0055', '芊億', '阿棉區', false),
  ('0056', '鞍中', '阿棉區', false),
  ('0057', '苳門', '阿棉區', false),
  ('0058', '中鏵', '阿棉區', false),
  ('0059', '崇明', '阿棉區', false),
  ('0062', '廣東', '阿棉區', false),
  ('0063', '芊美', '阿棉區', false),
  ('0017', '景新', '佳妤區', false),
  ('0019', '華興', '佳妤區', false),
  ('0036', '中正', '佳妤區', false),
  ('0037', '大龍', '佳妤區', false),
  ('0044', '通河', '佳妤區', false),
  ('0047', '馥興', '佳妤區', false),
  ('0048', '菁談', '佳妤區', false),
  ('0051', '南華', '佳妤區', false),
  ('0018', '永和', '小藍區', false),
  ('0024', '遠東', '小藍區', false),
  ('0025', '永禎', '小藍區', false),
  ('0030', '筑林', '小藍區', false),
  ('0034', '新生', '小藍區', true),
  ('0035', '民誌', '小藍區', false),
  ('0043', '樹林', '小藍區', true),
  ('0050', '廣福', '小藍區', true),
  ('0052', '詠峰', '小藍區', false),
  ('0020', '惠國', '秉翔區', false),
  ('0023', '睦新', '秉翔區', false),
  ('0021', '新店', '阿捷區', false),
  ('0022', '睦柵', '阿捷區', false),
  ('0031', '安程', '阿捷區', false),
  ('0033', '華德', '阿捷區', false),
  ('0039', '大豐', '阿捷區', false),
  ('0041', '景驊', '阿捷區', false),
  ('0042', '金釤', '阿捷區', true),
  ('0049', '明湖', '阿捷區', true),
  ('0053', '怡仁', '阿捷區', false),
  ('0060', '建恭', '家妃區', false),
  ('0061', '正言', '家妃區', false)
) as v(code, name, region, f) join regions r on r.name = v.region
on conflict (code) do update set region_id = excluded.region_id, is_franchise = excluded.is_franchise;

select r.name as 區域, count(s.id) as 門市數, string_agg(s.code || s.name || case when s.is_franchise then '(加盟)' else '' end || case when s.kpi_adjust then '±' else '' end, '、' order by s.code) as 門市
from regions r left join stores s on s.region_id = r.id group by r.name, r.sort_order order by r.sort_order;