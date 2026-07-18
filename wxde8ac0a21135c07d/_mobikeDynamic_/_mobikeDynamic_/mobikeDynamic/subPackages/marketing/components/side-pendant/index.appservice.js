$gwx37_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_49 || [];
function gz$gwx37_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imgUrl']])
Z([3,'imgClick'])
Z([3,'active-side-img-icon'])
Z([a,[3,'background-image: url('],z[0],[3,')']])
Z([[6],[[7],[3,'dataInfo']],[3,'adMarkImage']])
Z(z[4])
Z([[7],[3,'positionStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_49=true;
var x=['./mobikeDynamic/subPackages/marketing/components/side-pendant/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_49_1()
var aV7=_v()
_(r,aV7)
if(_oz(z,0,e,s,gg)){aV7.wxVkey=1
var tW7=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var eX7=_v()
_(tW7,eX7)
if(_oz(z,4,e,s,gg)){eX7.wxVkey=1
var bY7=_mz(z,'ad-icon',['adMarkImage',5,'positionStyle',1],[],e,s,gg)
_(eX7,bY7)
}
eX7.wxXCkey=1
eX7.wxXCkey=3
_(aV7,tW7)
}
aV7.wxXCkey=1
aV7.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/marketing/components/side-pendant/index.wxml'] = [$gwx37_XC_49, './mobikeDynamic/subPackages/marketing/components/side-pendant/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/marketing/components/side-pendant/index.wxml'] = $gwx37_XC_49( './mobikeDynamic/subPackages/marketing/components/side-pendant/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/marketing/components/side-pendant/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/marketing/components/side-pendant/index.js";define("mobikeDynamic/subPackages/marketing/components/side-pendant/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../utils/main"),r=require("../../utils/main"),t=require("../../../../services/main");require("../../../../app"),(0,i.MComponent)({properties:{eventId:String|Number,imgUrl:String,dataInfo:Object,orderData:Object},data:{positionStyle:{top:0,left:0}},mixinLXLogData:{},ready:function(){this.mvLog()},methods:{imgClick:function(){var i;(0,t.adTrackingReport)(null===(i=this.properties.dataInfo)||void 0===i?void 0:i.monitorClickUrl,"34","0"),r.ticker.order.mxTrackingLog("MC","b_mobaidanche_sxrnvwco_mc",this.mixinLXLogData),this.triggerEvent("imgClick")},mvLog:function(){var i,o,e,a=this.properties.dataInfo;a&&"{}"!==JSON.stringify(a)&&(e=void 0===(o=(a||{}).id)?-999:o,this.mixinLXLogData={material_id:e,order_id:(null===(i=this.properties.orderData)||void 0===i?void 0:i.orderId)||"",spot_id:"34",spot_type:"widget"},r.ticker.order.mxTrackingLog("MV","b_mobaidanche_sxrnvwco_mv",this.mixinLXLogData)),(0,t.adTrackingReport)(null==a?void 0:a.monitorShowUrl,"34",1)}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/subPackages/marketing/components/side-pendant/index.js'});require("mobikeDynamic/subPackages/marketing/components/side-pendant/index.js");