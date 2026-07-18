$gwx1_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_24 || [];
function gz$gwx1_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_24=true;
var x=['./modules/aiquting/copy-tms-ui/sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_24_1()
var c7E=_n('slot')
_(r,c7E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/sticky/index.wxml'] = [$gwx1_XC_24, './modules/aiquting/copy-tms-ui/sticky/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/sticky/index.wxml'] = $gwx1_XC_24( './modules/aiquting/copy-tms-ui/sticky/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/sticky/index.js";define("modules/aiquting/copy-tms-ui/sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("./utils/scroll"))&&t.__esModule?t:{default:t},s=require("./utils/is"),o=require("../utils/rect");Component({behaviors:[(0,e.default)((function(t){(0,s.isFalsy)(this.data.scrollTop)&&this.onScroll(t)}))],externalClasses:["custom-class","wrapper-class"],properties:{offsetTop:{type:Number,value:0,observer:"onScroll"},zIndex:{type:Number,value:99},disabled:{type:Boolean,observer:"onScroll"},scrollTop:{type:null,observer:function(t){this.onScroll({scrollTop:t})}}},data:{fixed:!1,height:0,left:0,contentWidth:0},methods:{onScroll:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s=e.scrollTop,i=this.data,l=i.offsetTop,r=i.disabled;r?this.setDataAfterDiff({fixed:!1}):(this.scrollTop=s||this.scrollTop,(0,o.getRect)(this,".tms-sticky").then((function(e){l>e.top?t.setDataAfterDiff({fixed:!0,left:e.left,contentWidth:e.right-e.left,height:e.height}):t.setDataAfterDiff({fixed:!1})})))},setDataAfterDiff:function(t){var e=this;wx.nextTick((function(){var s=Object.keys(t).reduce((function(s,o){return t[o]!==e.data[o]&&(s[o]=t[o]),s}),{});e.setData(s),e.triggerEvent("scroll",{scrollTop:e.scrollTop,isFixed:t.fixed||e.data.fixed})}))}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"sticky"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/sticky/index.js'});require("modules/aiquting/copy-tms-ui/sticky/index.js");