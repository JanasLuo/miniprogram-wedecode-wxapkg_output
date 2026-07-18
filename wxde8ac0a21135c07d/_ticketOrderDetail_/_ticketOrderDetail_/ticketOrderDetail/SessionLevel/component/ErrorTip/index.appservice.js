$gwx79_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_0 || [];
function gz$gwx79_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[3,'__rax-view '],[[2,'?:'],[[7],[3,'_d1']],[1,'ErrorTip-errorContentBig'],[1,'ErrorTip-errorContent']]])
Z([a,[[7],[3,'__tagId']],[3,'-14']])
Z([[2,'?:'],[[7],[3,'_d1']],[1,'ErrorTip-errorIconBig'],[1,'ErrorTip-errorIcon']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d4']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_0=true;
var x=['./ticketOrderDetail/SessionLevel/component/ErrorTip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_0_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',1,e,s,gg)
var oX=_mz(z,'_hfe_max-image',['__tagId',2,'className',1,'source',2],[],e,s,gg)
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,5,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(hU,oV)
}
hU.wxXCkey=1
hU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/SessionLevel/component/ErrorTip/index.wxml'] = [$gwx79_XC_0, './ticketOrderDetail/SessionLevel/component/ErrorTip/index.wxml'];else __wxAppCode__['ticketOrderDetail/SessionLevel/component/ErrorTip/index.wxml'] = $gwx79_XC_0( './ticketOrderDetail/SessionLevel/component/ErrorTip/index.wxml' );
	;__wxRoute = "ticketOrderDetail/SessionLevel/component/ErrorTip/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/SessionLevel/component/ErrorTip/index.js";define("ticketOrderDetail/SessionLevel/component/ErrorTip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../npm/@max/jsx2mp-runtime_1.0.14");e=(0,r.memo)((function(e){var r=e.isCareFont,t=void 0!==r&&r,n=e.errorContent,o=e.showRefresh,i=e.onRefresh;this._updateChildProps("14",{className:t?"ErrorTip-errorIconBig":"ErrorTip-errorIcon",source:{uri:"https://p0.meituan.net/ingee/5d0b325c35041460c83261d33659444d1083.png"}}),this._updateData({_d0:{uri:"https://p0.meituan.net/ingee/5d0b325c35041460c83261d33659444d1083.png"},_d1:t,_d2:null!=n,_d3:n,_d4:void 0!==o&&o}),this._updateMethods({_e0:i})})),Component((0,r.createComponent)(e,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/SessionLevel/component/ErrorTip/index.js'});require("ticketOrderDetail/SessionLevel/component/ErrorTip/index.js");