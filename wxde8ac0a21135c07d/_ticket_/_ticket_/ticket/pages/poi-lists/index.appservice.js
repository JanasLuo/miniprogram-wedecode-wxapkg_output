$gwx78_XC_114=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_114 || [];
function gz$gwx78_XC_114_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_114_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_114_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_114_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'POIList']])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_114_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_114_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_114=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_114=true;
var x=['./ticket/pages/poi-lists/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_114_1()
var oJFB=_v()
_(r,oJFB)
var xKFB=function(fMFB,oLFB,cNFB,gg){
var oPFB=_n('poi-card')
_rz(z,oPFB,'poiInfo',2,fMFB,oLFB,gg)
_(cNFB,oPFB)
return cNFB
}
oJFB.wxXCkey=4
_2z(z,0,xKFB,e,s,gg,oJFB,'item','index','{{index}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_114";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_114();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/poi-lists/index.wxml'] = [$gwx78_XC_114, './ticket/pages/poi-lists/index.wxml'];else __wxAppCode__['ticket/pages/poi-lists/index.wxml'] = $gwx78_XC_114( './ticket/pages/poi-lists/index.wxml' );
	;__wxRoute = "ticket/pages/poi-lists/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/poi-lists/index.js";define("ticket/pages/poi-lists/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,i,e,o=require("./data-source");(null===(t=global)||void 0===t||null===(i=t.TripLibs)||void 0===i||null===(e=i.owl)||void 0===e?void 0:e.page)({data:{POIList:[]},onLoad:function(t){this.setData({type:t.type||""}),this.info=t||{},this.getPOIs(t)},getPOIs:function(t){var i=t.type,e=void 0===i?"ticket-poi":i,o=t.poiId,s=void 0===o?"271772":o,n=t.shopuuid,a=void 0===n?"":n;switch(e){case"ticket-poi":this.getTicketPOIs(s,a);break;case"hotel-poi":this.getHotelPOIs(t)}},getTicketPOIs:function(t,i){var e=this;return void 0===i&&(i=""),(0,o.getTicketPOIs)(t,i).then((function(t){e.setData({POIList:t})}))},getHotelPOIs:function(t){var i=this;return(0,o.getHotelPOIs)(t).then((function(t){i.setData({POIList:t})}))}});
},{isPage:true,isComponent:true,currentFile:'ticket/pages/poi-lists/index.js'});require("ticket/pages/poi-lists/index.js");