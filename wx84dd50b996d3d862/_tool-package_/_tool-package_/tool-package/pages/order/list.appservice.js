$gwx10_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_83 || [];
function gz$gwx10_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z([3,'car'])
Z(z[0])
Z([3,'订单'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_83=true;
var x=['./tool-package/pages/order/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_83_1()
var eLX=_mz(z,'app-navigation',['back',0,'background',1,'from',1,'home',2,'title',3],[],e,s,gg)
_(r,eLX)
var bMX=_mz(z,'app-user-login',['bind:success',5,'id',1],[],e,s,gg)
_(r,bMX)
var oNX=_n('app-privacy-setting')
_rz(z,oNX,'id',7,e,s,gg)
_(r,oNX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/order/list.wxml'] = [$gwx10_XC_83, './tool-package/pages/order/list.wxml'];else __wxAppCode__['tool-package/pages/order/list.wxml'] = $gwx10_XC_83( './tool-package/pages/order/list.wxml' );
	;__wxRoute = "tool-package/pages/order/list";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/order/list.js";define("tool-package/pages/order/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("../../../service/user")),t=a(require("../../../utils/debounce.js"));function a(e){return e&&e.__esModule?e:{default:e}}Page({data:{navList:[{key:"fuel",value:"到站加油订单"},{key:"order",value:"购车补贴订单"},{key:"inquiry",value:"询价订单"},{key:"carWash",value:"洗车订单"}]},onLoad:function(e){},tapNav:(0,t.default)(function(){var t=r(e().mark((function r(t){var a,o,i,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.currentTarget.dataset.key,e.next=3,n.default.getUser();case 3:if((o=e.sent)&&o.userid){e.next=7;break}return n.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 7:"inquiry"===a?wx.navigateTo({url:"/tool-package/pages/i-inquiry/index"}):"order"===a?wx.navigateTo({url:"/view/wxpay/h5/index?pvEvent=auto_mini_mine_my_order_pv&returnUrl=".concat(encodeURIComponent("https://dealer.m.autohome.com.cn/jiajiago/orderList"))}):"quotation"===a?(i=n.default.getUser(),u="https://dealer.m.autohome.com.cn/buycarnoworry/pricelist?mini=1#".concat(i.phone),wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&hideShareMenu=1&url=".concat(encodeURIComponent(u))})):"carWash"===a?("https://vip.autohome.com.cn/member/coupons",wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent("https://vip.autohome.com.cn/member/coupons"))})):"fuel"==a&&("https://yczj.m.autohome.com.cn/topic/cfw-lp-oil/#/orderlist?cityId=&pvareaid=&miniprogramsource=wxautohome",wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&hideShareMenu=1&url=".concat(encodeURIComponent("https://yczj.m.autohome.com.cn/topic/cfw-lp-oil/#/orderlist?cityId=&pvareaid=&miniprogramsource=wxautohome"))}));case 8:case"end":return e.stop()}}),r)})));return function(e){return t.apply(this,arguments)}}(),300),loginSuccessClick:function(){}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/order/list.js'});require("tool-package/pages/order/list.js");