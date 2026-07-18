$gwx7_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_30 || [];
function gz$gwx7_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'currentImage']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_30=true;
var x=['./pages/market/stock-hq-dxpage/components/common/MarketIcon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_30_1()
var o6F=_v()
_(r,o6F)
if(_oz(z,0,e,s,gg)){o6F.wxVkey=1
}
o6F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-dxpage/components/common/MarketIcon.wxml'] = [$gwx7_XC_30, './pages/market/stock-hq-dxpage/components/common/MarketIcon.wxml'];else __wxAppCode__['pages/market/stock-hq-dxpage/components/common/MarketIcon.wxml'] = $gwx7_XC_30( './pages/market/stock-hq-dxpage/components/common/MarketIcon.wxml' );
	;__wxRoute = "pages/market/stock-hq-dxpage/components/common/MarketIcon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-dxpage/components/common/MarketIcon.js";define("pages/market/stock-hq-dxpage/components/common/MarketIcon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-dxpage/components/common/MarketIcon"],{"00e8":function(e,t,n){var o=n("df39");n.n(o).a},d1e9:function(e,t,n){n.r(t);var o=n("1aa6"),a={name:"MarketIcon",props:{type:{type:String,default:""},scode:{type:String,default:""},iconType:{type:String,default:""}},data:function(){return{currentImage:""}},watch:{market:function(){this.findImage()},type:function(){this.findImage()},scode:function(){this.findImage()}},created:function(){this.findImage()},methods:{findImage:function(){var e=Object(o.z)(this.iconType,this.type,this.scode);e&&(this.currentImage=e)}}},c=(n("00e8"),n("2877")),s=Object(c.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"fa561f26",null);t.default=s.exports},df39:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-dxpage/components/common/MarketIcon-create-component",{"/pages/market/stock-hq-dxpage/components/common/MarketIcon-create-component":function(e,t,n){n("543d").createComponent(n("d1e9"))}},[["/pages/market/stock-hq-dxpage/components/common/MarketIcon-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-dxpage/components/common/MarketIcon.js'});require("pages/market/stock-hq-dxpage/components/common/MarketIcon.js");