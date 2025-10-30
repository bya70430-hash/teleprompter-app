import { useState } from 'react';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import EmojiFoodBeverageIcon from '@mui/icons-material/EmojiFoodBeverage';

const menu = [
  {
    name: '雞胸蔬食便當',
    desc: '高蛋白低脂，均衡蔬菜與碳水',
    kcal: 420,
    protein: 37,
    fat: 7,
    carb: 52,
    suggest: '適合重訓與控制體脂族群',
    icon: <RestaurantIcon fontSize="large" sx={{color:'#fbc02d'}} />
  },
  {
    name: '藜麥活力沙拉',
    desc: '飽足纖維，清爽無負擔',
    kcal: 370,
    protein: 15,
    fat: 9,
    carb: 51,
    suggest: '推薦給輕斷食、素食朋友',
    icon: <EmojiFoodBeverageIcon fontSize="large" sx={{color:'#7e57c2'}} />
  },
  {
    name: '水煮均衡餐盒',
    desc: '適合減脂各族群，熱量最友善',
    kcal: 320,
    protein: 29,
    fat: 4,
    carb: 38,
    suggest: '低熱量、低脂，輕盈無負擔',
    icon: <EmojiFoodBeverageIcon fontSize="large" sx={{color:'#0288d1'}} />
  },
  {
    name: '鮭魚時蔬料理',
    desc: '豐富DHA，營養好吸收',
    kcal: 460,
    protein: 33,
    fat: 16,
    carb: 47,
    suggest: '腦力工作、健腦推薦，高優質脂肪',
    icon: <RestaurantIcon fontSize="large" sx={{color:'#ff7043'}} />
  },
  {
    name: '豆腐嫩雞雙拼',
    desc: '雙重蛋白，植物+動物營養一次滿足',
    kcal: 330,
    protein: 28,
    fat: 5,
    carb: 35,
    suggest: '青少年/增肌族均適合，每餐新選擇',
    icon: <EmojiFoodBeverageIcon fontSize="large" sx={{color:'#43a047'}} />
  },
];

