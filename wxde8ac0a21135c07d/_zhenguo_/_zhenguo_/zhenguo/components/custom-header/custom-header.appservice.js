$gwx29_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_3 || [];
function gz$gwx29_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-header'])
Z([a,[3,'background:'],[[7],[3,'bgcolor']],[3,';'],[[2,'?:'],[[7],[3,'containerPaddingBottomPx']],[[2,'+'],[[2,'+'],[1,'padding-bottom:'],[[7],[3,'containerPaddingBottomPx']]],[1,'px;']],[1,'']]])
Z([3,'custom-header-container'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],[3,'px;'],[[2,'?:'],[[7],[3,'headerWidth']],[[2,'+'],[1,'width:'],[[7],[3,'headerWidth']]],[1,'']]])
Z([3,'onLeftClick'])
Z([[2,'==='],[[7],[3,'icon']],[1,'back']])
Z([3,'back-arrow'])
Z([3,'https://p0.meituan.net/travelcube/cbd1bf45d9415d6ad706e0f8ca7a5f39210.png'])
Z([[2,'!'],[[7],[3,'icon']]])
Z([3,'left'])
Z([3,'onCenterClick'])
Z([3,'ch__center-container'])
Z([[7],[3,'title']])
Z([[2,'!'],[[7],[3,'title']]])
Z([3,'center'])
Z([3,'onRightClick'])
Z([3,'right'])
Z([3,'fixed-top'])
Z([[7],[3,'needPlaceholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_3=true;
var x=['./zhenguo/components/custom-header/custom-header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_3_1()
var o6=_n('view')
var c8=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h9=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var o0=_n('view')
_rz(z,o0,'bindtap',4,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,5,e,s,gg)){cAB.wxVkey=1
var lCB=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(cAB,lCB)
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,8,e,s,gg)){oBB.wxVkey=1
var aDB=_n('slot')
_rz(z,aDB,'name',9,e,s,gg)
_(oBB,aDB)
}
cAB.wxXCkey=1
cAB.wxXCkey=3
oBB.wxXCkey=1
_(h9,o0)
var tEB=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,12,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,13,e,s,gg)){bGB.wxVkey=1
var oHB=_n('slot')
_rz(z,oHB,'name',14,e,s,gg)
_(bGB,oHB)
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(h9,tEB)
var xIB=_n('view')
_rz(z,xIB,'bindtap',15,e,s,gg)
var oJB=_n('slot')
_rz(z,oJB,'name',16,e,s,gg)
_(xIB,oJB)
_(h9,xIB)
_(c8,h9)
var fKB=_n('slot')
_rz(z,fKB,'name',17,e,s,gg)
_(c8,fKB)
_(o6,c8)
var f7=_v()
_(o6,f7)
if(_oz(z,18,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/components/custom-header/custom-header.wxml'] = [$gwx29_XC_3, './zhenguo/components/custom-header/custom-header.wxml'];else __wxAppCode__['zhenguo/components/custom-header/custom-header.wxml'] = $gwx29_XC_3( './zhenguo/components/custom-header/custom-header.wxml' );
	;__wxRoute = "zhenguo/components/custom-header/custom-header";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/components/custom-header/custom-header.js";define("zhenguo/components/custom-header/custom-header.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,r=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,o=(e=require("../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e},a=require("../../npm/sdk.js");var i=(0,o.default)();t({options:{multipleSlots:!0},properties:{icon:{type:String,value:""},title:{type:String,value:""},bgcolor:{type:String,value:"#F7F8FA"},needPlaceholder:{type:Boolean,value:!0},autoPosition:Boolean,containerPaddingBottomPx:Number},methods:{onLeftClick:function(e){this.triggerEvent("leftClick",e)},onCenterClick:function(e){this.triggerEvent("centerClick",e)},getBottomPlaceholderHeight:function(e,t){return!this.properties.containerPaddingBottomPx||isNaN(Number(this.properties.containerPaddingBottomPx))?e+t:e+t+Number(this.properties.containerPaddingBottomPx)}},lifetimes:{attached:function(){var e=this,t={};if(r.canIUse("getMenuButtonBoundingClientRect"))if(t=r.getMenuButtonBoundingClientRect(),i.globalData.referrerParams&&i.globalData.referrerParams.isEmbedded)this.setData({headerWidth:"73%"});else{var o=t&&t.left;this.setData({headerWidth:o?o+"px":null})}r.getSystemInfo({success:function(r){var o;r||a.owl.error.addError("[P2]-getSystemInfo获取系统信息返回结果异常",{level:"info",msg:JSON.stringify({res:r,from:"src/components/custom-header/custom-header.js"})},!0);var n=(null===(o=r.system)||void 0===o?void 0:o.indexOf("iOS"))>-1,s=r.statusBarHeight,l=n?44:48;if(t.top&&e.properties.autoPosition&&(l=2*(t.top-s)+32),i.globalData.referrerParams&&i.globalData.referrerParams.isEmbedded)return s+l>60&&i.reportError("[P2]-nav高度获取异常",{level:"info",msg:JSON.stringify({statusHeight:s,navHeight:l,referrerParams:i.$zhenguo.globalData.referrerParams})},!0),console.log("半屏模式navbar高度统一为 44，原高度：",{statusHeight:s,navHeight:l}),void e.setData({statusHeight:0,navHeight:44,bottomPlaceholderHeight:e.getBottomPlaceholderHeight(0,44)});e.setData({statusHeight:s,navHeight:l,bottomPlaceholderHeight:e.getBottomPlaceholderHeight(s,l)})}})}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/components/custom-header/custom-header.js'});require("zhenguo/components/custom-header/custom-header.js");