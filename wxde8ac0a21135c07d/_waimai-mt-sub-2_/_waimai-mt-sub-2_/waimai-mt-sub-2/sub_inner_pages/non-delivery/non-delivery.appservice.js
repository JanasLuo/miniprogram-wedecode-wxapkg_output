$gwx67_XC_114=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_114 || [];
function gz$gwx67_XC_114_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_114_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_114_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_114_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([3,'page-root'])
Z([3,'non-list-container'])
Z([3,'onClickPoilistItem'])
Z([3,'poi-list'])
Z([[7],[3,'poilist']])
Z([3,'non-delivery'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_114_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_114_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_114=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_114=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.wxml','../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_114_1()
var cX5B=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var hY5B=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,cX5B,gg);
var oZ5B=_mz(z,'scroll-view',['scrollY',-1,'class',2],[],e,s,gg)
var c15B=_mz(z,'poi-list',['bind:poiListItemClick',3,'id',1,'poilist',2,'referer',3],[],e,s,gg)
_(oZ5B,c15B)
_(cX5B,oZ5B)
hY5B.pop()
_(r,cX5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_114";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_114();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.wxml'] = [$gwx67_XC_114, './waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.wxml'] = $gwx67_XC_114( './waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.js";define("waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js").getApp,t=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),i=require("../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js"),r=require("../../../waimai-mt/api/index.js").nonDelivery,a=(require("../../../waimai-mt/npm/promise-polyfill6_0_2/promise.js"),require("../../../waimai-mt/pages/base.js")({data:{keyword:"",poilist:[],isNonDelivery:!1,poilistActvsShown:{}},onClickPoilistActvs:function(e){var t=e.currentTarget.dataset.id,i=this.data.poilistActvsShown;i[t]=!i[t],this.setData({poilistActvsShown:i})},load:function(){var i,a,s,o,n,p,m;return t.default.async((function(c){for(;;)switch(c.prev=c.next){case 0:return c.prev=0,c.next=3,t.default.awrap(r({keyword:this.keyword,page_index:0,page_size:20}));case 3:i=c.sent,(a=i.poi_nondelivery_list).forEach((function(e){e.primitiveDistance=0})),0!==a.length?this.setData({poilist:a}):this.error({message:"暂无结果"}),c.next=18;break;case 9:c.prev=9,c.t0=c.catch(0),s=c.t0.message,o=c.t0.code,n=c.t0.type,p=c.t0.stack,"",m=o?"requestError"===n?"N10":"B1043":"F1042",this.error({message:s,errorCode:e().errorCode.getCode({code:m}),stack:p});case 18:case"end":return c.stop()}}),null,this,[[0,9]])},onLoad:function(e){var t=e.keyword;this.keyword=t,this.load(),this.loading(!1)}}));(0,i.page)(a);
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.js'});require("waimai-mt-sub-2/sub_inner_pages/non-delivery/non-delivery.js");