$gwx61_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_41 || [];
function gz$gwx61_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'cover']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_41=true;
var x=['./packages/async-core/@y/dt/src/dc/guang-live/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_41_1()
var hYK=_v()
_(r,hYK)
if(_oz(z,0,e,s,gg)){hYK.wxVkey=1
}
hYK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/guang-live/index.wxml'] = [$gwx61_XC_41, './packages/async-core/@y/dt/src/dc/guang-live/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/guang-live/index.wxml'] = $gwx61_XC_41( './packages/async-core/@y/dt/src/dc/guang-live/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/guang-live/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/guang-live/index.js";define("packages/async-core/@y/dt/src/dc/guang-live/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("7Upl",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"7Upl":function(t,e,a){a.r(e);var i=a("9ZMt"),r=a("2wjL"),d=a("EqB2"),o=a("GgVF"),s=a("hk4w"),n=a("Inm9"),m=a("AGZf"),v=a("mztD"),c={mixins:[Object(d.a)({optDesc:s.a})],data:()=>({cover:"",type:"",text:""}),mounted(){var{roomId:t}=this.opt;(t?o.a.getLiveRoomInfo(t):o.a.getLivePreview(this.kdtId)).then(t=>{if(t){var{coverUri:e,id:a,state:i,startedAt:d,memberCount:o}=t;this.cover=Object(v.a)(e,"!210x0.jpg");var{type:s,text:m}=Object(n.a)({state:i,startedAt:d,memberCount:o}),c="unstarted"===s?"/packages/live/detail/index":"/packages/main/live-room/index";this.path=r.a.add(c,{id:a,coverUri:e,guangRelationKdtId:this.kdtId},!0),this.type=s,this.text=m}})},methods:{onClick(){i.default.$native.navigateToMiniProgram({appId:"wxa2e624400134d690",path:this.path,fail(){m.a.fail("跳转失败")}})}},ud:!0};e.default=i.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/guang-live/index.js'});require("packages/async-core/@y/dt/src/dc/guang-live/index.js");