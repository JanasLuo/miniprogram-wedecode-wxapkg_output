$gwx79_XC_115=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_115 || [];
function gz$gwx79_XC_115_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_115_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_115_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_115_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close'])
Z([3,'() \x3d\x3e {}'])
Z([a,[3,'pop-privilegedesc '],[[2,'?:'],[[7],[3,'isBigFont']],[1,'big-font'],[1,'']]])
Z([3,'body-scrollview'])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_115_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_115_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_115=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_115=true;
var x=['./ticketOrderDetail/pages/order/components/pop-privilegedesc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_115_1()
var oF6=_n('bottom-weak-pop')
_rz(z,oF6,'bind:closeLayer',0,e,s,gg)
_(r,oF6)
var xG6=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oH6=_mz(z,'scroll-view',['scrollY',-1,'class',3],[],e,s,gg)
_(xG6,oH6)
_(r,xG6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_115";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_115();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/pop-privilegedesc/index.wxml'] = [$gwx79_XC_115, './ticketOrderDetail/pages/order/components/pop-privilegedesc/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/pop-privilegedesc/index.wxml'] = $gwx79_XC_115( './ticketOrderDetail/pages/order/components/pop-privilegedesc/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/pop-privilegedesc/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/pop-privilegedesc/index.js";define("ticketOrderDetail/pages/order/components/pop-privilegedesc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../common/utils/event-bus")),t=a(require("../../../../common/utils/event-types")),i=a(require("../../data-center/index"));function a(e){return e&&e.__esModule?e:{default:e}}Component({properties:{isBigFont:{type:Boolean,value:!1},dataFetching:{type:Boolean,default:!1,observer:function(e){e||this.initData()}}},data:{privilegeDesc:""},methods:{close:function(){e.default.$emit(t.default.Order.CLOSE_LAYER)},initData:function(){var e=i.default.Data,t=e.currentDealId,a=e.dealInfos,n=void 0===a?{}:a,o=(n[t]||{}).privilegeDesc;console.log("initData-initData =>",o),console.log("initData-initData =>",n[t]),this.setData({privilegeDesc:o})}},attached:function(){}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/pop-privilegedesc/index.js'});require("ticketOrderDetail/pages/order/components/pop-privilegedesc/index.js");