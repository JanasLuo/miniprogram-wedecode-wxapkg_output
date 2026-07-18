$gwx67_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_3 || [];
function gz$gwx67_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'portalInfo']],[3,'bannerShowContent']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_3=true;
var x=['./waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_3_1()
var cBE=_v()
_(r,cBE)
if(_oz(z,0,e,s,gg)){cBE.wxVkey=1
}
cBE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.wxml'] = [$gwx67_XC_3, './waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.wxml'] = $gwx67_XC_3( './waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.js";define("waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../waimai-mt/mt-app-adaptor.js"),a=t.Component,e=t.wx,i=require("../../../../../waimai-mt/api/analytics.js").event;a({properties:{portals:{type:Array,value:[],observer:function(t){this.initData(t)}}},data:{portalInfo:{}},detached:function(){this.clearAnimateMarquee()},methods:{initData:function(t){var a=this;if(void 0===t&&(t=[]),this.timer&&clearTimeout(this.timer),t.length>0){var e=t[0]||{},n=e.merchantSource,o=void 0===n?"":n,r=e.categoryCode,s=void 0===r?"":r,c=e.cityName,l=void 0===c?"":c,m=e.bannerShowContent,h=void 0===m?"":m,v=e.marqueeStart,u=void 0===v?0:v,p=h;if(p){if(this.setData({portalInfo:e}),this.valLab={category_id:s,custom:{Entrance_parameter:o,city_name:l,category_id:s}},i({event_type:"view",val_bid:"b_waimai_csanobtp_mv",val_lab:this.valLab}),p.length>8){for(var f=0;f<10;f++)e.bannerShowContent+=" "+p;this.setData({portalInfo:e}),this.timer=setTimeout((function(){a.animateMarquee(e.bannerShowContent)}),1e3*(u||1))}}else this.setData({portalInfo:{}})}else this.setData({portalInfo:{}})},animateMarquee:function(t){void 0===t&&(t="");try{var a=t.length;this.animate&&"function"==typeof this.animate&&this.animate(".content",[{translateX:0},{translateX:"-"+(a-9)/a*100+"%"}],1e3*Math.floor(a/3),function(){this.animateMarquee(t)}.bind(this))}catch(t){}},clearAnimateMarquee:function(){try{this.timer&&clearTimeout(this.timer),this.clearAnimation&&"function"==typeof this.clearAnimation&&this.clearAnimation(".content",{translateX:!0},(function(){}))}catch(t){}},onClickMarquee:function(){var t=this.data.portalInfo,a=t.jumpType,n=t.landPageUrl;i({event_type:"click",val_bid:"b_waimai_csanobtp_mc",val_lab:this.valLab}),n&&(0===a?e.navigateToMiniProgram({appId:"wx4a4c2f53af93d4d3",path:n,envVersion:"release",extraData:{},success:function(t){}}):1===a&&e.navigateTo({url:"/pages/web-view/web-view?type=REDIRECT&webviewUrl="+encodeURIComponent(n)}))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.js'});require("waimai-mt-sub-2/packages/order/components/ad-marquee/ad-marquee.js");