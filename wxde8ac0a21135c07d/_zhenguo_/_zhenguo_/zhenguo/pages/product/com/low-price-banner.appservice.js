$gwx29_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_62 || [];
function gz$gwx29_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_62=true;
var x=['./zhenguo/pages/product/com/low-price-banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_62_1()
var eHN=_v()
_(r,eHN)
if(_oz(z,0,e,s,gg)){eHN.wxVkey=1
}
eHN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/product/com/low-price-banner.wxml'] = [$gwx29_XC_62, './zhenguo/pages/product/com/low-price-banner.wxml'];else __wxAppCode__['zhenguo/pages/product/com/low-price-banner.wxml'] = $gwx29_XC_62( './zhenguo/pages/product/com/low-price-banner.wxml' );
	;__wxRoute = "zhenguo/pages/product/com/low-price-banner";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/product/com/low-price-banner.js";define("zhenguo/pages/product/com/low-price-banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,t=n(require("../../../npm/date-fns/difference_in_calendar_days/index.js")),i=n(require("../../../npm/date-fns/format/index.js"));function n(e){return e&&e.__esModule?e:{default:e}}var a=2,r=3,l=4,s=5;e({properties:{startDate:String,endDate:String,productPrice:Object,availableHint:Object},data:{isShow:!1},observers:{"startDate,endDate,productPrice, availableHint":function(e,n,u,c){var o=u.lowPrice,d=function(){if(!c||c.available||!e||!n)return null;switch(c.availableHintType){case a:return{title:"日期大于最大预订天数",subTitle:"请修改入离日期"};case r:return{title:"日期小于最小预订天数",subTitle:"请修改入离日期"};case l:return{title:"所选日期无法预订",subTitle:"请修改入离日期"};case s:return(0,t.default)(n,e)>1?{title:(0,i.default)(e,"MM.DD")+"-"+(0,i.default)(n,"MM.DD")+"已被预订",subTitle:"可预订前后日期"}:0===(0,t.default)(e,new Date)?{title:"今日已被预订",subTitle:"可预订其他日期"}:{title:(0,i.default)(e,"MM.DD")+"已被预订",subTitle:"可预订前后日期"};default:return null}}();d&&o?(this.setData({isShow:!0,lowPrice:o,unavailableTips:d}),this.triggerEvent("handle-low-price-banner",!0)):(this.setData({isShow:!1}),this.triggerEvent("handle-low-price-banner",!1))}},methods:{bindClickDate:function(){this.triggerEvent("select-date")},closeBanner:function(){this.setData({isShow:!1}),this.triggerEvent("handle-low-price-banner",!1)}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/pages/product/com/low-price-banner.js'});require("zhenguo/pages/product/com/low-price-banner.js");