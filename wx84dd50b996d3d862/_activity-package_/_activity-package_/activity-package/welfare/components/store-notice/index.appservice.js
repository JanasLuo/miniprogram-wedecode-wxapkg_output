$gwx2_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_66 || [];
function gz$gwx2_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_66=true;
var x=['./activity-package/welfare/components/store-notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_66_1()
var oDM=_v()
_(r,oDM)
if(_oz(z,0,e,s,gg)){oDM.wxVkey=1
}
oDM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/store-notice/index.wxml'] = [$gwx2_XC_66, './activity-package/welfare/components/store-notice/index.wxml'];else __wxAppCode__['activity-package/welfare/components/store-notice/index.wxml'] = $gwx2_XC_66( './activity-package/welfare/components/store-notice/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/store-notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/store-notice/index.js";define("activity-package/welfare/components/store-notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=n(t);if(r&&r.has(e))return r.get(e);var a={},o=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var c=o?Object.getOwnPropertyDescriptor(e,i):null;c&&(c.get||c.set)?Object.defineProperty(a,i,c):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../../../service/complex/api.js"));function n(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(n=function(e){return e?r:t})(e)}Component({properties:{},data:{list:[]},lifetimes:{attached:function(){this.getNoticeData()}},methods:{getNoticeData:function(){var n=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.getExchangeNotice({count:20});case 3:a=e.sent,n.setData({list:a.result}),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),console.error("消息列表",e.t0);case 10:case"end":return e.stop()}}),t,null,[[0,7]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/store-notice/index.js'});require("activity-package/welfare/components/store-notice/index.js");