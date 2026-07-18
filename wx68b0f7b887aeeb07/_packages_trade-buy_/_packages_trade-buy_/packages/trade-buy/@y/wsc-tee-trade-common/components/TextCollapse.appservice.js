$gwx22_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_13 || [];
function gz$gwx22_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showComp']])
Z([[7],[3,'showMore']])
Z([3,'_p'])
Z([3,'d4f5c'])
Z([[8],'tap',[[9],[[8],'en',[1,'onShowMore']],[[8],'et',[1,'stop']]]])
Z([3,'_tic'])
Z([3,'arrow-down'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_13=true;
var x=['./packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_13_1()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oDE=_v()
_(hCE,oDE)
if(_oz(z,1,e,s,gg)){oDE.wxVkey=1
var cEE=_mz(z,'view',['catch:tap',2,'class',1,'data-t',2],[],e,s,gg)
var oFE=_mz(z,'a',['bind:_init',5,'name',1],[],e,s,gg)
_(cEE,oFE)
_(oDE,cEE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
}
hCE.wxXCkey=1
hCE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.wxml'] = [$gwx22_XC_13, './packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.wxml'];else __wxAppCode__['packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.wxml'] = $gwx22_XC_13( './packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.wxml' );
	;__wxRoute = "packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.js";define("packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("t1GZ",Object.assign({},require("~/v.js").modules,{t1GZ:function(t,e,i){i.r(e);var s={name:"text-collapse",props:{content:{type:Array,default:()=>[]},rows:{type:Number,default:3},alias:{type:String,default:""}},data:()=>({showMore:!1,initFinish:!1}),computed:{showComp(){return!(!Array.isArray(this.content)||0===this.content.length)},maxHeight(){return!this.initFinish||this.showMore?1.5*this.rows+"em":"100em"}},watch:{content:{handler(t){this.showComp&&this.init()},immediate:!0}},methods:{init(){this.$nextTick(()=>{var t=this.createSelectorQuery();t.select(".collapse-wrapper-text-"+this.alias).boundingClientRect(),t.select(".collapse-wrapper-"+this.alias).boundingClientRect(),t.exec(t=>{t[0]||t[1]?(this.initFinish=!0,this.showMore=t[0].height>t[1].height):this.init()})})},onShowMore(){this.showMore=!1}},ud:!0},r=i("9ZMt");e.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.js'});require("packages/trade-buy/@y/wsc-tee-trade-common/components/TextCollapse.js");