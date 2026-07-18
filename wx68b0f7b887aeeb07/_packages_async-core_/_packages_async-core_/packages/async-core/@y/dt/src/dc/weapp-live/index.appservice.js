$gwx61_XC_122=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_122 || [];
function gz$gwx61_XC_122_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_122_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_122_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_122_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_122_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_122_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_122=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_122=true;
var x=['./packages/async-core/@y/dt/src/dc/weapp-live/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_122_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_122";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_122();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/weapp-live/index.wxml'] = [$gwx61_XC_122, './packages/async-core/@y/dt/src/dc/weapp-live/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/weapp-live/index.wxml'] = $gwx61_XC_122( './packages/async-core/@y/dt/src/dc/weapp-live/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/weapp-live/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/weapp-live/index.js";define("packages/async-core/@y/dt/src/dc/weapp-live/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Wxrl",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{Wxrl:function(e,t,a){a.r(t);var r=a("Fcif"),s=a("9ZMt"),i=a("mztD"),u=a("EqB2"),o=a("tDDQ"),m=["未开播","进入直播"],c=["","start"],l={name:"DcWeappLive",mixins:[Object(u.a)({optDesc:o.a})],computed:{rooms(){var e=Date.now();return this.opt.rooms.map(t=>{var{startTime:a,endTime:s,shareImg:u,coverImg:o}=t,l=e<new Date(a.replace(/-/g,"/"))?0:1;return Object(r.a)({},t,{status:l,shareImg:Object(i.a)(u||o,"!400x400.jpg"),interval:a.slice(5)+" ~ "+s.slice(5),statusClass:["room-status",c[l]&&"room-status--"+c[l]],statusText:m[l]})})}},methods:{handleNavigate(e){s.default.navigate({url:"plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?room_id="+e})}},ud:!0};t.default=s.default.component(l)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/weapp-live/index.js'});require("packages/async-core/@y/dt/src/dc/weapp-live/index.js");