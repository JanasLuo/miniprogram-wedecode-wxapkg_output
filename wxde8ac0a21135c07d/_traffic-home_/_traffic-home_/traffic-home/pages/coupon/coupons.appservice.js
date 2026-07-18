$gwx86_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_5 || [];
function gz$gwx86_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupons-container'])
Z([[7],[3,'navList']])
Z([3,'index'])
Z([3,'checkSubTab'])
Z([a,[3,'sub-tab-item '],[[2,'?:'],[[2,'=='],[[7],[3,'activeType']],[[6],[[7],[3,'item']],[3,'type']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'count']],[1,0]])
Z([3,'changeSwiper'])
Z([3,'swiper-view'])
Z([[7],[3,'current']])
Z([3,'200'])
Z(z[1])
Z(z[2])
Z([3,'handleScroll'])
Z([3,'loadCoupons'])
Z([3,'swiper-item'])
Z([a,[3,'scroll-'],z[5]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'swiperData']],[3,'length']],[1,0]])
Z([3,'s-v'])
Z([3,'sIndex'])
Z([3,'it'])
Z([[6],[[7],[3,'item']],[3,'swiperData']])
Z(z[20])
Z([[7],[3,'fromPage']])
Z([[7],[3,'it']])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'complete']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'complete']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'count']],[1,0]],[[2,'=='],[[7],[3,'isLoading']],[1,false]]])
Z([3,'e-page-container'])
Z([[2,'!'],[[7],[3,'isError']]])
Z([3,'empty-image'])
Z([3,'https://p0.meituan.net/travelcube/5333ea24b65195bd1e34377d74f13ba737084.png'])
Z([3,'error-image'])
Z([3,'https://p1.meituan.net/travelcube/a1776305d17478e76520d934e834c5a830787.png'])
Z([[2,'!=='],[[7],[3,'fromPage']],[[7],[3,'fromPageTypeH5']]])
Z([[7],[3,'bottomTabs']])
Z([3,'20002'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_5=true;
var x=['./traffic-home/pages/coupon/coupons.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_5_1()
var cGC=_n('view')
_rz(z,cGC,'class',0,e,s,gg)
var lIC=_v()
_(cGC,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-tab',3],[],eLC,tKC,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,7,eLC,tKC,gg)){oPC.wxVkey=1
}
oPC.wxXCkey=1
_(bMC,xOC)
return bMC
}
lIC.wxXCkey=2
_2z(z,1,aJC,e,s,gg,lIC,'item','index','index')
var fQC=_mz(z,'swiper',['bindchange',8,'class',1,'current',2,'duration',3],[],e,s,gg)
var cRC=_v()
_(fQC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',14,'bindscrolltolower',1,'class',2,'id',3],[],cUC,oTC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,18,cUC,oTC,gg)){tYC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',19,cUC,oTC,gg)
var o4C=_v()
_(b1C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_mz(z,'couponItem',['fromPage',24,'info',1,'type',2],[],h7C,c6C,gg)
_(o8C,o0C)
return o8C
}
o4C.wxXCkey=4
_2z(z,22,f5C,cUC,oTC,gg,o4C,'it','sIndex','sIndex')
var o2C=_v()
_(b1C,o2C)
if(_oz(z,27,cUC,oTC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,28,cUC,oTC,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(tYC,b1C)
}
var eZC=_v()
_(aXC,eZC)
if(_oz(z,29,cUC,oTC,gg)){eZC.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',30,cUC,oTC,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,31,cUC,oTC,gg)){aBD.wxVkey=1
var tCD=_mz(z,'image',['class',32,'src',1],[],cUC,oTC,gg)
_(aBD,tCD)
}
else{aBD.wxVkey=2
var eDD=_mz(z,'image',['class',34,'src',1],[],cUC,oTC,gg)
_(aBD,eDD)
}
aBD.wxXCkey=1
aBD.wxXCkey=3
aBD.wxXCkey=3
_(eZC,lAD)
}
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
eZC.wxXCkey=3
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=4
_2z(z,12,hSC,e,s,gg,cRC,'item','index','index')
_(cGC,fQC)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,36,e,s,gg)){oHC.wxVkey=1
var bED=_mz(z,'switch-tab',['bottomIcons',37,'currentId',1],[],e,s,gg)
_(oHC,bED)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/coupon/coupons.wxml'] = [$gwx86_XC_5, './traffic-home/pages/coupon/coupons.wxml'];else __wxAppCode__['traffic-home/pages/coupon/coupons.wxml'] = $gwx86_XC_5( './traffic-home/pages/coupon/coupons.wxml' );
	;__wxRoute = "traffic-home/pages/coupon/coupons";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/coupon/coupons.js";define("traffic-home/pages/coupon/coupons.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/toConsumableArray"),i=a(require("../../common/utils")),s=t(require("../../common/request/request")),n=require("../index/bussiness"),r=t(require("./lxstat")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),u=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l=(0,i.makeEnum)({0:"availableList",1:"usedList",2:"unAvailableList"}),d={availableList:{currentPage:0,data:[]},usedList:{currentPage:0,data:[]},unAvailableList:{currentPage:0,data:[]}};u({data:{navList:[{type:"availableList",title:"待使用",index:0,subTitle:"",complete:!1,swiperData:[]},{type:"usedList",title:"已使用",index:1,subTitle:"",complete:!1,swiperData:[]},{type:"unAvailableList",title:"已失效",index:2,subTitle:"",complete:!1,swiperData:[]}],statusBarHeight:0,titleBarHeight:0,activeType:"availableList",current:0,isLoading:!1,isError:!1,bottomTabs:[],fromPage:"",fromPageTypeH5:"kxmb_wx_h5"},setNavHeight:function(){var t=o.getSystemInfoSync(),a=t.statusBarHeight,e=(t.screenWidth,o.getMenuButtonBoundingClientRect()),i=(e.width,e.height),s=(e.left,e.top);e.right;this.setData({statusBarHeight:a,titleBarHeight:i+2*(s-a)})},navigateBack:function(){"kxmb_wx_h5"===this.data.fromPage?o.navigateBack():o.redirectTo({url:"/traffic-home/pages/index/index"})},groupList:function(t,a){var e=0,i=[];return t.forEach((function(t,s){i[e]||(i[e]=[]),i[e].push(t),(s+1)%a==0&&e++})),i},getMineCoupons:function(){var t=this;this.setData({isLoading:!0});var a="Android"===i.default.getOS()?"android":"iphone";return(0,s.default)("trafficApi.coupop",{showLoading:!0,data:"kxmb_wx_h5"===this.data.fromPage?{src:"kxmb_wx_h5",fromid:"".concat("kxmb_wx_h5","_").concat(a)}:null}).then((function(a){a&&0===parseInt(a.status)&&a.data?(t.resDataAdapter(a.data),t.setData({isLoading:!1})):(t.resDataAdapter({}),t.setData({isError:!0,isLoading:!1}))})).catch((function(){o.hideLoading(),t.setData({isError:!0,isLoading:!1})}))},resDataAdapter:function(t){var a=t.availableList,e=void 0===a?[]:a,i=t.usedList,s=void 0===i?[]:i,n=t.unAvailableList,r=void 0===n?[]:n,o=this.data.navList;o[0].count=e.length,o[1].count=s.length,o[2].count=r.length,d.availableList.data=this.groupList(e,6),d.usedList.data=this.groupList(s,6),d.unAvailableList.data=this.groupList(r,6),o[0].swiperData=d.availableList.data[0],o[1].swiperData=d.usedList.data[0],o[2].swiperData=d.unAvailableList.data[0],d.availableList.data.length<=1&&(o[0].complete=!0),d.usedList.data.length<=1&&(o[1].complete=!0),d.unAvailableList.data.length<=1&&(o[2].complete=!0),this.setData({navList:o})},handleScroll:function(){},changeSwiper:function(t){var a=t.detail.current,e=this.data.navList;this.setData({activeType:e[a].type})},allowLoad:!0,loadCoupons:function(){var t=this;if(!1!==this.allowLoad){this.allowLoad=!1;var a,i=this.data,s=i.activeType,n=i.navList,r=++d[s].currentPage;if(r<d[s].data.length)(a=n[l[s]].swiperData).push.apply(a,e(d[s].data[r]));else n[l[s]].complete=!0;this.setData({navList:n}),setTimeout((function(){t.allowLoad=!0}),500)}},checkSubTab:function(t){var a=t.currentTarget.dataset,e=a.index,i=a.tab;this.setData({activeType:i,current:e}),this.data.navList[e]&&r.default.tabClick(this.data.navList[e].title)},handleErrBtn:function(){this.getMineCoupons()},onLoad:function(t){r.default.couponPV(),this.setNavHeight();var a=o.getStorageSync("/traffic/bottom-tabs");this.setData({bottomTabs:a||n.defaultTabs,fromPage:t&&t.fromPage})},onShow:function(){this.getMineCoupons(),Object.keys(d).forEach((function(t){d[t].currentPage=0}))},onReady:function(){}});
},{isPage:true,isComponent:true,currentFile:'traffic-home/pages/coupon/coupons.js'});require("traffic-home/pages/coupon/coupons.js");