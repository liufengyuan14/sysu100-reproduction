# 拼合 PRD：python3 build_prd.py（在 docs/_parts 目录下运行）
import datetime as dt, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
D0=dt.date(2024,1,1); days=[D0+dt.timedelta(i) for i in range(60)]
hol={dt.date(2024,1,1)}|{dt.date(2024,2,d) for d in range(10,18)}
work_we={dt.date(2024,2,4),dt.date(2024,2,18)}
def d(s): m,dd=s.split('-'); return dt.date(2024,int(m),int(dd))
rows=[
 ('ph','一、需求与规划'),
 ('t','项目启动会 · 校庆办访谈','产品','pm','01-02','01-03'),
 ('t','兄弟院校校庆站与历史资料梳理','产品','pm','01-03','01-05'),
 ('t','PRD v1.0 · 栏目框架 · 低保真','产品','pm','01-04','01-11'),
 ('m','◆ 需求评审','全体','01-12'),
 ('ph','二、设计'),
 ('t','首页视觉（三稿）','设计','ui','01-10','01-18'),
 ('m','◆ 首页视觉定稿','全体','01-19'),
 ('t','送祝福流程 · 微信授权方案','产品','pm','01-15','01-19'),
 ('t','内页 12 套模板视觉','设计','ui','01-15','01-25'),
 ('t','高保真原型 · 交互说明 · PRD v1.2','产品','pm','01-17','01-25'),
 ('m','◆ 设计评审','全体','01-26'),
 ('t','云校园插画分层 · 切图标注','设计','ui','01-22','02-02'),
 ('ph','三、开发'),
 ('t','站群栏目搭建 · T01–T05 模板','前端','fe','01-22','01-31'),
 ('t','动效模板 T06 / T07 / T09 / T11','前端','fe','01-29','02-07'),
 ('t','送祝福组件 · 微信授权 · 限流','后端','be','01-22','02-02'),
 ('t','服务号网页授权域名审批','网络中心','ct','01-22','01-26'),
 ('t','移动端适配','前端','fe','02-01','02-08'),
 ('ph','四、内容'),
 ('t','首批内容收集（档案馆 / 教务部 / 各单位）','内容','ct','01-15','02-02'),
 ('t','内容录入 · 图片处理','内容','ct','01-29','02-08'),
 ('t','节后内容补录 · 终审','内容','ct','02-18','02-21'),
 ('ph','五、测试与上线'),
 ('m','◆ 提测','开发','02-05'),
 ('t','联调测试（第一轮） · PRD v1.3','测试','qa','02-04','02-08'),
 ('m','◆ 节前封版','全体','02-08'),
 ('t','春节封网（只值班不发版）','—','hol','02-10','02-17'),
 ('t','回归测试 · 兼容性测试','测试','qa','02-18','02-21'),
 ('t','安全扫描','网络中心','ct','02-19','02-21'),
 ('t','校庆办 UAT 验收','产品','pm','02-20','02-21'),
 ('m','◆ 上线评审','全体','02-22'),
 ('t','预发布 · 首页轮播终稿上传','前端','fe','02-23','02-23'),
 ('m','◆ 正式上线（元宵节）','全体','02-24'),
 ('t','上线观察 · 数据日报 · 复盘','产品','pm','02-24','02-29'),
]
def cls(x):
    c='d'
    if x in hol: c+=' hol'
    elif x.weekday()>=5 and x not in work_we: c+=' we'
    return c
wk='一二三四五六日'
h=['<div class="gantt"><table>']
h.append('<tr class="mon"><th class="task" rowspan="2">任务</th><th rowspan="2" style="width:58px;border-right:1px solid #e5e6eb">负责</th><th colspan="31">2024 年 1 月</th><th colspan="29">2024 年 2 月</th></tr>')
h.append('<tr>'+''.join(f'<th class="{cls(x)}" title="{x} 周{wk[x.weekday()]}">{x.day}<br><span style="font-size:8.5px">{"班" if x in work_we else ("休" if x in hol else wk[x.weekday()])}</span></th>' for x in days)+'</tr>')
for r in rows:
    if r[0]=='ph':
        h.append(f'<tr><td class="task ph" colspan="2">{r[1]}</td>'+''.join(f'<td class="{cls(x)} ph"></td>' for x in days)+'</tr>'); continue
    if r[0]=='m':
        _,name,own,ds=r; md=d(ds)
        h.append(f'<tr><td class="task" style="color:#c0392b;font-weight:600">{name}</td><td class="own">{own}</td>'+''.join(f'<td class="{cls(x)}">'+('<div class="ms"></div>' if x==md else '')+'</td>' for x in days)+'</tr>'); continue
    _,name,own,c,s,e=r; s,e=d(s),d(e); cells=[]
    for x in days:
        inner=''
        if s<=x<=e:
            if c=='hol': inner='<div class="bar" style="background:repeating-linear-gradient(45deg,#f3b9b9 0 4px,#fdeeee 4px 8px)"></div>'
            else:
                rad='border-radius:3px;' if x==s==e else ('border-radius:3px 0 0 3px;' if x==s else ('border-radius:0 3px 3px 0;' if x==e else ''))
                inner=f'<div class="bar b-{c}" style="{rad}"></div>'
        cells.append(f'<td class="{cls(x)}">{inner}</td>')
    h.append(f'<tr><td class="task" title="{name}">{name}</td><td class="own">{own}</td>'+''.join(cells)+'</tr>')
h.append('</table></div>')
h.append('<div class="legend"><span style="--c:#882d27">产品</span><span style="--c:#d69827">设计</span><span style="--c:#2f7d4f">前端</span><span style="--c:#245bdb">后端</span><span style="--c:#7a5cc2">测试</span><span style="--c:#9aa0a6">内容 / 网络中心</span><span style="--c:#e8402f">◆ 里程碑</span><span style="--c:#fdeeee">法定假日</span><span style="--c:#fafafa">周末（“班”为调休工作日）</span></div>')
h.append('<p class="muted small" style="text-align:center">图 8-1 项目甘特图（2024-01-01 至 2024-02-29）</p>')
parts=['01_head.html','02_global.html','03_pages_a.html','04_pages_b.html','05_tail.html']
doc=''.join(open(p,encoding='utf-8').read() for p in parts).replace('<!--GANTT-->','\n'.join(h))
open('../PRD_中山大学百年校庆网站_v1.3.html','w',encoding='utf-8').write(doc)
print('PRD built', len(doc))
