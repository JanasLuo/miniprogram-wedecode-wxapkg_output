$gwx79_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_82 || [];
function gz$gwx79_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'deal-rule-tips '],[[2,'?:'],[[7],[3,'isBigFont']],[1,'big-font'],[1,'']]])
Z([[7],[3,'theaterTicketInfo']])
Z([[7],[3,'deal']])
Z([[7],[3,'isBigFont']])
Z([[7],[3,'dataFetching']])
Z(z[3])
Z([[7],[3,'isSingleDeal']])
Z([[7],[3,'ticketType']])
Z([[7],[3,'zeroTicket']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_82=true;
var x=['./ticketOrderDetail/pages/order/components/deal-rule-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_82_1()
var o4U=_n('view')
_rz(z,o4U,'class',0,e,s,gg)
var c5U=_v()
_(o4U,c5U)
if(_oz(z,1,e,s,gg)){c5U.wxVkey=1
}
var o6U=_mz(z,'deal-for-people',['deal',2,'isBigFont',1],[],e,s,gg)
_(o4U,o6U)
var l7U=_mz(z,'purchase-tips',['dataFetching',4,'isBigFont',1,'isSingleDeal',2,'ticketType',3,'zeroTicket',4],[],e,s,gg)
_(o4U,l7U)
c5U.wxXCkey=1
_(r,o4U)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/deal-rule-tips/index.wxml'] = [$gwx79_XC_82, './ticketOrderDetail/pages/order/components/deal-rule-tips/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/deal-rule-tips/index.wxml'] = $gwx79_XC_82( './ticketOrderDetail/pages/order/components/deal-rule-tips/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/deal-rule-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/deal-rule-tips/index.js";define("ticketOrderDetail/pages/order/components/deal-rule-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isBigFont:{type:Boolean,value:!1},theaterTicketInfo:{type:String,value:""},deal:{type:Object,value:{}},dataFetching:{type:Boolean,value:!1},zeroTicket:{type:Boolean,value:!1},isSingleDeal:{type:Number,value:0},ticketType:{type:String,value:""}},data:{showContentCollapse:!1,showContentExpand:!1,isTwoLines:!0},methods:{}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/deal-rule-tips/index.js'});require("ticketOrderDetail/pages/order/components/deal-rule-tips/index.js");