function App() {
  const [orderList, setOrderList] = useState([]);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const addToBox = (item) => {
    setOrderList([...orderList, item]);
  };

  const handleListItemClick = (item) => {
    setSelected(item);
    setDetailOpen(true);
  };

  const handleDetailClose = () => {
    setDetailOpen(false);
    setSelected(null);
  };

  const totalKcal = orderList.reduce((acc, cur) => acc + cur.kcal, 0);
  const totalProtein = orderList.reduce((acc, cur) => acc + cur.protein, 0);
  const totalFat = orderList.reduce((acc, cur) => acc + cur.fat, 0);
  const totalCarb = orderList.reduce((acc, cur) => acc + cur.carb, 0);

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', mt: 4, mb: 4, p: 2 }}>
      <Typography variant="h3" sx={{ mb: 1, fontWeight: 700, color: '#f97e3a', letterSpacing:2, textShadow:'1px 3px 8px #ffd88070' }}>芮芮健康餐</Typography>
      <Typography variant="h6" sx={{ mb: 2, color: '#19cc61', fontWeight:600, textShadow:'0 2px 10px #fff9' }}>均衡營養．愛護身體</Typography>
      <Typography variant="body1" sx={{ mb: 3, color: '#e04f9c', fontSize:'1.12rem', fontWeight:500 }}>
        為自己與家人的健康補給，每一道都是精選營養、低負擔美味！
      </Typography>
      <Typography variant="caption" sx={{ display: 'block', mb: 4, color: '#ffb300', fontWeight:700, fontSize:'1rem', letterSpacing:1 }}>
        「吃得營養，活得輕盈！」<br />芮芮陪你健康每一天 ♡
      </Typography>

      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 4, justifyContent:'center' }}>
        {menu.map(item => (
          <Card key={item.name} sx={{ 
            width: 260, 
            bgcolor: 'linear-gradient(135deg,#FFE082 60%,#FFCCBC 100%)', 
            background: 'linear-gradient(135deg,#FFE082 60%,#FFCCBC 100%)',
            borderRadius: 4, 
            boxShadow: '0 6px 24px #ffd18088',
            border: '2px solid #ffd54f',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            transition:'transform .2s',
            '&:hover': { transform:'scale(1.045)', boxShadow:'0 8px 32px #fbc02d88' }
           }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, color:'#ed689b' }}>{item.name}</Typography>
              <Typography variant="subtitle2" sx={{ color: '#f97e3a', fontWeight:600 }}>{item.desc}</Typography>
              <Divider sx={{ my: 1 }} />
              <Typography color="#f44336">熱量：{item.kcal} 大卡</Typography>
              <Typography variant="body2" color="#00BCD4" sx={{ mt: 1, fontWeight:600 }}>
                蛋白質 {item.protein}g ｜ 脂肪 {item.fat}g ｜ 碳水 {item.carb}g
              </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: 'flex-end', pb:1 }}>
              <Button size="small" variant="contained" sx={{ bgcolor:'#f97e3a', color:'#fff', ':hover': {bgcolor:'#ffb300'} }} onClick={() => addToBox(item)}>
                加入我的餐盒
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
      <Box sx={{ background: 'linear-gradient(90deg, #FFD6EC 65%, #FFF3E0 100%)', borderRadius: 3, px: { xs: 1, md: 4 }, py: 3, boxShadow:'0 2px 18px #ffd6ec33', mt:3 }}>
        <Typography variant="h5" sx={{ mb: 1, color: '#e04f9c', fontWeight:700, letterSpacing:1 }}>我的餐盒</Typography>
        {orderList.length > 0 ? (
          <>
            <List dense>
              {orderList.map((item, idx) => (
                <ListItem key={idx} button disablePadding onClick={()=>handleListItemClick(item)} sx={{cursor:'pointer', borderLeft:'3px solid #ed689b', bgcolor:'#fff', mb:1, borderRadius:1, transition:'background .2s', ':hover':{ bgcolor:'#ffe0f0' }}}>
                  <ListItemText
                    primary={<b style={{color:'#ed689b'}}>{item.name + ' (' + item.kcal + '大卡)'}</b>}
                    secondary={<span style={{color:'#689f38', fontWeight:500}}>蛋白質{item.protein}g／脂肪{item.fat}g／碳水{item.carb}g</span>}
                  />
                </ListItem>
              ))}
            </List>
            <Divider sx={{ my: 1, bgcolor:'#ffd6ec' }} />
            <Typography variant="subtitle1" sx={{ color:'#ff9800', fontWeight:600 }}>
              總熱量：{totalKcal} 大卡<br />
              總蛋白質：{totalProtein} g　總脂肪：{totalFat} g　總碳水：{totalCarb} g
            </Typography>
          </>
        ) : (
          <Typography color="#f97e3a" sx={{letterSpacing:1}}>尚未加入餐點，快選一份健康餐吧！</Typography>
        )}
      </Box>

      {/* 餐點詳情 Dialog */}
      <Dialog open={detailOpen} onClose={handleDetailClose}>
        {selected && (
          <>
            <DialogTitle>
              <Box display="flex" alignItems="center" gap={1}>
                {selected.icon}
                <span style={{fontWeight:600}}>{selected.name}</span>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Typography sx={{ mb: 1 }}>{selected.desc}</Typography>
              <Typography color="#f44336">熱量：{selected.kcal} 大卡</Typography>
              <Typography color="#00BCD4">蛋白質：{selected.protein} g</Typography>
              <Typography color="#fb8c00">脂肪：{selected.fat} g</Typography>
              <Typography color="#689f38">碳水化合物：{selected.carb} g</Typography>
              <Divider sx={{ my: 1 }} />
              <Typography color="#ed689b">{selected.suggest}</Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleDetailClose} sx={{ color:'#f97e3a' }}>關閉</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

    </Box>
  );
}

export default App;
