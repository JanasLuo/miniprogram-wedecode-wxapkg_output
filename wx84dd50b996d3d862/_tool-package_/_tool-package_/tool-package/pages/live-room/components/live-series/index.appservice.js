$gwx10_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_75 || [];
function gz$gwx10_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'itemdata']],[[7],[3,'show']]])
Z([[6],[[7],[3,'itemdata']],[3,'inExplain']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_75=true;
var x=['./tool-package/pages/live-room/components/live-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_75_1()
var t9U=_v()
_(r,t9U)
if(_oz(z,0,e,s,gg)){t9U.wxVkey=1
var e0U=_v()
_(t9U,e0U)
if(_oz(z,1,e,s,gg)){e0U.wxVkey=1
}
e0U.wxXCkey=1
}
t9U.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-series/index.wxml'] = [$gwx10_XC_75, './tool-package/pages/live-room/components/live-series/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-series/index.wxml'] = $gwx10_XC_75( './tool-package/pages/live-room/components/live-series/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-series/index.js";define("tool-package/pages/live-room/components/live-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=n(require("../../../../../utils/util")),r=n(require("../../../../../utils/debounce"));n(require("../../../../../utils/cache/cacheutil"));function n(e){return e&&e.__esModule?e:{default:e}}var a="";function s(e){return["https://live-quotation.autohome.com.cn/final-price","https://quickapp-h5.autohome.com.cn/butie"].findIndex((function(t){return e.includes(t)}))}Component({properties:{itemdata:{type:[null,Object],value:null,observer:"hannelCardType"}},data:{show:!0},lifetimes:{attached:function(){var e=getCurrentPages();this.$page=e[e.length-1]}},methods:{hannelCardType:function(){var e=this.data.itemdata.isSeriesGood;a="xs_iOS_9999999999_XCXZBYXFKXJ_0000_uiflHFJD",0===e&&(a="xs_Mobile_9999999999_XCXMFCDJZBJ_0000_tL3M4jTm");var t=getCurrentPages(),i=t[t.length-1];getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:a,sourceid:i.data.sourceid})},closeTap:(0,r.default)((function(){this.setData({show:!1})}),300),seriesClick:(0,r.default)((function(e){var t=e.currentTarget.dataset.item;t.seriesId&&wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t.seriesId)})}),300),inquiryClick:(0,r.default)(function(){var r=t(e().mark((function t(r){var n,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((n=r.currentTarget.dataset.item).isSeriesGood){e.next=12;break}if(6!==n.type){e.next=5;break}return this.openLiveInquiry(),e.abrupt("return");case 5:if(0!==(u=n.btnLink).indexOf("autohome://car/seriesmain")){e.next=9;break}return wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(n.seriesId)}),e.abrupt("return");case 9:return 1===s(n.btnLink)&&(u=n.btnLink.replace(/linkid=([^&]*)/,"linkid=".concat(a,"&keyid=44"))),i.default.sweetJumpToNext({jumptype:1,jumpto:u}),e.abrupt("return");case 12:getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a,seriesid:n.seriesId,sourceid:this.$page.data.sourceid}),getApp().inquiry({seriesid:n.seriesId,linkid:a});case 14:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),300),openLiveInquiry:function(){getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{linkid:a,sourceid:this.$page.data.sourceid,windowType:-2}),a?getApp().inquiry({windowType:-2,brandid:this.$page.data.brandid,seriesid:this.$page.data.seriesId,linkid:a}):wx.showToast({icon:"none",title:"该入口未传入linkid"})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-series/index.js'});require("tool-package/pages/live-room/components/live-series/index.js");