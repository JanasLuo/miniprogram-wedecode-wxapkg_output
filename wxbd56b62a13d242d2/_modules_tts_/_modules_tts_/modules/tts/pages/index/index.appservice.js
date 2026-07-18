$gwx19_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_2 || [];
function gz$gwx19_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#3f84ff'])
Z([1,true])
Z([3,'#fff'])
Z([[7],[3,'showNavBack']])
Z([3,'onReportPageTouch'])
Z([3,'navBack'])
Z([3,'nav-back'])
Z([3,'back-btn'])
Z(z[2])
Z([3,'left'])
Z([3,'36rpx'])
Z([3,'4rpx'])
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_2=true;
var x=['./modules/tts/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_2_1()
var aL=_mz(z,'tms-navbar',['backgroundColor',0,'customBackBtn',1,'frontColor',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,3,e,s,gg)){tM.wxVkey=1
var eN=_mz(z,'view',['bind:touchstart',4,'bindtap',1,'class',2,'slot',3],[],e,s,gg)
var bO=_mz(z,'tms-arrow',['color',8,'direction',1,'size',2,'width',3],[],e,s,gg)
_(eN,bO)
_(tM,eN)
}
tM.wxXCkey=1
tM.wxXCkey=3
_(r,aL)
var lK=_v()
_(r,lK)
if(_oz(z,12,e,s,gg)){lK.wxVkey=1
}
var oP=_n('protocol-modal')
_(r,oP)
lK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/index/index.wxml'] = [$gwx19_XC_2, './modules/tts/pages/index/index.wxml'];else __wxAppCode__['modules/tts/pages/index/index.wxml'] = $gwx19_XC_2( './modules/tts/pages/index/index.wxml' );
	;__wxRoute = "modules/tts/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/index/index.js";define("modules/tts/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=r(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../logic/Controller"));function r(t){return t&&t.__esModule?t:{default:t}}var n="/modules/car/index/index",o="/modules/tts/pages/ttslist/ttslist";Page({data:{wecarId:"",btnLock:!0,showNavBack:!1,tips:"",isShow:!1},onShow:function(){var r=this;return e(t.default.mark((function e(){var n,o,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=getCurrentPages(),o=n[n.length-1],s=o.options,t.next=5,a.default.getCarList().then((function(t){t.some((function(t){return t.wecarId===s.wecarId}))||r.setData({isShow:!0,tips:"车辆信息不正确"})}));case 5:if(!s.userId){t.next=8;break}return t.next=8,a.default.getUserId().then((function(t){t!==s.userId&&r.setData({isShow:!0,tips:"用户信息不正确"})}));case 8:r.setData({btnLock:!0,wecarId:s.wecarId});case 9:case"end":return t.stop()}}),e)})))()},customizeLater:function(){wx.navigateTo({url:"".concat(n)})},customizeNow:function(){this.data.btnLock&&(this.setData({btnLock:!1}),wx.navigateTo({url:"".concat(o,"?wecarId=").concat(this.data.wecarId)}))},catchTouchMove:function(){return!0},tmsAutoReport:!0,tmsReportEvents:[{name:"customizeLater",type:"bind:tap"},{name:"customizeNow",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/index/index.js'});require("modules/tts/pages/index/index.js");