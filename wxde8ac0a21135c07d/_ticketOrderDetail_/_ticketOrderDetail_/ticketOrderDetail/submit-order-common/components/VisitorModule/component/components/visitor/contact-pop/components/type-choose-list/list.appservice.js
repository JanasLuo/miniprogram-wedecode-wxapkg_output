$gwx79_XC_153=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_153 || [];
function gz$gwx79_XC_153_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_153_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_153_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_153_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-150']])
Z([3,'ei'])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_153_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_153_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_153=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_153=true;
var x=['./ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_153_1()
var fOKB=_v()
_(r,fOKB)
if(_oz(z,0,e,s,gg)){fOKB.wxVkey=1
var cPKB=_mz(z,'_hfe_max-scrollview',['__tagId',1,'className',1],[],e,s,gg)
_(fOKB,cPKB)
}
fOKB.wxXCkey=1
fOKB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_153";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_153();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.wxml'] = [$gwx79_XC_153, './ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.wxml'];else __wxAppCode__['ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.wxml'] = $gwx79_XC_153( './ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.wxml' );
	;__wxRoute = "ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.js";define("ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../../npm/@max/jsx2mp-runtime_1.0.14"),t=require("../../../../../store/VisitorStore");Component((0,e.createComponent)((function(e){var i,n,o=this;this._updateChildProps("150",{className:"ei"}),this._updateData({_d0:null===(i=null==e?void 0:e.actionSheetConfig)||void 0===i,_d1:void 0,_d2:i,_d3:((null===(n=null==e?void 0:e.actionSheetConfig)||void 0===n?void 0:n.items)||[]).map((function(e,t){return{content:e,index16:t,__loopKey_:o._getUniqueKey?o._getUniqueKey("index16",e,t):t}}))}),this._updateMethods({_e0:t.dispatch}),this._clearKeyCache&&this._clearKeyCache()}),{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.js'});require("ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/type-choose-list/list.js");