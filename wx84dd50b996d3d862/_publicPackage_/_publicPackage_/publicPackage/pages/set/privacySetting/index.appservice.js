$gwx1_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_26 || [];
function gz$gwx1_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[12],[[7],[3,'rgba']],[[5],[[5],[[5],[[5],[1,255]],[1,255]],[1,255]],[1,0.01]]])
Z(z[0])
Z([3,'隐私设置'])
Z([3,'changeSwitch'])
Z([[7],[3,'pushCheck']])
Z([3,'#0088FF'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_26=true;
var x=['./publicPackage/pages/set/privacySetting/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_26_1()
var hQE=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,hQE)
var oRE=_mz(z,'auto-switch',['bind:check',4,'checked',1,'checkedcolor',2],[],e,s,gg)
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/set/privacySetting/index.wxml'] = [$gwx1_XC_26, './publicPackage/pages/set/privacySetting/index.wxml'];else __wxAppCode__['publicPackage/pages/set/privacySetting/index.wxml'] = $gwx1_XC_26( './publicPackage/pages/set/privacySetting/index.wxml' );
	;__wxRoute = "publicPackage/pages/set/privacySetting/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/set/privacySetting/index.js";define("publicPackage/pages/set/privacySetting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=c(require("../../../../utils/debounce.js")),r=c(require("../../../../service/getSetting.js")),o=c(require("../../../../requests/request.js"));function c(e){return e&&e.__esModule?e:{default:e}}Page({data:{pushCheck:!0},onLoad:function(e){this.getPushInfo()},getPushInfo:function(){var e=this;return n(t().mark((function n(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,r.default)();case 2:a=t.sent,e.setData({pushCheck:1==a});case 4:case"end":return t.stop()}}),n)})))()},changeSwitch:(e=n(t().mark((function e(n){var a,r;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.detail?1:0,e.prev=1,r={_appid:"wxcar",openId:getApp().globalData.openid,name:"PersonalizedRec",value:a},e.next=5,o.default.postSettings({data:r});case 5:0==e.sent.returncode&&this.setData({pushCheck:n.detail},(function(){getApp().globalData.orientSetting=a,wx.showModal({content:"重新启动汽车之家后生效",showCancel:!1,confirmText:"确认",success:function(e){e.confirm&&wx.restartMiniProgram({path:"/pages/home/index"})}})})),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.log("设置用户个性化",e.t0);case 12:case"end":return e.stop()}}),e,this,[[1,9]])}))),function(t){return e.apply(this,arguments)}),handlePrivacy:(0,a.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://comm.app.autohome.com.cn/baseservice/privacypolicy/protocols?a=2&showrecall=0"))})}),300),algorithm:(0,a.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://quickapp-h5.autohome.com.cn/algorithmic-rule"))})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/set/privacySetting/index.js'});require("publicPackage/pages/set/privacySetting/index.js");