$gwx10_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_50 || [];
function gz$gwx10_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z([3,'car'])
Z(z[0])
Z([3,''])
Z([[7],[3,'banner']])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_50=true;
var x=['./tool-package/pages/fuelcharging/paysuccess/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_50_1()
var oRO=_mz(z,'app-navigation',['back',0,'background',1,'from',1,'home',2,'title',3],[],e,s,gg)
_(r,oRO)
var xQO=_v()
_(r,xQO)
if(_oz(z,5,e,s,gg)){xQO.wxVkey=1
}
var fSO=_mz(z,'app-user-login',['bind:success',6,'id',1],[],e,s,gg)
_(r,fSO)
var cTO=_n('app-privacy-setting')
_rz(z,cTO,'id',8,e,s,gg)
_(r,cTO)
xQO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/paysuccess/index.wxml'] = [$gwx10_XC_50, './tool-package/pages/fuelcharging/paysuccess/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/paysuccess/index.wxml'] = $gwx10_XC_50( './tool-package/pages/fuelcharging/paysuccess/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/paysuccess/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/paysuccess/index.js";define("tool-package/pages/fuelcharging/paysuccess/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../requests/request"),n=o(require("../../../../service/user")),a=o(require("../../../../service/location"));function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{order:{times:1,stationName:"-",orderNum:"-",orderTime:"-",payType:"微信支付",discountPrice:0,userMoney:0},banner:null,myPosisiton:{latitude:0,longitude:0}},onLoad:function(e){var t=e.ordernum;this.setData({ordernum:t}),getApp().AH_STAT.Event.stat("evt","pv","wxauto_home_oil_paysuc_pv")},onShow:function(e){this.getOrderInfo(),this.getUserLocation()},getUserLocation:function(){var r=this;return t(e().mark((function n(){return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",new Promise(function(){var n=t(e().mark((function t(n,o){var i,u,c,s,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i={lat:0,lng:0},e.prev=1,e.next=4,a.default.getLocation();case 4:return u=e.sent,i={lat:u.latitude,lng:u.longitude},e.next=8,r.myLocation(i);case 8:c=e.sent,s=c.result,d={address:s.formatted_address||s.cityname,cityid:s.cityid,cityname:s.cityname,latitude:i.lat,longitude:i.lng},r.setData({myPosisiton:d},(function(){n(d)})),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(1),n({});case 17:case"end":return e.stop()}}),t,null,[[1,14]])})));return function(e,t){return n.apply(this,arguments)}}()));case 1:case"end":return n.stop()}}),n)})))()},myLocation:function(n){return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",(0,r.chefuwuGasLocation)(n));case 1:case"end":return e.stop()}}),t)})))()},getOrderInfo:function(){var a=this;return t(e().mark((function t(){var o,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getUser();case 2:if((o=e.sent)&&o.userid){e.next=6;break}return n.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 6:i={ordernum:a.data.ordernum,pcpopclub:o?o.session:""},(0,r.stationOrderDetail)(i).then((function(e){if(e&&0==e.returncode&&e.result){var t=e.result.detail;a.setData({order:{times:1,stationName:t.stationname,orderNum:t.ordernum,orderTime:t.createtime,payType:"微信支付",discountPrice:t.discount,userMoney:t.price}})}}));case 8:case"end":return e.stop()}}),t)})))()},loginSuccessClick:function(){this.getOrderInfo()},viewOrder:function(){getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_paysuc_indent_click");var e="https://yczj.m.autohome.com.cn/topic/cfw-lp-oil/#/orderdetail?orderNum=".concat(this.data.ordernum,"&cityId=").concat(this.data.myPosisiton.cityid,"&pvareaid=&miniprogramsource=wxautohome");wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&hideShareMenu=1&url=".concat(encodeURIComponent(e))})},returnHome:function(){getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_paysuc_backhome_click"),wx.reLaunch({url:"/tool-package/pages/fuelcharging/index"})}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/fuelcharging/paysuccess/index.js'});require("tool-package/pages/fuelcharging/paysuccess/index.js");