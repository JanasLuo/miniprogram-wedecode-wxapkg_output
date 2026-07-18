$gwx16_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_61 || [];
function gz$gwx16_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleGuideTap'])
Z([3,'bar-journey'])
Z([[7],[3,'guide']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_61=true;
var x=['./pages/show/detail/components/venue-address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_61_1()
var c5N=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var o6N=_v()
_(c5N,o6N)
if(_oz(z,2,e,s,gg)){o6N.wxVkey=1
}
o6N.wxXCkey=1
_(r,c5N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/venue-address/index.wxml'] = [$gwx16_XC_61, './pages/show/detail/components/venue-address/index.wxml'];else __wxAppCode__['pages/show/detail/components/venue-address/index.wxml'] = $gwx16_XC_61( './pages/show/detail/components/venue-address/index.wxml' );
	;__wxRoute = "pages/show/detail/components/venue-address/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/venue-address/index.js";define("pages/show/detail/components/venue-address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../../../scripts/store");Component({properties:{showTime:{type:String,value:" "},name:{type:String,value:" "},address:{type:String,value:" "},city:{type:String,value:""},guide:{type:Boolean},guideInfo:{type:Object,value:{}},latitude:{type:Number},longitude:{type:Number}},data:{show:!1},methods:{handleMapTap:function(){return this.openMap()},handleGuideTap:function(){return this.openMap()},openMap:function(){var e=this.data,t=e.latitude,n=e.longitude,i=e.name,a=e.address;t&&n&&wx.openLocation({latitude:t,longitude:n,name:i,address:a}),this.triggerEvent("statsOpenMap")},setGuideInfo:function(){var t=this.data,n=t.latitude,i=t.longitude,a=t.name,d=t.address,u=t.guide,o=t.guideInfo;e.set("_guide_info",{name:a,address:d,latitude:n,longitude:i,guide:u,guideInfo:o})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/venue-address/index.js'});require("pages/show/detail/components/venue-address/index.js");