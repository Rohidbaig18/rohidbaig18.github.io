"""Download the chosen Unsplash photos, resize to webp, and write src/photos.json with credits."""
import urllib.request as u, concurrent.futures as c, io, json
from PIL import Image
P='''pool-swim 1488345979593-09db0f85545f Alex_Bertha Jyg7xHRmXiU 1700
deck-sun 1582719508461-905c673771fd @akaunas xEaAoizNFV8 1700
sea-blue 1735770517146-e95c872226fc Meg_von_Haartman L6XwCOFpom4 1700
pool-day 1769149255670-aa0ad6428dd6 Long_Chung e-qc6bnvYjo 1400
pool-night 1784750587673-ec7494c2c2f1 Niklas 4A-R4kXR7iw 1700
cliff-dusk 1565078441271-06a7b1a4772c @soedemads izJ8vFGHRVA 1700
terrace 1707485318392-150797766d0d @heythisisyulia cq8Vv4Zd_rA 1400
cliff-house 1579187560114-de0f763d7dd0 @nick_g_pics MGpLPV-sD6c 1400
beach-table 1691677749553-1b6c76821339 @umlingo2020 cJ2U3Jgnbns 1400
room-teak 1611892440504-42a792e24d32 @visualsofdana T5pL6ciEn-I 1400
room-wave 1731336478850-6bce7235e320 @antonioaaaraujo WWYF8Lts8Ho 1400
room-garden 1721216596273-586bfde422e7 @spxclicks mOMk_bTLDwo 1400
room-dusk 1776761363365-ad83248b93df @antonioaaaraujo uZoA9WaygLQ 1400
stairs-wall 1520529890308-f503006340b4 @rubengargar R-wQExeiGrc 1400
stairs-window 1448318440207-ef1893eb8ac0 @toddquackenbush JJB_K8aCPU4 1400
stairs-shadow 1605408882110-5a97cac2210a @kharaoke V4t8fdkbcrg 1400
splash 1510090658125-0706ab1d38e1 @heyquilia TtlSPDneJgM 1400
rain-jump 1578945064939-d4471005910d @danny_lincoln X1_sFIFb1Zc 1300
night-cross 1647419671408-ca9d45214595 @clayleconey Q7nGltfoZYk 1400
rain-street 1696546026095-61ae49810e4d @shnipelson 3Y0BpAf50j4 1200
mug-white 1514228742587-6b1558fcca3d @nordwood nDd3dIkkOLo 1000
mugs-cream 1687158179173-b9f3eac1fde9 @sareh102 7FdGXKejOE0 900
mugs-bright 1704663198277-f3671defb217 @rashedpaykary FfgHlb-QBA8 900
cup-stripe 1721240248724-02de6bc7af5e @margarita30 B-tQp-wLwVY 1000
flags 1593118845043-359e5f628214 @hansjurgen007 MrW_AqAFNR0 1500
valley 1643368214091-6af1a029aee0 @thenexcanpictures TzeoULMYyEQ 1500
horse 1774798367352-dd73c74db5cf @paddmasambhav XbiBeEo0T-A 1500
pangong 1467094568967-95f87ee9c873 @vikasananddev hkdYTy3jCyY 1500
palms-fog 1679934409073-838c884261fb @hardikmonga GfFsbhNOW5c 1500
fern 1603470154145-338ce5c263fb @tonyzebastian 3RQI4bWo5uE 1100
leaves-dark 1716349097569-b9da62aea32c @destrage Q2d9iE-_qBs 1100
light-trails 1682220784379-e0ce4380db64 @robseize O1k051lk3Qo 1100
star-trail 1512554533657-0f11f53cde5a @antoinerault D7oG7UPnGRs 1400
light-swirl 1650142168479-73428d024ee6 @secondsight N8jlZw8L1FU 1100
mug-sun 1662038271111-5b1c0b4157e8 @aim52 u1QfqxhsrXQ 1100
mug-steam 1677846092922-5b685ba0afb2 @innaka13 YcbkFEPdOJ0 1100
mug-window 1524060279306-45f990101bf9 @benkolde ZAtS8cfdiWY 1100
shutters 1559406041-c7d2b2e98690 @itsomidarmin 2GHCdtW45Uw 1100
cart 1693845609171-dc73c1132cf9 @underroot zESi3H57KgM 1100
crossing 1624368572992-e91b6783788c @vansh264 x6YaQKj9oNk 1100
biryani 1589302168068-964664d93dc0 @shreyaksingh 0j4bisyPo3M 900
biryani-bowl 1631515243349-e0cb75fb8d3a @chefmariii ysmeQt1dzcw 900
dosa 1668236543090-82eba5ee5976 @paul19977 5oF7d_hPJG4 1300
dosa-tray 1743517894265-c86ab035adef @zoshuacolah zKmzgVixk_I 1300
curry 1565557623262-b51c2513a641 @amir_v_ali ZSukCSw5VV4 1100
thali 1755090154823-2832067d402b @anil_sharma_india 4UilGRheHng 1100
palak 1767114915936-745dd372f1d8 @chetanya_designs _bAW_ln_-Zs 1100
chai 1628702774354-f09e4a167a8e @theshubhamdhage XAWpsCqCKfw 900
feast 1734330931856-77cdf1b5bba9 @prithiviraj hGAyFWv2Q34 1400
bowl 1610128361323-6e941c97f023 @suboceramics vG9Y8YvzdSQ 1000
jars 1631125916276-69bcd14e3980 @yana_hurska N5mE5dJotiA 1000
vase-orange 1674390521253-79caf82d0ceb @cindybartillon THtfRdrK0nI 1000
stack 1660721671073-e139688fa3cf @whyomywhy Uo2W75MB8uU 1000
vases 1677761640321-b80251be00ca @toma_ha tSkPbVkiCqY 1000'''
rows=[l.split() for l in P.splitlines()]
def g(r):
    n,i,by,pid,w=r
    d=u.urlopen(u.Request(f'https://images.unsplash.com/photo-{i}?w={w}&q=88&fm=jpg',headers={'User-Agent':'Mozilla/5.0'}),timeout=40).read()
    m=Image.open(io.BytesIO(d)).convert('RGB'); m.save(f'assets/ph/{n}.webp',quality=76,method=5); return n,dict(w=m.width,h=m.height,by=by,id=pid)
with c.ThreadPoolExecutor(8) as x: R=dict(x.map(g,rows))
json.dump(R,open('src/photos.json','w'),indent=1); print(len(R))
F=[r[0] for r in rows[-14:]]; S=Image.new('RGB',(7*200,2*200))
for k,n in enumerate(F):
    m=Image.open(f'assets/ph/{n}.webp'); m.thumbnail((196,196)); S.paste(m,(k%7*200,k//7*200))
S.save('art/food.png')
