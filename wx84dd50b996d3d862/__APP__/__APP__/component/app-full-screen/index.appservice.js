$gwx_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_9 || [];
function gz$gwx_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'screenData']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_9=true;
var x=['./component/app-full-screen/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_9_1()
var o0B=_v()
_(r,o0B)
if(_oz(z,0,e,s,gg)){o0B.wxVkey=1
}
o0B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-full-screen/index.wxml'] = [$gwx_XC_9, './component/app-full-screen/index.wxml'];else __wxAppCode__['component/app-full-screen/index.wxml'] = $gwx_XC_9( './component/app-full-screen/index.wxml' );
	;__wxRoute = "component/app-full-screen/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-full-screen/index.js";define("component/app-full-screen/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../utils/cache/cacheutil.js")),n=s(require("../../utils/debounce.js")),a=s(require("../../utils/dayjs.js")),c=s(require("../../utils/util.js")),o=require("../../service/handleAdData.js");function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{customStyle:{type:Boolean,value:!0}},data:{topStyle:"75px",countDownNumber:5,screenData:null,screenHide:!0},lifetimes:{attached:function(){if(this.data.customStyle)try{var e=wx.getSystemInfoSync().statusBarHeight,t=wx.getMenuButtonBoundingClientRect(),r=t.top,n=t.height+2*(r-e);this.setData({topStyle:"".concat(e+n,"px")})}catch(e){console.error("error",e)}else this.setData({topStyle:"10px"})},ready:function(){this.blockLoad()}},methods:{blockLoad:function(){var n=this;return t(e().mark((function t(){var c,o,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,!(c=getApp().globalData.scene)&&wx.canIUse("getEnterOptionsSync")&&(o=wx.getEnterOptionsSync(),c=o.scene),!([1154,1177,1195,1208].indexOf(parseInt(c))>=0)){e.next=7;break}return n.triggerEvent("load"),e.abrupt("return");case 7:e.next=13;break;case 9:return e.prev=9,e.t0=e.catch(0),n.triggerEvent("load"),e.abrupt("return");case 13:return e.prev=13,e.next=16,r.default.get(r.default.FirstScreen);case 16:if(s=e.sent,(0,a.default)().format("YYYY-MM-DD")!==s){e.next=20;break}return n.triggerEvent("load"),e.abrupt("return");case 20:n.loadScreenData(),e.next=27;break;case 23:e.prev=23,e.t1=e.catch(13),console.error(e.t1),n.loadScreenData();case 27:case"end":return e.stop()}}),t,null,[[0,9],[13,23]])})))()},loadScreenData:function(){var r=this;return t(e().mark((function t(){var n,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.getPlainSweetByManager)({clientType:18,rid:"allpage"});case 2:if((n=e.sent).length){e.next=6;break}return r.triggerEvent("load"),e.abrupt("return");case 6:a=n[0],r.setData({screenData:a,countDownNumber:5},(function(){r.countDownFunc()})),a.ShowPoint&&getApp().ah_stat().Event.stat("evt","click",a.ShowPoint,a.SweetName);case 9:case"end":return e.stop()}}),t)})))()},countDownFunc:function(){var e=this,t=this.data.countDownNumber;0!==t?this.__countTimer=setTimeout((function(){e.setData({countDownNumber:t-1},(function(){clearTimeout(e.__countTimer),e.countDownFunc()}))}),1e3):this.screenClose()},imageLoad:function(){this.setData({screenHide:!1})},imageError:function(){this.screenClose()},screenDataClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;this.screenClose(),c.default.sweetJumpToNext(t),t.reportPoint&&getApp().ah_stat().Event.stat("evt","click",t.reportPoint,t.SweetName)}),300),screenCloseClick:function(){this.screenClose()},screenClose:function(){this.triggerEvent("load"),r.default.put(r.default.FirstScreen,(0,a.default)().format("YYYY-MM-DD"),-1),this.__countTimer&&clearTimeout(this.__countTimer),this.setData({screenData:null})}}});
},{isPage:false,isComponent:true,currentFile:'component/app-full-screen/index.js'});require("component/app-full-screen/index.js");