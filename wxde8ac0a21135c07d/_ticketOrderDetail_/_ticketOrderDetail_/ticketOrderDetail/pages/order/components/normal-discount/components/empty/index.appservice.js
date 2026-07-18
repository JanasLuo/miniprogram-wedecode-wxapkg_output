$gwx79_XC_96=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_96 || [];
function gz$gwx79_XC_96_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_96_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_96_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_96_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'isBigFont']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_96_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_96_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_96=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_96=true;
var x=['./ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_96_1()
var tA1=_mz(z,'discount-wrapper',['hiddenBottomLine',0,'isBigFont',1],[],e,s,gg)
var eB1=_n('tag')
_rz(z,eB1,'isBigFont',2,e,s,gg)
_(tA1,eB1)
_(r,tA1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_96";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_96();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.wxml'] = [$gwx79_XC_96, './ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.wxml'] = $gwx79_XC_96( './ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/normal-discount/components/empty/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.js";define("ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../data-center/index"),t=i(require("../../../../../../common/WXAPI")),a=i(require("../../../../../../common/lxLog"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{levelRefId:{type:String,value:""},travelDate:{type:String,value:""},isBigFont:{type:Boolean,value:!1}},observers:{"travelDate,levelRefId":function(){var t=e.Data.combinationMode,a=e.Data.stid,i=e.Data.isNewSessionTicket,o=e.Data.currentLevelInfo,l=e.Data.travelDate;t||this.setData({isNewSessionTicket:i,travelDateNotSelectedOnline:!a&&(!l||i&&!(null==o?void 0:o.levelRefId))})}},data:{isNewSessionTicket:!1,travelDateNotSelectedOnline:!0},methods:{onEmpty:function(){var e=this.data,a=e.travelDateNotSelectedOnline,i=e.isNewSessionTicket;a&&(t.default.showToast({title:"请先选择"+(i?"场次":"日期")+"，即可查看优惠",icon:"none"}),t.default.pageScrollTo({scrollTop:0}))}},ready:function(){a.default.moduleView("b_travel_db7ocvuk_mv",{item_type:-999,checked:-999,status:1,coupon_id:-999,deal_id:e.Data.currentDealId,poi_id:e.Data.poiId,title:"无抵用券"})}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.js'});require("ticketOrderDetail/pages/order/components/normal-discount/components/empty/index.js");