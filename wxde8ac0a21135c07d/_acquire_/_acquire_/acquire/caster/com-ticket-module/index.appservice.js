$gwx84_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_14 || [];
function gz$gwx84_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scroll-view-wrap'])
Z([3,'true'])
Z([3,'width: 100%'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_14=true;
var x=['./acquire/caster/com-ticket-module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_14_1()
var cOB=_mz(z,'scroll-view',['class',0,'scrollX',1,'style',1],[],e,s,gg)
_(r,cOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-ticket-module/index.wxml'] = [$gwx84_XC_14, './acquire/caster/com-ticket-module/index.wxml'];else __wxAppCode__['acquire/caster/com-ticket-module/index.wxml'] = $gwx84_XC_14( './acquire/caster/com-ticket-module/index.wxml' );
	;__wxRoute = "acquire/caster/com-ticket-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-ticket-module/index.js";define("acquire/caster/com-ticket-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../js-lx-config/index").pageNearRecommend,r=require("../js-lx/index").LX,t=require("../js-mv-observer/index");Component({properties:{ticketList:{type:Array,value:[]},mtPoiId:{type:Number,value:null},from:{type:Number,value:null},merchantNo:{type:Number,value:null},payOrderId:{type:String,value:""},refreshPageCount:{type:Number,value:0}},observers:{refreshPageCount:function(e){e>1&&this.initMVObserver()}},ready:function(){console.log("触发优惠券模块组件的ready"),this.initMVObserver()},methods:{callback:function(e){var r=e.currentTarget.dataset.item;this.triggerEvent("callback",r)},initMVObserver:function(){var e=this;setTimeout((function(){e.data.MVObserverStore=new t({context:e,name:"ComTicketModule"}),e.observerExposeItem()}),1e3)},observerExposeItem:function(){var t=this;this.data.MVObserverStore.register({selector:".ticket-item-wrap",thresholds:[0],callback:function(o){var i=o.dataset,n=((null==i?void 0:i.item)||{}).index,a=t.properties;console.log("[dev] 上报MV 优惠券模块列表，顺序".concat(n)),r.mv(e.couponModule.MV,{associated_poi_id:a.mtPoiId,from:a.from,index:n,merchant_id:a.merchantNo,trade_no:a.payOrderId})}})}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-ticket-module/index.js'});require("acquire/caster/com-ticket-module/index.js");