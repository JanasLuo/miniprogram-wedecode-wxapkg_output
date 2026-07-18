$gwx59_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_3 || [];
function gz$gwx59_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDineEntry']])
Z([3,'linkToShelf'])
Z([a,[3,'dine-floating '],[[2,'?:'],[[7],[3,'dineFold']],[1,'dine-floating--fold'],[1,'']]])
Z([3,'dine-floating__text__arrow'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_3=true;
var x=['./packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_3_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var c8=_mz(z,'a',['class',3,'name',1],[],e,s,gg)
_(f7,c8)
_(o6,f7)
}
o6.wxXCkey=1
o6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml'] = [$gwx59_XC_3, './packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml'];else __wxAppCode__['packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml'] = $gwx59_XC_3( './packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.js";define("packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("UCw5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UCw5:function(e,t,a){a.r(t);var i=a("rqVN"),r=a("DXKY"),n=a("YeA1"),s=a("hTAu"),o=getApp();Object(i.b)({data:{dineData:null,dineFold:!1,showDineEntry:!1,tableNumber:"",themeMainColor:"#fff"},properties:{themeColors:{type:Object,default:()=>({})}},methods:{initDineNavData(){var{startTime:e,lifeTime:t,data:a}=wx.getStorageSync("retail:dineData")||{},i=new Date().getTime();!e||i-e>t?this.resetDineNavData():(this.handleDineTimer(t-(i-e)),this.setYZData({dineData:a,tableNumber:a.queryData.tableNumber,showDineEntry:!0}),r.a.once("onPageScroll"+Object(s.a)(),()=>{this.setYZData({dineFold:!0})}))},handleDineTimer(e){this.dineTimer&&clearTimeout(this.dineTimer),this.dineTimer=setTimeout(()=>{this.resetDineNavData()},e)},resetDineNavData(){this.setYZData({showDineEntry:!1,dineData:null}),wx.setStorage("retail:dineData",{})},linkToShelf(){var{dmc:e}=Object(n.a)(),{route:t,queryData:a}=this.data.dineData;e.navigate(t,a)}},attached(){o.getShopTheme().then(e=>{this.setYZData({themeMainColor:e.colors["main-bg"]})}),this.initDineNavData(),r.a.on("retail:update:kdtid",()=>{wx.setStorage({key:"retail:dineData",data:"{}"})})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.js'});require("packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.js");