$gwx6_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_28 || [];
function gz$gwx6_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'title']])
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneXcnt'],[1,'']]])
Z([[6],[[7],[3,'cpsInfo']],[3,'length']])
Z([[2,'!'],[[7],[3,'showEmpty']]])
Z(z[5])
Z([[7],[3,'showEmpty']])
Z([[6],[[7],[3,'series']],[3,'list']])
Z([3,'id'])
Z([3,'selectSeries'])
Z([a,[3,'series__item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'series_item_selected'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[7],[3,'autoOpenFrom']])
Z([1,false])
Z([3,'qb_channel_e'])
Z([1,9000])
Z([[2,'||'],[[7],[3,'cityid']],[1,0]])
Z([[7],[3,'cityname']])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_28=true;
var x=['./package2/pages/price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_28_1()
var h9H=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,h9H)
var o0H=_n('view')
_rz(z,o0H,'class',3,e,s,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,4,e,s,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,5,e,s,gg)){oBI.wxVkey=1
}
var lCI=_v()
_(o0H,lCI)
if(_oz(z,6,e,s,gg)){lCI.wxVkey=1
}
var aDI=_v()
_(o0H,aDI)
if(_oz(z,7,e,s,gg)){aDI.wxVkey=1
}
cAI.wxXCkey=1
oBI.wxXCkey=1
lCI.wxXCkey=1
aDI.wxXCkey=1
_(r,o0H)
var tEI=_v()
_(r,tEI)
var eFI=function(oHI,bGI,xII,gg){
var fKI=_mz(z,'view',['bindtap',10,'class',1,'data-id',2,'data-name',3,'data-price',4],[],oHI,bGI,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,15,oHI,bGI,gg)){cLI.wxVkey=1
}
cLI.wxXCkey=1
_(xII,fKI)
return xII
}
tEI.wxXCkey=2
_2z(z,8,eFI,e,s,gg,tEI,'item','index','id')
var c8H=_v()
_(r,c8H)
if(_oz(z,16,e,s,gg)){c8H.wxVkey=1
var hMI=_mz(z,'app-inquiry-popup',['safeArea',17,'sceneNames',1,'zIndex',2],[],e,s,gg)
_(c8H,hMI)
}
var oNI=_mz(z,'app-inquiry',['customSelSpec',-1,'cityId',20,'cityName',1,'id',2],[],e,s,gg)
_(r,oNI)
var cOI=_n('app-privacy-setting')
_rz(z,cOI,'id',23,e,s,gg)
_(r,cOI)
c8H.wxXCkey=1
c8H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_28";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/price/index.wxml'] = [$gwx6_XC_28, './package2/pages/price/index.wxml'];else __wxAppCode__['package2/pages/price/index.wxml'] = $gwx6_XC_28( './package2/pages/price/index.wxml' );
	;__wxRoute = "package2/pages/price/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/price/index.js";define("package2/pages/price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../requests/request"),n=require("../../../utils/util.js"),d=require("../../../service/location.js"),s=[{into:"A",list:[{id:34e4,name:"安徽",list:[{id:340100,name:"合肥"},{id:340200,name:"芜湖"},{id:340300,name:"蚌埠"},{id:340400,name:"淮南"},{id:340500,name:"马鞍山"},{id:340600,name:"淮北"},{id:340700,name:"铜陵"},{id:340800,name:"安庆"},{id:341e3,name:"黄山"},{id:341100,name:"滁州"},{id:341200,name:"阜阳"},{id:341300,name:"宿州"},{id:341500,name:"六安"},{id:341600,name:"亳州"},{id:341700,name:"池州"},{id:341800,name:"宣城"}]}]},{into:"B",list:[{id:11e4,name:"北京",list:[{id:110100,name:"北京"}]}]},{into:"C",list:[{id:5e5,name:"重庆",list:[{id:500100,name:"重庆"}]}]},{into:"F",list:[{id:35e4,name:"福建",list:[{id:350100,name:"福州"},{id:350200,name:"厦门"},{id:350300,name:"莆田"},{id:350400,name:"三明"},{id:350500,name:"泉州"},{id:350600,name:"漳州"},{id:350700,name:"南平"},{id:350800,name:"龙岩"},{id:350900,name:"宁德"}]}]},{into:"G",list:[{id:44e4,name:"广东",list:[{id:440100,name:"广州"},{id:440200,name:"韶关"},{id:440300,name:"深圳"},{id:440400,name:"珠海"},{id:440500,name:"汕头"},{id:440600,name:"佛山"},{id:440700,name:"江门"},{id:440800,name:"湛江"},{id:440900,name:"茂名"},{id:441200,name:"肇庆"},{id:441300,name:"惠州"},{id:441400,name:"梅州"},{id:441500,name:"汕尾"},{id:441600,name:"河源"},{id:441700,name:"阳江"},{id:441800,name:"清远"},{id:441900,name:"东莞"},{id:442e3,name:"中山"},{id:445100,name:"潮州"},{id:445200,name:"揭阳"},{id:445300,name:"云浮"}]},{id:45e4,name:"广西",list:[{id:450100,name:"南宁"},{id:450200,name:"柳州"},{id:450300,name:"桂林"},{id:450400,name:"梧州"},{id:450500,name:"北海"},{id:450600,name:"防城港"},{id:450700,name:"钦州"},{id:450800,name:"贵港"},{id:450900,name:"玉林"},{id:451e3,name:"百色"},{id:451100,name:"贺州"},{id:451200,name:"河池"},{id:451300,name:"来宾"},{id:451400,name:"崇左"}]},{id:52e4,name:"贵州",list:[{id:520100,name:"贵阳"},{id:520200,name:"六盘水"},{id:520300,name:"遵义"},{id:520400,name:"安顺"},{id:522300,name:"黔西南"},{id:522600,name:"黔东南"},{id:522700,name:"黔南"}]},{id:62e4,name:"甘肃",list:[{id:620100,name:"兰州"},{id:620200,name:"嘉峪关"},{id:620300,name:"金昌"},{id:620400,name:"白银"},{id:620500,name:"天水"},{id:620600,name:"武威"},{id:620700,name:"张掖"},{id:620800,name:"平凉"},{id:620900,name:"酒泉"},{id:621e3,name:"庆阳"},{id:621100,name:"定西"},{id:621200,name:"陇南"},{id:622900,name:"临夏"}]}]},{into:"H",list:[{id:46e4,name:"海南",list:[{id:460100,name:"海口"},{id:460200,name:"三亚"}]},{id:41e4,name:"河南",list:[{id:410100,name:"郑州"},{id:410200,name:"开封"},{id:410300,name:"洛阳"},{id:410400,name:"平顶山"},{id:410500,name:"安阳"},{id:410600,name:"鹤壁"},{id:410700,name:"新乡"},{id:410800,name:"焦作"},{id:410900,name:"濮阳"},{id:411e3,name:"许昌"},{id:411100,name:"漯河"},{id:411200,name:"三门峡"},{id:411300,name:"南阳"},{id:411400,name:"商丘"},{id:411500,name:"信阳"},{id:411600,name:"周口"},{id:411700,name:"驻马店"}]},{id:42e4,name:"湖北",list:[{id:420100,name:"武汉"},{id:420200,name:"黄石"},{id:420300,name:"十堰"},{id:420500,name:"宜昌"},{id:420600,name:"襄阳"},{id:420700,name:"鄂州"},{id:420800,name:"荆门"},{id:420900,name:"孝感"},{id:421e3,name:"荆州"},{id:421100,name:"黄冈"},{id:421200,name:"咸宁"},{id:421300,name:"随州"},{id:422800,name:"恩施"}]},{id:43e4,name:"湖南",list:[{id:430100,name:"长沙"},{id:430200,name:"株洲"},{id:430300,name:"湘潭"},{id:430400,name:"衡阳"},{id:430500,name:"邵阳"},{id:430600,name:"岳阳"},{id:430700,name:"常德"},{id:430800,name:"张家界"},{id:430900,name:"益阳"},{id:431e3,name:"郴州"},{id:431100,name:"永州"},{id:431200,name:"怀化"},{id:431300,name:"娄底"},{id:433100,name:"湘西"}]},{id:13e4,name:"河北",list:[{id:130100,name:"石家庄"},{id:130200,name:"唐山"},{id:130300,name:"秦皇岛"},{id:130400,name:"邯郸"},{id:130500,name:"邢台"},{id:130600,name:"保定"},{id:130700,name:"张家口"},{id:130800,name:"承德"},{id:130900,name:"沧州"},{id:131e3,name:"廊坊"},{id:131100,name:"衡水"}]},{id:23e4,name:"黑龙江",list:[{id:230100,name:"哈尔滨"},{id:230200,name:"齐齐哈尔"},{id:230300,name:"鸡西"},{id:230400,name:"鹤岗"},{id:230500,name:"双鸭山"},{id:230600,name:"大庆"},{id:230700,name:"伊春"},{id:230800,name:"佳木斯"},{id:230900,name:"七台河"},{id:231e3,name:"牡丹江"},{id:231100,name:"黑河"},{id:231200,name:"绥化"},{id:232700,name:"大兴安岭"}]}]},{into:"J",list:[{id:32e4,name:"江苏",list:[{id:320100,name:"南京"},{id:320200,name:"无锡"},{id:320300,name:"徐州"},{id:320400,name:"常州"},{id:320500,name:"苏州"},{id:320600,name:"南通"},{id:320700,name:"连云港"},{id:320800,name:"淮安"},{id:320900,name:"盐城"},{id:321e3,name:"扬州"},{id:321100,name:"镇江"},{id:321200,name:"泰州"},{id:321300,name:"宿迁"}]},{id:36e4,name:"江西",list:[{id:360100,name:"南昌"},{id:360200,name:"景德镇"},{id:360300,name:"萍乡"},{id:360400,name:"九江"},{id:360500,name:"新余"},{id:360600,name:"鹰潭"},{id:360700,name:"赣州"},{id:360800,name:"吉安"},{id:360900,name:"宜春"},{id:361e3,name:"抚州"},{id:361100,name:"上饶"}]},{id:22e4,name:"吉林",list:[{id:220100,name:"长春"},{id:220200,name:"吉林"},{id:220300,name:"四平"},{id:220400,name:"辽源"},{id:220500,name:"通化"},{id:220600,name:"白山"},{id:220700,name:"松原"},{id:220800,name:"白城"},{id:222400,name:"延边"}]}]},{into:"L",list:[{id:21e4,name:"辽宁",list:[{id:210100,name:"沈阳"},{id:210200,name:"大连"},{id:210300,name:"鞍山"},{id:210400,name:"抚顺"},{id:210500,name:"本溪"},{id:210600,name:"丹东"},{id:210700,name:"锦州"},{id:210800,name:"营口"},{id:210900,name:"阜新"},{id:211e3,name:"辽阳"},{id:211100,name:"盘锦"},{id:211200,name:"铁岭"},{id:211300,name:"朝阳"},{id:211400,name:"葫芦岛"}]}]},{into:"N",list:[{id:64e4,name:"宁夏",list:[{id:640100,name:"银川"},{id:640200,name:"石嘴山"},{id:640300,name:"吴忠"},{id:640400,name:"固原"}]},{id:15e4,name:"内蒙古",list:[{id:150100,name:"呼和浩特"},{id:150200,name:"包头"},{id:150300,name:"乌海"},{id:150400,name:"赤峰"},{id:150500,name:"通辽"},{id:150600,name:"鄂尔多斯"},{id:150700,name:"呼伦贝尔"},{id:150800,name:"巴彦淖尔"},{id:150900,name:"乌兰察布"},{id:152200,name:"兴安盟"},{id:152500,name:"锡林郭勒盟"}]}]},{into:"Q",list:[{id:63e4,name:"青海",list:[{id:630100,name:"西宁"},{id:632800,name:"海西"}]}]},{into:"S",list:[{id:61e4,name:"陕西",list:[{id:610100,name:"西安"},{id:610200,name:"铜川"},{id:610300,name:"宝鸡"},{id:610400,name:"咸阳"},{id:610500,name:"渭南"},{id:610600,name:"延安"},{id:610700,name:"汉中"},{id:610800,name:"榆林"},{id:610900,name:"安康"},{id:611e3,name:"商洛"}]},{id:51e4,name:"四川",list:[{id:510100,name:"成都"},{id:510300,name:"自贡"},{id:510400,name:"攀枝花"},{id:510500,name:"泸州"},{id:510600,name:"德阳"},{id:510700,name:"绵阳"},{id:510800,name:"广元"},{id:510900,name:"遂宁"},{id:511e3,name:"内江"},{id:511100,name:"乐山"},{id:511300,name:"南充"},{id:511400,name:"眉山"},{id:511500,name:"宜宾"},{id:511600,name:"广安"},{id:511700,name:"达州"},{id:511800,name:"雅安"},{id:511900,name:"巴中"},{id:512e3,name:"资阳"},{id:513400,name:"凉山"}]},{id:31e4,name:"上海",list:[{id:310100,name:"上海"}]},{id:14e4,name:"山西",list:[{id:140100,name:"太原"},{id:140200,name:"大同"},{id:140300,name:"阳泉"},{id:140400,name:"长治"},{id:140500,name:"晋城"},{id:140600,name:"朔州"},{id:140700,name:"晋中"},{id:140800,name:"运城"},{id:140900,name:"忻州"},{id:141e3,name:"临汾"},{id:141100,name:"吕梁"}]},{id:37e4,name:"山东",list:[{id:370100,name:"济南"},{id:370200,name:"青岛"},{id:370300,name:"淄博"},{id:370400,name:"枣庄"},{id:370500,name:"东营"},{id:370600,name:"烟台"},{id:370700,name:"潍坊"},{id:370800,name:"济宁"},{id:370900,name:"泰安"},{id:371e3,name:"威海"},{id:371100,name:"日照"},{id:371200,name:"莱芜"},{id:371300,name:"临沂"},{id:371400,name:"德州"},{id:371500,name:"聊城"},{id:371600,name:"滨州"},{id:371700,name:"菏泽"}]}]},{into:"T",list:[{id:12e4,name:"天津",list:[{id:120100,name:"天津"}]},{id:54e4,name:"西藏",list:[{id:540100,name:"拉萨"}]}]},{into:"X",list:[{id:65e4,name:"新疆",list:[{id:650100,name:"乌鲁木齐"},{id:650200,name:"克拉玛依"},{id:652300,name:"昌吉"},{id:652800,name:"巴音郭楞"},{id:652900,name:"阿克苏"},{id:653100,name:"喀什"},{id:653200,name:"和田"},{id:654e3,name:"伊犁"},{id:654300,name:"阿勒泰"}]}]},{into:"Y",list:[{id:53e4,name:"云南",list:[{id:530100,name:"昆明"},{id:530300,name:"曲靖"},{id:530400,name:"玉溪"},{id:530500,name:"保山"},{id:530600,name:"昭通"},{id:530700,name:"丽江"},{id:530800,name:"普洱"},{id:530900,name:"临沧"},{id:532300,name:"楚雄"},{id:532500,name:"红河"},{id:532600,name:"文山"},{id:532800,name:"西双版纳"},{id:532900,name:"大理"},{id:533100,name:"德宏"},{id:533300,name:"怒江"}]}]},{into:"Z",list:[{id:33e4,name:"浙江",list:[{id:330100,name:"杭州"},{id:330200,name:"宁波"},{id:330300,name:"温州"},{id:330400,name:"嘉兴"},{id:330500,name:"湖州"},{id:330600,name:"绍兴"},{id:330700,name:"金华"},{id:330800,name:"衢州"},{id:330900,name:"舟山"},{id:331e3,name:"台州"},{id:331100,name:"丽水"}]}]}],m={};Page({data:{autoOpenFrom:"",series:{name:"",logo:"",minprice:"",maxprice:"",current:"",show:!1,list:[]},pageindex:1,list:[],isIphoneX:getApp().globalData.isIphoneX,cityname:"全国",specname:"全部车型",logo:"",navigationBarHeight:getApp().globalData.navigationBarHeight},onLoad:function(e){s.forEach((function(e){(e.list||[]).forEach((function(e){m[e.id]=e.name,(e.list||[]).forEach((function(e){m[e.id]=e.name}))}))})),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_ownerprice_list_pv",e),getApp().ah_stat().Event.stat("evt","show","autowx_selection_brand_series_ownerprice_liebiao_show"),this.data.linkids=function(e){if(getApp().globalData.isQB)switch(e){case"车系综述":return["xs_wxapp_9999999999_CXCZJGLBXJAN_0000_sRNuNCis","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_nxrN29QL"];case"车型综述":return["xs_wxapp_9999999999_CXCZJGLBXJAN_0000_DvNLxg6T","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_6mqSXsON"];case"sitemap":return["xs_iOS_9999999999_QBXCXZRSSCZJGLB_0000_8FwkVm2m","xs_iOS_9999999999_QBXCXZRSSCZJGXQ_0000_FYQvlljm"];default:return["xs_wxapp_9999999999_CZJGXQYXJ_0000_3gBxOOcy","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_XaE4BWt6"]}else switch(e){case"车系综述":return["xs_wxapp_9999999999_CZJGXQYXJ_0000_3gBxOOcy","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_XaE4BWt6"];case"车型综述":return["xs_wxapp_9999999999_CZJGLBYXJ_0000_fwGncUEC","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_Ds8D000l"];case"sitemap":return["xs_iOS_9999999999_QBXCXZRSSCZJGLB_0000_8FwkVm2m","xs_iOS_9999999999_QBXCXZRSSCZJGXQ_0000_FYQvlljm"];default:return["xs_wxapp_9999999999_CZJGXQYXJ_0000_3gBxOOcy","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_XaE4BWt6"]}}(e.wherefrom),this.data.seriesid=parseInt(e.seriesid||0),this.data.specid=parseInt(e.specid||0),e.specname&&this.setData({specname:e.specname}),this.setData({autoOpenFrom:e.auto_open_from||"",state:e.state||0});e.cityid&&this.setData({cityid:e.cityid,cityname:e.cityname}),this.getLocation(),this.getSeriesInfo()},onShow:function(e){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{getApp().ah_stat().pvBegin("package2/pages/price/index")}catch(e){}var i=getCurrentPages(),a=i[i.length-1];a.data.selcity&&(this.setData({cityid:a.data.selcity.id,cityname:a.data.selcity.name}),this.data.selcity="",this.data.pageindex=1,wx.pageScrollTo({scrollTop:0,duration:0}),this.getData()),a.data.selSpec&&(this.setData({specid:a.data.selSpec.specId,specname:a.data.selSpec.specName}),this.data.selSpec="",this.data.pageindex=1,wx.pageScrollTo({scrollTop:0,duration:0}),this.getData())},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/price/index",{seriesid:this.data.seriesid})}catch(e){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/price/index",{seriesid:this.data.seriesid})}catch(e){}},onReady:function(){},getLocation:function(){var e=this;d.getArea().then((function(i){e.setData({cityid:i.cityid,cityname:i.cityname}),e.getData(),e.data.seriesid&&e.getSpecDetail()}))},getSpecDetail:function(){var e=this.data,i=e.seriesid,a=e.cityid,d=this;t.specDetailBySeriesid({data:{cityId:a,seriesid:i}}).then((function(e){if(e&&e.result.length>=1){var i=[];e.result[0].specgroup.forEach((function(e){e.specitems.forEach((function(e){d.data.specid&&(e.checked=e.id==d.data.specid),i.push(e)}))})),d.setData({"series.list":i})}})).catch((function(e){n.error(e)}))},getSeriesInfo:function(){var e=this;if(this.data.seriesid){var i={data:{seriesid:this.data.seriesid}};t.getSeriesInfoById(i).then((function(i){0==i.returncode&&e.setData({logo:i.result.logo})}))}},onReachBottom:function(e){this.data.lowerbusy?console.log("加载正忙…"):(this.setData({lowerbusy:!0}),this.data.pageindex=this.data.pageindex+1,this.getData())},priceItemTap:function(e){var i=this.data.seriesid,a=e.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","autowx_selection_brand_series_ownerprice_click");var t=this.data.linkids[1];wx.navigateTo({url:"/package2/pages/price/detail?seriesid=".concat(i||0,"&id=").concat(a,"&linkid=").concat(t)})},getData:function(){this.data.specid?this.GetJiageListBySpec():this.GetJiageList(),this.getGouCheYouHui()},GetJiageList:function(){var e=this,d={data:{seriesid:this.data.seriesid,pageindex:this.data.pageindex}};if(this.data.cityid&&(d.data.cityid=this.data.cityid),t.GetJiageList(d).then(function(){var t=a(i().mark((function a(t){var n;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(t.result){i.next=3;break}return e.setData({showEmpty:!0}),i.abrupt("return");case 3:t.result.list.forEach((function(e){e.nakedPrice=(e.nakedPrice/1e4).toFixed(2),e.fullPrice=(e.fullPrice/1e4).toFixed(2),e.cityname=m[e.cityId],e.CreateTime=e.CreateTime.split(" ")[0]})),n=[],1==e.data.pageindex?(n=t.result.list||[],e.setData({showEmpty:0==n.length})):n=e.data.list.concat(t.result.list),e.setData({title:t.result.seriesname,list:n,lowerbusy:!1,seriesid:t.result.seriesid,loadingPageEnd:t.result.list.length<10});case 7:case"end":return i.stop()}}),a)})));return function(e){return t.apply(this,arguments)}}()).catch((function(e){n.error(e),wx.showToast({icon:"none",title:"加载失败"})})),this.data.seriesid){var s={data:{seriesid:this.data.seriesid}};t.getSeriesInfoById(s).then((function(i){var a=i.result;e.setData({state:a.state},(function(){e.observerInquiry(a.state)}))}))}},GetJiageListBySpec:function(){var e=this,d={data:{specid:this.data.specid,pageindex:this.data.pageindex}};this.data.cityid&&(d.data.cityid=this.data.cityid),t.GetJiageListBySpec(d).then(function(){var t=a(i().mark((function a(t){var n;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(t.result||1!=e.data.pageindex||e.setData({showEmpty:!0}),t.result){i.next=3;break}return i.abrupt("return");case 3:(t.result.list||[]).forEach((function(e){e.nakedPrice=(e.nakedPrice/1e4).toFixed(2),e.fullPrice=(e.fullPrice/1e4).toFixed(2),e.ShoppingTime=e.shoppingtime,e.cityname=m[e.cityId],e.CreateTime=e.CreateTime.split(" ")[0]})),n=[],1==e.data.pageindex?(n=t.result.list||[],e.setData({showEmpty:0==n.length})):n=e.data.list.concat(t.result.list),e.setData({list:n,lowerbusy:!1,loadingPageEnd:t.result.list.length<10}),t.result.specname&&e.setData({specname:t.result.specname||"全部车型"}),t.result.seriesname&&(e.setData({title:t.result.seriesname}),wx.setNavigationBarTitle({title:t.result.seriesname}));case 9:case"end":return i.stop()}}),a)})));return function(e){return t.apply(this,arguments)}}()).catch((function(e){n.error(e),wx.showToast({icon:"none",title:"加载失败"})}));var s={data:{specId:this.data.specid}};console.log(s),t.getSpecInfoquick(s).then((function(i){var a=i.result;e.setData({state:a.state},(function(){e.observerInquiry(a.state)}))}))},getGouCheYouHui:function(e){var n=this;return a(i().mark((function e(){var a,d,s,m,r,c;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data,d=a.cityid,s=a.seriesid,m={data:{showWhere:0,excludeFree:0,cityId:d||110100,seriesIds:s}},e.prev=2,e.next=5,t.getFacSkuListByShowWhere(m);case 5:r=e.sent,c=r.result,n.setData({cpsInfo:c}),getApp().AH_STAT.Event.stat("evt","show","cps_entry_page_show",{flbnb:6848420,sku_id:"5454",city_id:d||0,series_id:s||0,ext_jump_series:s||0,ext_entry_series:s||0}),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(2),console.log(e.t0);case 14:case"end":return e.stop()}}),e,null,[[2,11]])})))()},itemtap:function(e){var i=e.currentTarget.dataset.id;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(i)})},cityTap:function(){var e=this.data.cityid||0;wx.navigateTo({url:"/view/city/index?cityid=".concat(e,"&nationwide=1")})},selectSeries:function(i){console.log(i);var a=i.target.dataset.id;this.data.specid=a,this.data.pageindex=1;var t=this.data.series.list;t=t.map((function(i){return e(e({},i),{},{checked:i.id==a})})),this.setData({"series.list":t,"series.show":!1}),this.getData()},onShareTimeline:function(){var e=this.options;return{imageUrl:this.data.logo,title:"汽车之家-告诉你一个秘密，车主成交底价就在这里",query:n.setQueryParam(e).replace("?","")}},onShareAppMessage:function(e){this.setData({navigationHidden:!0,navigationBarHeight:0});var i="";return i=this.data.cityid?"/package2/pages/price/index?seriesid=".concat(this.data.seriesid,"&specid=").concat(this.data.specid,"&cityid=").concat(this.data.cityid,"&cityname=").concat(this.data.cityname,"&state=").concat(this.data.state):"/package2/pages/price/index?seriesid=".concat(this.data.seriesid,"&specid=").concat(this.data.specid,"&state=").concat(this.data.state),getApp().globalShareAction({title:"汽车之家",path:i})},xunjiaTap:function(e){var i=this.data.seriesid,a=this.data.specid;if(20==this.data.state||30==this.data.state){getApp().ah_stat().Event.stat("evt","click","autowx_selection_brand_series_ownerprice_liebiao_price_click");var t=this.data.linkids[0];getApp().inquiry({seriesid:this.data.seriesid,specid:this.data.specid||0,linkid:t}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:t,seriesid:i,specid:a})}},specSelTap:function(){var e=this.data.seriesid||0,i=this.data.specid||0;wx.navigateTo({url:"/package2/pages/select/spec?seriesid=".concat(e,"&specid=").concat(i)})},observerInquiry:function(e){if(20==e||30==e){var i=this.data,a=i.seriesid,t=i.linkids;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:t[0],seriesid:a})}},onClickGetDiscount:function(e){var i=wx.getStorageSync("cachekey.userinfo");if(i&&i.data&&i.data.userid){var a=e.currentTarget.dataset,t=a.seriesid,n=a.url,d=this.data,s=d.cityid,m=d.seriesid,r=getApp().globalData.inquiryAppKeyId,c="".concat(n,"&seriesId=").concat(t,"&pmo-business-id=").concat(r,"&pmo-task-id=376&pmo-link-id=xs_iOS_9999999999_XCXCPSGGLCZJGY_0000_ZjuVskq0"),o=encodeURIComponent(c);wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(o)}),getApp().AH_STAT.Event.stat("evt","show","cps_entry_page_click",{flbnb:6848420,sku_id:"5454",city_id:s||0,series_id:m||0,ext_jump_series:m||0,ext_entry_series:m||0})}else wx.navigateTo({url:"/view/login/authorize/index"})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/price/index.js'});require("package2/pages/price/index.js");