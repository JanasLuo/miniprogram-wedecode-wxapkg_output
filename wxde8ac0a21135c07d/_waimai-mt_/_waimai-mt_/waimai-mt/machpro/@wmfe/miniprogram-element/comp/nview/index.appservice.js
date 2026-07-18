$gwx65_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_37 || [];
function gz$gwx65_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_37=true;
var x=['./waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_37_1()
var hCS=_n('slot')
_(r,hCS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.wxml'] = [$gwx65_XC_37, './waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.wxml'];else __wxAppCode__['waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.wxml'] = $gwx65_XC_37( './waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.wxml' );
	;__wxRoute = "waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.js";define("waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../mt-app-adaptor.js"),i=t.Component,n=t.wx,o=require("../../../miniprogram-render/index.js").$$adapter.cache;i({options:{styleIsolation:"apply-shared",virtualHost:!0},properties:{key:null,style:{type:String},className:{type:String}},observers:{"**":function(){var t=this;this.attachedComponent(),n.nextTick((function(){t.measure().then((function(i){t.domNode&&t.domNode.$$trigger("layout",{event:e({detail:i},i),currentTarget:t.domNode})})).catch((function(e){}))}))}},attached:function(){this.attachedComponent()},detached:function(){this.nid=null,this.pid=null,this.domNode=null,this.document=null},ready:function(){},methods:{attachedComponent:function(){if(!this.nid){var e=this.dataset.nid,t=this.dataset.pid;this.nid=e,this.domNode=o.getNode(t,e),this.domNode&&(this.domNode.measureInWindow=this.getSize.bind(this))}},getSize:function(){var e=this;return new Promise((function(t){e.createSelectorQuery().select("#v").fields({rect:!0,size:!0},(function(e){t({x:e.left,y:e.top,width:e.width,height:e.height})})).exec()}))},measure:function(){var e=this;return new Promise((function(t){e.getSize().then((function(i){if(e.domNode){var n=e.domNode.parentNode;"content"==n.behavior&&(n=n.parentNode),n.$$getBoundingClientRect().then((function(e){t({x:i.x-e.left,y:i.y-e.top,width:i.width,height:i.height})})).catch(console.error)}}))}))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.js'});require("waimai-mt/machpro/@wmfe/miniprogram-element/comp/nview/index.js");