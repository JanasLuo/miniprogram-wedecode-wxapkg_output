$gwx48_XC_126=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_126 || [];
function gz$gwx48_XC_126_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_126_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_126_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_126_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_126_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_126_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_126=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_126=true;
var x=['./waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_126_1()
var t74=_v()
_(r,t74)
if(_oz(z,0,e,s,gg)){t74.wxVkey=1
}
t74.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_126";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_126();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.wxml'] = [$gwx48_XC_126, './waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.wxml'] = $gwx48_XC_126( './waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.js";define("waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../adapter/base/baseComponent/index.js"),n=e(require("../../../../../adapter/apiHooks/index.js")),s=e(require("../../../../../adapter/globalData/getAppPHF.js")),i=require("../../../../../npm/promise-polyfill/promise.js");(0,r.baseComponent)({properties:{latentuser:{type:Boolean,value:!1}},data:{isShow:!1,status:20,navHeight:44},lifetimes:{attached:function(){var e=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.setAndGetShowStatus();case 2:if(t.t0=t.sent,!t.t0){t.next=5;break}e.setNavSize();case 5:case"end":return t.stop()}}),a)})))()}},methods:{setNavSize:function(){var e=(0,s.default)().globalData.system,t=e.statusBarHeight,a=e.navHeight;this.setData({status:t||20,navHeight:a||44})},pGetStorage:function(e){return new i((function(t){n.default.getStorage({key:e,success:function(e){return t(e&&e.data)},fail:function(){t(null)}})}))},setAndGetShowStatus:function(){var e=this;return a(t().mark((function a(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.pGetStorage("isAlreadyShowSwitchWMFloatingBar");case 2:return r=t.sent,t.abrupt("return","2"!==r&&("1"===r?n.default.setStorage({key:"isAlreadyShowSwitchWMFloatingBar",data:"2"}):n.default.setStorage({key:"isAlreadyShowSwitchWMFloatingBar",data:"1"}),e.showComponentAndHideDelay(3e3),!0));case 4:case"end":return t.stop()}}),a)})))()},showComponentAndHideDelay:function(e){var t=this;this.setData({isShow:!0},(function(){setTimeout((function(){t.setData({isShow:!1})}),e)}))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.js'});require("waimai-bargain-sub1/packages/index/switch_popup/components/float-bar/index.js");