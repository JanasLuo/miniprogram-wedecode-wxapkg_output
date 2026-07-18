$gwx_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_72 || [];
function gz$gwx_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_72=true;
var x=['./ext-tee-salesman/extensions/salesman-share-block/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_72_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ext-tee-salesman/extensions/salesman-share-block/rt/Main.wxml'] = [$gwx_XC_72, './ext-tee-salesman/extensions/salesman-share-block/rt/Main.wxml'];else __wxAppCode__['ext-tee-salesman/extensions/salesman-share-block/rt/Main.wxml'] = $gwx_XC_72( './ext-tee-salesman/extensions/salesman-share-block/rt/Main.wxml' );
	;__wxRoute = "ext-tee-salesman/extensions/salesman-share-block/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="ext-tee-salesman/extensions/salesman-share-block/rt/Main.js";define("ext-tee-salesman/extensions/salesman-share-block/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("DrWE",Object.assign({},require("~/v.js").modules,{DrWE:function(t,e,s){s.r(e);var a=s("Fcif"),r=s("YeA1"),i=s("vgcL"),c=s("US/N"),n=s("ONqW"),h=s("w2Y9"),l=s.n(h),u=s("mQXz"),d=s.n(u),o=t=>{var e=d()(Object(a.a)({},t,{path:t.url}),"url");return Object(c.default)(e)},b=[],g={props:{needBindRelation:{type:Boolean,default:!0},sst:Number},data:()=>({shareData:{}}),created(){this.initData()},methods:{logProcess(){(4!==b.length||b.find(t=>t.includes("Err")))&&Object(n.a)().log({et:"custom",ei:"salesman_share_err",en:"分销员业务异常",params:{processLog:b}})},initSalesmanBiz(){(b=[]).push("initSalesmanBiz");try{this.ctx.env.getQueryAsync().then(t=>{b.push("getQueryAsync");var e,s="";try{var a=getApp(),{yzUserId:r}=a.getToken()||{};s=r}catch(t){b.push(("getUserIdErr "+t).slice(0,100))}try{var{route:c}=this.ctx.env,h=l.a.add(c,t),u=Object(n.a)().getLogParams();e={sst:this.sst,gst:Object(i.g)(this.sst),sourceUrl:h},Object(i.f)({request:o,logParams:u,userId:s,url:h})}catch(t){b.push((""+t).slice(0,100))}if(this.needBindRelation)try{b.push("bindSalesman"),Object(i.a)(e)}catch(t){b.push("bindSalesmanErr")}try{b.push("getSalesman"),Object(i.b)({},(t,e)=>{t||(this.shareData=e,this.ctx.event.emit("share:query",Object(i.d)(this.ctx.data.kdtId)))})}catch(t){b.push("getSalesmanErr")}this.logProcess()})}catch(t){this.logProcess()}},initData(){Object(r.e)(this,{setShareInfo:t=>{if(!this.shareData.seller)return t;var e={shareInfo:{link:t.path,title:t.title},kdtId:this.ctx.data.kdtId},s=Object(i.c)(e);return s=d()(Object(a.a)({},s,{path:s.link}),"link"),Object(a.a)({},t,s)}}),Object(r.b)(this,{kdtId:()=>{this.initSalesmanBiz()}})}},ud:!0},p=s("9ZMt");e.default=p.default.component(g)}}));
},{isPage:false,isComponent:true,currentFile:'ext-tee-salesman/extensions/salesman-share-block/rt/Main.js'});require("ext-tee-salesman/extensions/salesman-share-block/rt/Main.js");